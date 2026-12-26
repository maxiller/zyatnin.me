---
slug: ssh-tunnels-containers
view: dev
date: 2025-07-16
updated: 2026-12-26
tags: ["containers", "ssh", "networking"]
series: podman-practice
part: 2
translations:
  ru:
    title: "SSH-туннель как sidecar в поде Podman"
    excerpt: "Туннель к закрытому сервису, который запускается вместе с задачей и гаснет после неё: Containerfile, скрипт переподключения и контекстный менеджер на Python."
  en:
    title: "An SSH tunnel as a sidecar in a Podman pod"
    excerpt: "A tunnel to a closed service that starts with a task and stops after it: a Containerfile, a reconnect script, and a Python context manager."
  he:
    title: "מנהרת SSH כ-sidecar בפוד של Podman"
    excerpt: "מנהרה לשירות סגור שעולה עם המשימה ונסגרת אחריה: Containerfile, סקריפט חיבור מחדש ו-context manager בפייתון."
---

<!-- lang:ru -->

Jira, PostgreSQL или {{ARI | REST-интерфейс телефонии Asterisk}} часто доступны только через промежуточный сервер. Туннель я держу в отдельном контейнере в одном поде с воркером. Сеть у пода общая, поэтому воркер ходит на `localhost`, а хосту о туннеле знать не нужно.

## Образ

```dockerfile
FROM docker.io/library/alpine:3
RUN apk add --no-cache openssh-client netcat-openbsd
COPY tunnel.sh /tunnel.sh
RUN chmod +x /tunnel.sh
ENV LOCAL_PORT=8080
HEALTHCHECK --interval=5s --timeout=3s CMD nc -z 127.0.0.1 "$LOCAL_PORT" || exit 1
ENTRYPOINT ["/tunnel.sh"]
```

Собирайте с `--format docker`: в формате OCI, который Podman использует по умолчанию, `HEALTHCHECK` не сохраняется.

## Скрипт

```sh
#!/bin/sh
while true; do
    ssh -N \
        -o ServerAliveInterval=30 -o ServerAliveCountMax=3 \
        -o ExitOnForwardFailure=yes \
        -o StrictHostKeyChecking=yes -o UserKnownHostsFile=/run/secrets/known_hosts \
        -L "127.0.0.1:$LOCAL_PORT:$TARGET_HOST:$TARGET_PORT" \
        -i /run/secrets/ssh_key "$SSH_USER@$REMOTE_HOST"
    echo "tunnel closed, retry in 5s"
    sleep 5
done
```

`ServerAlive*` замечает мёртвое соединение, `ExitOnForwardFailure` завершает ssh, если порт не пробросился, цикл подключается заново.

Ключ хоста берите из заранее сохранённого `known_hosts`. Если получать его через `ssh-keyscan` при каждом старте, контейнер поверит любому серверу, который ответит. Привязки к `127.0.0.1` хватает всему поду, `0.0.0.0` нужен только для доступа снаружи.

## Под

```bash
podman build --format docker -t localhost/ssh-tunnel .
podman pod create --name jira-stack
podman create --pod jira-stack --name ssh-tunnel \
  --secret ssh_key,mode=0400 --secret known_hosts \
  -e SSH_USER=tunnel -e REMOTE_HOST=bastion.example.com \
  -e TARGET_HOST=jira.internal -e TARGET_PORT=8080 \
  localhost/ssh-tunnel
```

## Включать на время задачи

Держать туннель открытым постоянно необязательно. Контекстный менеджер поднимает его перед задачей, ждёт проверки и гасит даже при ошибке:

```python
import subprocess
import time


class Sidecar:
    def __init__(self, name: str, wait_s: int = 30):
        self.name = name
        self.wait_s = wait_s

    def __enter__(self):
        subprocess.run(["podman", "start", self.name], check=True, capture_output=True)
        try:
            self._wait_healthy()
        except BaseException:
            self._stop()
            raise
        return self

    def __exit__(self, *exc):
        self._stop()

    def _stop(self):
        subprocess.run(["podman", "stop", "-t", "5", self.name], capture_output=True)

    def _wait_healthy(self):
        for _ in range(self.wait_s):
            check = subprocess.run(
                ["podman", "healthcheck", "run", self.name], capture_output=True
            )
            if check.returncode == 0:
                return
            time.sleep(1)
        raise TimeoutError(f"{self.name} is not healthy")


def process_jira_task(issue_key):
    with Sidecar("ssh-tunnel"):
        ...  # Jira отвечает на http://localhost:8080
```

