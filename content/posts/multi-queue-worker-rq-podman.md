---
slug: multi-queue-worker-rq-podman
view: dev
date: 2025-12-08
updated: 2026-12-26
tags: ["python", "queues", "podman"]
series: podman-practice
part: 3
translations:
  ru:
    title: "Jira и Telegram через очередь RQ и контейнеры Podman"
    excerpt: "Уведомления о срочных заявках и Telegram-бот на одной очереди: бот только ставит задачу, воркер запускает под неё контейнер. Рабочий код целиком."
  en:
    title: "Jira and Telegram through an RQ queue and Podman containers"
    excerpt: "Urgent ticket alerts and a Telegram bot on one queue: the bot only enqueues a task, and the worker starts a container for it. The full working code."
  he:
    title: "Jira וטלגרם דרך תור RQ וקונטיינרים של Podman"
    excerpt: "התראות על פניות דחופות ובוט טלגרם על תור אחד: הבוט רק מכניס משימה, והוורקר מריץ בשבילה קונטיינר. כל הקוד העובד."
---

<!-- lang:ru -->

Уведомления Jira тонут в почте, а бот, который сам выполняет тяжёлую работу, перестаёт отвечать. Я развёл это на три части: источники ставят задачи в очередь, воркер их разбирает, каждая задача выполняется в своём контейнере.

В одном поде живут Valkey, бот и опрос Jira. Очередь ведёт {{RQ | Redis Queue: очередь задач на Python, работает и с Valkey}}. Воркер запущен на хосте от обычного пользователя, чтобы мог вызывать `podman`.

## Настройки: какая очередь какой контейнер запускает

```yaml
# config.yaml
runners:
  jira:
    image: localhost/jira-processor:latest
    command: ["python", "process.py"]
    podman_args: ["--pod", "jira-stack", "--secret", "jira-token"]
    timeout: 300
  telegram:
    image: localhost/tg-worker:latest
    command: ["python", "tg_task.py"]
    podman_args: ["--secret", "bot-token"]
    timeout: 60
```

Чтобы добавить новый вид задач, хватает образа и нескольких строк здесь.

## Диспетчер

Контейнер получает JSON на stdin и отвечает JSON в stdout. Логи он пишет в stderr.

```python
# tasks.py
import json
import subprocess
import uuid

import yaml


def run_container_task(runner_name: str, payload: dict) -> dict:
    with open("config.yaml") as f:
        runner = yaml.safe_load(f)["runners"][runner_name]

    name = f"task-{uuid.uuid4().hex[:8]}"
    cmd = ["podman", "run", "--rm", "-i", "--name", name]
    cmd += runner.get("podman_args", [])
    cmd += [runner["image"], *runner.get("command", [])]
    try:
        result = subprocess.run(
            cmd,
            input=json.dumps(payload).encode(),
            capture_output=True,
            timeout=runner.get("timeout", 300),
        )
    finally:
        # после тайм-аута контейнер продолжает работать, удаляем его сами
        subprocess.run(["podman", "rm", "-f", "--ignore", name], capture_output=True)

    if result.returncode != 0:
        raise RuntimeError(result.stderr.decode(errors="replace"))
    return json.loads(result.stdout)
```

## Воркер

Обычный воркер RQ всегда начинает с первой очереди, и при потоке из Jira до Telegram дело не дойдёт. В RQ есть готовый `RoundRobinWorker`, он берёт задачи по кругу:

```python
# worker.py
from redis import Redis
from rq import Queue
from rq.worker import RoundRobinWorker

conn = Redis(host="localhost", port=6379)
queues = [Queue(name, connection=conn) for name in ("jira", "telegram")]
RoundRobinWorker(queues, connection=conn).work()
```

## Источник первый: Jira

Скрипт раз в минуту спрашивает неназначенные срочные заявки. Чтобы не присылать одну и ту же дважды, он ставит в Valkey метку на сутки.