## На что обратить внимание

- Проверка через `nc` видит только открытый порт. Доступен ли сам сервис за туннелем, узнаете по первому запросу.
- Процессу с этим кодом нужен доступ к `podman`. Если воркер сам в контейнере, ему придётся отдать сокет, а с ним и права пользователя.
- Две задачи с одним туннелем помешают друг другу: первая закончит и погасит его. Нужен либо один воркер, либо свой контейнер на задачу.
- Если воркер убили, `__exit__` не выполнится. При старте воркера останавливайте туннели, оставшиеся с прошлого раза.

<!-- lang:en -->

Jira, PostgreSQL, or {{ARI | the REST interface of the Asterisk telephony server}} are often reachable only through a bastion host. I keep the tunnel in a separate container in the same pod as the worker. The pod shares one network, so the worker talks to `localhost`, and the host doesn't need to know about the tunnel.

## The image

```dockerfile
FROM docker.io/library/alpine:3
RUN apk add --no-cache openssh-client netcat-openbsd
COPY tunnel.sh /tunnel.sh
RUN chmod +x /tunnel.sh
ENV LOCAL_PORT=8080
HEALTHCHECK --interval=5s --timeout=3s CMD nc -z 127.0.0.1 "$LOCAL_PORT" || exit 1
ENTRYPOINT ["/tunnel.sh"]
```

Build with `--format docker`: the OCI format, which Podman uses by default, doesn't keep `HEALTHCHECK`.

## The script

```sh
#!/bin/sh
while true; do
    ssh -N \
        -o ServerAliveInterval=30 -o ServerAliveCountMax=3 \
        -o ExitOnForwardFailure=yes \
        -o StrictHostKeyChecking=yes -o UserKnownHostsFile=/run/secrets/known_hosts \
        -L "127.0.0.1:$LOCAL_PORT:$TARGET_HOST:$TARGET_PORT" \
        -i /run/secrets/ssh_key "$SSH_USER@$REMOTE_HOST"
    echo "tunnel closed, retry in 5s"
    sleep 5
done
```

`ServerAlive*` notices a dead connection, `ExitOnForwardFailure` ends ssh if the port wasn't forwarded, and the loop reconnects.

Take the host key from a `known_hosts` file saved in advance. If you fetch it with `ssh-keyscan` at every start, the container will trust any server that answers. Binding to `127.0.0.1` is enough for the whole pod; `0.0.0.0` is needed only for access from outside.

## The pod

```bash
podman build --format docker -t localhost/ssh-tunnel .
podman pod create --name jira-stack
podman create --pod jira-stack --name ssh-tunnel \
  --secret ssh_key,mode=0400 --secret known_hosts \
  -e SSH_USER=tunnel -e REMOTE_HOST=bastion.example.com \
  -e TARGET_HOST=jira.internal -e TARGET_PORT=8080 \
  localhost/ssh-tunnel
```

## Turning it on for a task

The tunnel doesn't have to stay open all the time. A context manager starts it before a task, waits for the check, and stops it even on error:

```python
import subprocess
import time


class Sidecar:
    def __init__(self, name: str, wait_s: int = 30):
        self.name = name
        self.wait_s = wait_s

    def __enter__(self):
        subprocess.run(["podman", "start", self.name], check=True, capture_output=True)
        try:
            self._wait_healthy()
        except BaseException:
            self._stop()
            raise
        return self

    def __exit__(self, *exc):
        self._stop()

    def _stop(self):
        subprocess.run(["podman", "stop", "-t", "5", self.name], capture_output=True)

    def _wait_healthy(self):
        for _ in range(self.wait_s):
            check = subprocess.run(
                ["podman", "healthcheck", "run", self.name], capture_output=True
            )
            if check.returncode == 0:
                return
            time.sleep(1)
        raise TimeoutError(f"{self.name} is not healthy")


def process_jira_task(issue_key):
    with Sidecar("ssh-tunnel"):
        ...  # Jira answers at http://localhost:8080
```

## What to watch for

- The `nc` check sees only an open port. Whether the service behind the tunnel is available, you will learn from the first request.
- The process running this code needs access to `podman`. If the worker is itself in a container, you will have to give it the socket, and the user's rights with it.
- Two tasks sharing one tunnel will interfere: the first one finishes and shuts it down. Use either one worker or a separate container per task.
- If the worker is killed, `__exit__` won't run. When the worker starts, stop any tunnels left from last time.

<!-- lang:he -->