```python
# poll_jira.py
import os
import time

from jira import JIRA
from redis import Redis
from rq import Queue

JQL = (
    "project = SUPPORT AND priority in (P1, P2) "
    "AND status = Open AND assignee is EMPTY ORDER BY priority ASC"
)

jira = JIRA(server="https://jira.example.com", token_auth=os.environ["JIRA_TOKEN"])
conn = Redis(host="localhost", port=6379)
queue = Queue("jira", connection=conn)

while True:
    for issue in jira.search_issues(JQL, maxResults=50):
        if conn.set(f"alerted:{issue.key}", 1, nx=True, ex=86400):
            queue.enqueue(
                "tasks.run_container_task",
                "jira",
                {"key": issue.key, "summary": issue.fields.summary},
                job_timeout=330,
            )
    time.sleep(60)
```

`token_auth` подходит для Jira Data Center, в облаке нужен `basic_auth` с почтой и токеном.

## Источник второй: бот

```python
# bot.py
import asyncio
import os

from aiogram import Bot, Dispatcher, types
from redis import Redis
from rq import Queue

dp = Dispatcher()
queue = Queue("telegram", connection=Redis(host="localhost", port=6379))


@dp.message()
async def handle(message: types.Message):
    queue.enqueue(
        "tasks.run_container_task",
        "telegram",
        {"chat_id": message.chat.id, "text": message.text, "reply_to": message.message_id},
        job_timeout=90,
    )
    await message.reply("Принял, отвечу здесь же")


asyncio.run(dp.start_polling(Bot(os.environ["BOT_TOKEN"])))
```

Ответ отправляет контейнер. Ему передан номер исходного сообщения, поэтому ответ встаёт под нужным вопросом, даже если задач несколько:

```python
await bot.send_message(
    chat_id, result, reply_parameters=types.ReplyParameters(message_id=reply_to)
)
```

## На что обратить внимание

- `job_timeout` в RQ по умолчанию три минуты. Он должен быть больше тайм-аута контейнера, иначе RQ прервёт задачу раньше.
- Повторов по умолчанию нет. Если они нужны, передайте `retry=Retry(max=3)` и проверьте, что повторная задача ничего не испортит.
- Порт Valkey нужен воркеру на хосте. Публикуйте его как `-p 127.0.0.1:6379:6379`, чтобы он не был виден из сети.

Если контейнеру нужен закрытый сервис, в под добавляется [SSH-туннель](/ru/blog/dev/ssh-tunnels-containers/).

<!-- lang:en -->

Jira notifications drown in email, and a bot that does heavy work itself stops responding. I split this into three parts: sources put tasks in a queue, a worker takes them, and each task runs in its own container.

Valkey, the bot, and the Jira poller live in one pod. The queue is {{RQ | Redis Queue: a task queue in Python that also works with Valkey}}. The worker runs on the host as a regular user, so that it can call `podman`.

## Settings: which queue starts which container

```yaml
# config.yaml
runners:
  jira:
    image: localhost/jira-processor:latest
    command: ["python", "process.py"]
    podman_args: ["--pod", "jira-stack", "--secret", "jira-token"]
    timeout: 300
  telegram:
    image: localhost/tg-worker:latest
    command: ["python", "tg_task.py"]
    podman_args: ["--secret", "bot-token"]
    timeout: 60
```

To add a new kind of task, you need an image and a few lines here.

## The dispatcher

The container receives JSON on stdin and answers with JSON on stdout. It writes logs to stderr.

```python
# tasks.py
import json
import subprocess
import uuid

import yaml


def run_container_task(runner_name: str, payload: dict) -> dict:
    with open("config.yaml") as f:
        runner = yaml.safe_load(f)["runners"][runner_name]

    name = f"task-{uuid.uuid4().hex[:8]}"
    cmd = ["podman", "run", "--rm", "-i", "--name", name]
    cmd += runner.get("podman_args", [])
    cmd += [runner["image"], *runner.get("command", [])]
    try:
        result = subprocess.run(
            cmd,
            input=json.dumps(payload).encode(),
            capture_output=True,
            timeout=runner.get("timeout", 300),
        )
    finally:
        # after a timeout the container keeps running, so remove it ourselves
        subprocess.run(["podman", "rm", "-f", "--ignore", name], capture_output=True)

    if result.returncode != 0:
        raise RuntimeError(result.stderr.decode(errors="replace"))
    return json.loads(result.stdout)
```

## The worker

A regular RQ worker always starts with the first queue, so with a steady flow from Jira it never gets to Telegram. RQ has a ready-made `RoundRobinWorker` that takes tasks in turn:

```python
# worker.py
from redis import Redis
from rq import Queue
from rq.worker import RoundRobinWorker

conn = Redis(host="localhost", port=6379)
queues = [Queue(name, connection=conn) for name in ("jira", "telegram")]
RoundRobinWorker(queues, connection=conn).work()
```

## Source one: Jira

Once a minute, the script asks for unassigned urgent tickets. To avoid sending the same one twice, it puts a mark in Valkey for a day.

```python
# poll_jira.py
import os
import time

from jira import JIRA
from redis import Redis
from rq import Queue

JQL = (
    "project = SUPPORT AND priority in (P1, P2) "
    "AND status = Open AND assignee is EMPTY ORDER BY priority ASC"
)

jira = JIRA(server="https://jira.example.com", token_auth=os.environ["JIRA_TOKEN"])
conn = Redis(host="localhost", port=6379)
queue = Queue("jira", connection=conn)

while True:
    for issue in jira.search_issues(JQL, maxResults=50):
        if conn.set(f"alerted:{issue.key}", 1, nx=True, ex=86400):
            queue.enqueue(
                "tasks.run_container_task",
                "jira",
                {"key": issue.key, "summary": issue.fields.summary},
                job_timeout=330,
            )
    time.sleep(60)
```

`token_auth` suits Jira Data Center; the cloud needs `basic_auth` with an email and a token.

## Source two: the bot

```python
# bot.py
import asyncio
import os

from aiogram import Bot, Dispatcher, types
from redis import Redis
from rq import Queue

dp = Dispatcher()
queue = Queue("telegram", connection=Redis(host="localhost", port=6379))


@dp.message()
async def handle(message: types.Message):
    queue.enqueue(
        "tasks.run_container_task",
        "telegram",
        {"chat_id": message.chat.id, "text": message.text, "reply_to": message.message_id},
        job_timeout=90,
    )
    await message.reply("Got it, I'll answer here")


asyncio.run(dp.start_polling(Bot(os.environ["BOT_TOKEN"])))
```

The container sends the answer. It is given the number of the original message, so the answer lands under the right question even with several tasks running:

```python
await bot.send_message(
    chat_id, result, reply_parameters=types.ReplyParameters(message_id=reply_to)
)
```

## What to watch for

- RQ's default `job_timeout` is three minutes. It must be longer than the container's timeout, or RQ will interrupt the task first.
- There are no retries by default. If you need them, pass `retry=Retry(max=3)` and make sure a repeated task won't break anything.
- The worker on the host needs the Valkey port. Publish it as `-p 127.0.0.1:6379:6379`, so that it isn't visible from the network.

If a container needs a closed service, an [SSH tunnel](/en/blog/dev/ssh-tunnels-containers/) is added to the pod.

<!-- lang:he -->

התראות של Jira טובעות במייל, ובוט שמבצע בעצמו עבודה כבדה מפסיק לענות. חילקתי את זה לשלושה חלקים: המקורות מכניסים משימות לתור, הוורקר לוקח אותן, וכל משימה רצה בקונטיינר משלה.

בפוד אחד חיים Valkey, הבוט והסקריפט ששואל את Jira. את התור מנהל {{RQ | Redis Queue: תור משימות בפייתון, עובד גם עם Valkey}}. הוורקר רץ על המארח כמשתמש רגיל, כדי שיוכל לקרוא ל-`podman`.

## הגדרות: איזה תור מפעיל איזה קונטיינר

```yaml
# config.yaml
runners:
  jira:
    image: localhost/jira-processor:latest
    command: ["python", "process.py"]
    podman_args: ["--pod", "jira-stack", "--secret", "jira-token"]
    timeout: 300
  telegram:
    image: localhost/tg-worker:latest
    command: ["python", "tg_task.py"]
    podman_args: ["--secret", "bot-token"]
    timeout: 60
```

כדי להוסיף סוג משימה חדש מספיקים אימג' וכמה שורות כאן.

## ה-dispatcher

הקונטיינר מקבל JSON ב-stdin ועונה ב-JSON ב-stdout. את הלוגים הוא כותב ל-stderr.