ל-Jira, ל-PostgreSQL או ל-{{ARI | ממשק REST של מרכזיית Asterisk}} אפשר לא פעם להגיע רק דרך שרת ביניים. את המנהרה אני מחזיק בקונטיינר נפרד באותו פוד עם הוורקר. לפוד יש רשת משותפת, ולכן הוורקר פונה ל-`localhost`, והמארח לא צריך לדעת על המנהרה.

## האימג'

```dockerfile
FROM docker.io/library/alpine:3
RUN apk add --no-cache openssh-client netcat-openbsd
COPY tunnel.sh /tunnel.sh
RUN chmod +x /tunnel.sh
ENV LOCAL_PORT=8080
HEALTHCHECK --interval=5s --timeout=3s CMD nc -z 127.0.0.1 "$LOCAL_PORT" || exit 1
ENTRYPOINT ["/tunnel.sh"]
```

בנו עם `--format docker`: בפורמט OCI, ש-Podman משתמש בו כברירת מחדל, `HEALTHCHECK` לא נשמר.

## הסקריפט

```sh
#!/bin/sh
while true; do
    ssh -N \
        -o ServerAliveInterval=30 -o ServerAliveCountMax=3 \
        -o ExitOnForwardFailure=yes \
        -o StrictHostKeyChecking=yes -o UserKnownHostsFile=/run/secrets/known_hosts \
        -L "127.0.0.1:$LOCAL_PORT:$TARGET_HOST:$TARGET_PORT" \
        -i /run/secrets/ssh_key "$SSH_USER@$REMOTE_HOST"
    echo "tunnel closed, retry in 5s"
    sleep 5
done
```

`ServerAlive*` מזהה חיבור מת, `ExitOnForwardFailure` מסיים את ssh אם הפורט לא הועבר, והלולאה מתחברת מחדש.

את מפתח המארח קחו מקובץ `known_hosts` שנשמר מראש. אם מביאים אותו עם `ssh-keyscan` בכל הפעלה, הקונטיינר יאמין לכל שרת שיענה. קישור ל-`127.0.0.1` מספיק לכל הפוד, ו-`0.0.0.0` נחוץ רק לגישה מבחוץ.

## הפוד

```bash
podman build --format docker -t localhost/ssh-tunnel .
podman pod create --name jira-stack
podman create --pod jira-stack --name ssh-tunnel \
  --secret ssh_key,mode=0400 --secret known_hosts \
  -e SSH_USER=tunnel -e REMOTE_HOST=bastion.example.com \
  -e TARGET_HOST=jira.internal -e TARGET_PORT=8080 \
  localhost/ssh-tunnel
```

## להפעיל לזמן המשימה

לא חייבים להחזיק את המנהרה פתוחה כל הזמן. context manager מעלה אותה לפני המשימה, מחכה לבדיקה ומכבה אותה גם בשגיאה:

```python
import subprocess
import time


class Sidecar:
    def __init__(self, name: str, wait_s: int = 30):
        self.name = name
        self.wait_s = wait_s

    def __enter__(self):
        subprocess.run(["podman", "start", self.name], check=True, capture_output=True)
        try:
            self._wait_healthy()
        except BaseException:
            self._stop()
            raise
        return self

    def __exit__(self, *exc):
        self._stop()

    def _stop(self):
        subprocess.run(["podman", "stop", "-t", "5", self.name], capture_output=True)

    def _wait_healthy(self):
        for _ in range(self.wait_s):
            check = subprocess.run(
                ["podman", "healthcheck", "run", self.name], capture_output=True
            )
            if check.returncode == 0:
                return
            time.sleep(1)
        raise TimeoutError(f"{self.name} is not healthy")


def process_jira_task(issue_key):
    with Sidecar("ssh-tunnel"):
        ...  # Jira עונה בכתובת http://localhost:8080
```

## על מה לשים לב

- הבדיקה עם `nc` רואה רק פורט פתוח. אם השירות שמאחורי המנהרה זמין תדעו מהבקשה הראשונה.
- לתהליך שמריץ את הקוד צריכה להיות גישה ל-`podman`. אם הוורקר עצמו בקונטיינר, תצטרכו לתת לו את הסוקט ואיתו את הרשאות המשתמש.
- שתי משימות עם מנהרה אחת יפריעו זו לזו: הראשונה תסיים ותכבה אותה. צריך וורקר אחד או קונטיינר נפרד לכל משימה.
- אם הוורקר נהרג, `__exit__` לא ירוץ. בהפעלת הוורקר עצרו מנהרות שנשארו מהפעם הקודמת.