```python
# tasks.py
import json
import subprocess
import uuid

import yaml


def run_container_task(runner_name: str, payload: dict) -> dict:
    with open("config.yaml") as f:
        runner = yaml.safe_load(f)["runners"][runner_name]

    name = f"task-{uuid.uuid4().hex[:8]}"
    cmd = ["podman", "run", "--rm", "-i", "--name", name]
    cmd += runner.get("podman_args", [])
    cmd += [runner["image"], *runner.get("command", [])]
    try:
        result = subprocess.run(
            cmd,
            input=json.dumps(payload).encode(),
            capture_output=True,
            timeout=runner.get("timeout", 300),
        )
    finally:
        # אחרי timeout הקונטיינר ממשיך לרוץ, לכן מוחקים אותו בעצמנו
        subprocess.run(["podman", "rm", "-f", "--ignore", name], capture_output=True)

    if result.returncode != 0:
        raise RuntimeError(result.stderr.decode(errors="replace"))
    return json.loads(result.stdout)
```

## הוורקר

וורקר רגיל של RQ מתחיל תמיד מהתור הראשון, וכשיש זרם קבוע מ-Jira הוא לא יגיע לטלגרם. ב-RQ יש `RoundRobinWorker` מוכן, שלוקח משימות בסבב:

```python
# worker.py
from redis import Redis
from rq import Queue
from rq.worker import RoundRobinWorker

conn = Redis(host="localhost", port=6379)
queues = [Queue(name, connection=conn) for name in ("jira", "telegram")]
RoundRobinWorker(queues, connection=conn).work()
```

## מקור ראשון: Jira

פעם בדקה הסקריפט שואל על פניות דחופות בלי אחראי. כדי לא לשלוח את אותה פנייה פעמיים הוא שם ב-Valkey סימון ליממה.

```python
# poll_jira.py
import os
import time

from jira import JIRA
from redis import Redis
from rq import Queue

JQL = (
    "project = SUPPORT AND priority in (P1, P2) "
    "AND status = Open AND assignee is EMPTY ORDER BY priority ASC"
)

jira = JIRA(server="https://jira.example.com", token_auth=os.environ["JIRA_TOKEN"])
conn = Redis(host="localhost", port=6379)
queue = Queue("jira", connection=conn)

while True:
    for issue in jira.search_issues(JQL, maxResults=50):
        if conn.set(f"alerted:{issue.key}", 1, nx=True, ex=86400):
            queue.enqueue(
                "tasks.run_container_task",
                "jira",
                {"key": issue.key, "summary": issue.fields.summary},
                job_timeout=330,
            )
    time.sleep(60)
```

`token_auth` מתאים ל-Jira Data Center, ובענן צריך `basic_auth` עם מייל וטוקן.

## מקור שני: הבוט

```python
# bot.py
import asyncio
import os

from aiogram import Bot, Dispatcher, types
from redis import Redis
from rq import Queue

dp = Dispatcher()
queue = Queue("telegram", connection=Redis(host="localhost", port=6379))


@dp.message()
async def handle(message: types.Message):
    queue.enqueue(
        "tasks.run_container_task",
        "telegram",
        {"chat_id": message.chat.id, "text": message.text, "reply_to": message.message_id},
        job_timeout=90,
    )
    await message.reply("קיבלתי, אענה כאן")


asyncio.run(dp.start_polling(Bot(os.environ["BOT_TOKEN"])))
```

את התשובה שולח הקונטיינר. הוא מקבל את מספר ההודעה המקורית, ולכן התשובה מופיעה מתחת לשאלה הנכונה גם כשיש כמה משימות:

```python
await bot.send_message(
    chat_id, result, reply_parameters=types.ReplyParameters(message_id=reply_to)
)
```

## על מה לשים לב

- ברירת המחדל של `job_timeout` ב-RQ היא שלוש דקות. הוא חייב להיות ארוך מה-timeout של הקונטיינר, אחרת RQ יקטע את המשימה קודם.
- כברירת מחדל אין ניסיונות חוזרים. אם צריך, העבירו `retry=Retry(max=3)` וודאו שמשימה חוזרת לא תקלקל כלום.
- הוורקר על המארח צריך את הפורט של Valkey. פרסמו אותו כ-`-p 127.0.0.1:6379:6379`, כדי שלא יהיה גלוי ברשת.

אם קונטיינר צריך שירות סגור, מוסיפים לפוד [מנהרת SSH](/he/blog/dev/ssh-tunnels-containers/).
