---
slug: telegram-bot-rq-valkey
view: dev
date: 2025-11-10
tags: ["python", "queues", "telegram"]
series: podman-practice
part: 4
translations:
  ru:
    title: "Интеграция Telegram-ботов с очередями задач: aiogram + RQ + Valkey"
    excerpt: "Полная архитектура асинхронного Telegram-бота с фоновой обработкой задач."
  en:
    title: "Integrating Telegram Bots with Task Queues: aiogram + RQ + Valkey"
    excerpt: "Complete architecture for async Telegram bot with background job processing."
  he:
    title: "שילוב בוטים של Telegram עם תורי משימות: aiogram + RQ + Valkey"
    excerpt: "ארכיטקטורה מלאה לבוט Telegram אסינכרוני עם עיבוד משימות ברקע."
---

<!-- lang:ru -->

<h2>Введение</h2>
<p>Telegram-боты — мощный инструмент для автоматизации рабочих процессов. Однако обработка тяжёлых задач непосредственно в обработчиках бота блокирует event loop и приводит к задержкам в ответах. Решение — разделение на асинхронный бот (aiogram) и фоновые воркеры ({{RQ | Redis Queue}} + Valkey).</p>

<h2>Архитектура системы</h2>
<p>Полный цикл обработки запроса выглядит так: пользователь отправляет сообщение → бот получает его через aiogram → бот ставит задачу в очередь RQ через Valkey → RQ-воркер обрабатывает задачу → воркер отправляет результат обратно через Telegram API с привязкой к исходному сообщению.</p>

<h2>Бот: приём и постановка в очередь</h2>

<pre><code><span class="kw">from</span> aiogram <span class="kw">import</span> Bot, Dispatcher, types
<span class="kw">from</span> redis <span class="kw">import</span> Redis
<span class="kw">from</span> rq <span class="kw">import</span> Queue

bot = Bot(token=BOT_TOKEN)
dp = Dispatcher()
redis_conn = Redis(host=<span class="str">'localhost'</span>, port=<span class="num">6379</span>)
task_queue = Queue(<span class="str">'telegram'</span>, connection=redis_conn)

@dp.message()
<span class="kw">async def</span> <span class="fn">handle_message</span>(message: types.Message):
    <span class="cm"># Ставим задачу в очередь, не блокируя бот</span>
    task_queue.enqueue(
        <span class="str">'workers.send_text_task'</span>,
        chat_id=message.chat.id,
        text=message.text,
        reply_to=message.message_id
    )
    <span class="kw">await</span> message.reply(<span class="str">"⏳ Обрабатываю запрос..."</span>)</code></pre>

<h2>Воркер: обработка и ответ</h2>

<pre><code><span class="cm"># workers.py</span>
<span class="kw">import</span> asyncio
<span class="kw">from</span> aiogram <span class="kw">import</span> Bot

<span class="kw">def</span> <span class="fn">send_text_task</span>(chat_id, text, reply_to):
    <span class="cm"># Обрабатываем задачу (может быть долгой операцией)</span>
    result = process_heavy_task(text)

    <span class="cm"># Отправляем результат через бот</span>
    _run_async_task(
        _reply_message(chat_id, result, reply_to)
    )

<span class="kw">async def</span> <span class="fn">_reply_message</span>(chat_id, text, reply_to):
    bot = Bot(token=BOT_TOKEN)
    <span class="kw">await</span> bot.send_message(
        chat_id=chat_id,
        text=text,
        reply_to_message_id=reply_to
    )
    <span class="kw">await</span> bot.session.close()

<span class="kw">def</span> <span class="fn">_run_async_task</span>(coro):
    loop = asyncio.new_event_loop()
    <span class="kw">try</span>:
        loop.run_until_complete(coro)
    <span class="kw">finally</span>:
        loop.close()</code></pre>

<h2>ValkeyPersistence для хранения состояния</h2>
<p>Для отслеживания статуса задач мы используем Valkey (совместимый с Redis). FinishedJobRegistry позволяет боту периодически проверять завершённые задачи и уведомлять пользователей о результатах.</p>

<h2>reply_to_message_id для тредов</h2>
<p>Важная деталь — сохранение message_id исходного сообщения и передача его в reply_to_message_id при ответе. Это создаёт естественный тред в чате и помогает пользователю связать ответ с запросом, особенно когда несколько запросов обрабатываются параллельно.</p>

<h2>Контейнеризация</h2>
<p>Бот и воркеры работают в отдельных контейнерах внутри одного Podman-пода. Valkey также запущен в поде, обеспечивая коммуникацию через localhost.</p>

<h2>Заключение</h2>
<p>Разделение Telegram-бота на фронтенд (aiogram) и бэкенд (RQ-воркеры) обеспечивает отзывчивость бота и масштабируемость обработки. Valkey служит как брокером сообщений, так и хранилищем состояния.</p>

<!-- lang:en -->

<h2>Introduction</h2>
<p>Telegram bots are a powerful tool for workflow automation. However, processing heavy tasks directly in bot handlers blocks the event loop and leads to response delays. The solution is to separate the async bot (aiogram) from background workers ({{RQ | Redis Queue}} + Valkey).</p>

<h2>System Architecture</h2>
<p>The full request cycle looks like this: the user sends a message → the bot receives it via aiogram → the bot enqueues a job in RQ through Valkey → an RQ worker processes the job → the worker sends the result back via the Telegram API as a reply to the original message.</p>

<h2>Bot: Receiving and Enqueueing</h2>

<pre><code><span class="kw">from</span> aiogram <span class="kw">import</span> Bot, Dispatcher, types
<span class="kw">from</span> redis <span class="kw">import</span> Redis
<span class="kw">from</span> rq <span class="kw">import</span> Queue

bot = Bot(token=BOT_TOKEN)
dp = Dispatcher()
redis_conn = Redis(host=<span class="str">'localhost'</span>, port=<span class="num">6379</span>)
task_queue = Queue(<span class="str">'telegram'</span>, connection=redis_conn)

@dp.message()
<span class="kw">async def</span> <span class="fn">handle_message</span>(message: types.Message):
    <span class="cm"># Enqueue the job without blocking the bot</span>
    task_queue.enqueue(
        <span class="str">'workers.send_text_task'</span>,
        chat_id=message.chat.id,
        text=message.text,
        reply_to=message.message_id
    )
    <span class="kw">await</span> message.reply(<span class="str">"⏳ Processing your request..."</span>)</code></pre>

<h2>Worker: Processing and Responding</h2>

<pre><code><span class="cm"># workers.py</span>
<span class="kw">import</span> asyncio
<span class="kw">from</span> aiogram <span class="kw">import</span> Bot

<span class="kw">def</span> <span class="fn">send_text_task</span>(chat_id, text, reply_to):
    <span class="cm"># Process the job (this may take a while)</span>
    result = process_heavy_task(text)

    <span class="cm"># Send the result through the bot</span>
    _run_async_task(
        _reply_message(chat_id, result, reply_to)
    )

<span class="kw">async def</span> <span class="fn">_reply_message</span>(chat_id, text, reply_to):
    bot = Bot(token=BOT_TOKEN)
    <span class="kw">await</span> bot.send_message(
        chat_id=chat_id,
        text=text,
        reply_to_message_id=reply_to
    )
    <span class="kw">await</span> bot.session.close()

<span class="kw">def</span> <span class="fn">_run_async_task</span>(coro):
    loop = asyncio.new_event_loop()
    <span class="kw">try</span>:
        loop.run_until_complete(coro)
    <span class="kw">finally</span>:
        loop.close()</code></pre>

<h2>ValkeyPersistence for State Storage</h2>
<p>To track task statuses, we use Valkey (Redis-compatible). FinishedJobRegistry allows the bot to periodically check completed tasks and notify users of results. The worker stores results with TTL to prevent memory bloat.</p>

<h2>reply_to_message_id for Threading</h2>
<p>An important detail is preserving the original message_id and passing it to reply_to_message_id when responding. This creates a natural thread in the chat and helps the user link the response to their request, especially when multiple requests are being processed in parallel.</p>

<h2>Containerization</h2>
<p>The bot and workers run in separate containers within a single Podman pod. Valkey also runs in the pod, providing communication via localhost. This simplifies deployment and ensures all components share the same network.</p>

<h2>Conclusion</h2>
<p>Separating a Telegram bot into a frontend (aiogram) and backend (RQ workers) ensures bot responsiveness and processing scalability. Valkey serves as both message broker and state store.</p>

<!-- lang:he -->

<h2>מבוא</h2>
<p>בוטים של Telegram הם כלי רב עוצמה לאוטומציה של תהליכי עבודה. אבל כשמשימות כבדות רצות ישירות בתוך ה-handlers של הבוט, הן חוסמות את ה-event loop והתגובות מתעכבות. הפתרון הוא הפרדה בין בוט אסינכרוני (aiogram) לבין workers שעובדים ברקע ({{RQ | Redis Queue}} + Valkey).</p>

<h2>ארכיטקטורת המערכת</h2>
<p>המסלול המלא של בקשה נראה כך: המשתמש שולח הודעה ← הבוט מקבל אותה דרך aiogram ← הבוט מכניס משימה לתור של RQ דרך Valkey ← ה-worker של RQ מעבד את המשימה ← ה-worker שולח את התוצאה דרך Telegram API כתגובה להודעה המקורית.</p>

<h2>הבוט: קבלת הודעה והכנסה לתור</h2>

<pre><code><span class="kw">from</span> aiogram <span class="kw">import</span> Bot, Dispatcher, types
<span class="kw">from</span> redis <span class="kw">import</span> Redis
<span class="kw">from</span> rq <span class="kw">import</span> Queue

bot = Bot(token=BOT_TOKEN)
dp = Dispatcher()
redis_conn = Redis(host=<span class="str">'localhost'</span>, port=<span class="num">6379</span>)
task_queue = Queue(<span class="str">'telegram'</span>, connection=redis_conn)

@dp.message()
<span class="kw">async def</span> <span class="fn">handle_message</span>(message: types.Message):
    <span class="cm"># הכנסת המשימה לתור בלי לחסום את הבוט</span>
    task_queue.enqueue(
        <span class="str">'workers.send_text_task'</span>,
        chat_id=message.chat.id,
        text=message.text,
        reply_to=message.message_id
    )
    <span class="kw">await</span> message.reply(<span class="str">"⏳ הבקשה בטיפול..."</span>)</code></pre>

<h2>ה-worker: עיבוד ותשובה</h2>

<pre><code><span class="cm"># workers.py</span>
<span class="kw">import</span> asyncio
<span class="kw">from</span> aiogram <span class="kw">import</span> Bot

<span class="kw">def</span> <span class="fn">send_text_task</span>(chat_id, text, reply_to):
    <span class="cm"># עיבוד המשימה (עשוי להימשך זמן רב)</span>
    result = process_heavy_task(text)

    <span class="cm"># שליחת התוצאה דרך הבוט</span>
    _run_async_task(
        _reply_message(chat_id, result, reply_to)
    )

<span class="kw">async def</span> <span class="fn">_reply_message</span>(chat_id, text, reply_to):
    bot = Bot(token=BOT_TOKEN)
    <span class="kw">await</span> bot.send_message(
        chat_id=chat_id,
        text=text,
        reply_to_message_id=reply_to
    )
    <span class="kw">await</span> bot.session.close()

<span class="kw">def</span> <span class="fn">_run_async_task</span>(coro):
    loop = asyncio.new_event_loop()
    <span class="kw">try</span>:
        loop.run_until_complete(coro)
    <span class="kw">finally</span>:
        loop.close()</code></pre>

<h2>ValkeyPersistence לשמירת מצב</h2>
<p>למעקב אחר סטטוס המשימות אנחנו משתמשים ב-Valkey (תואם Redis). בעזרת FinishedJobRegistry הבוט בודק מדי פעם אילו משימות הסתיימו ומעדכן את המשתמשים בתוצאות.</p>

<h2>reply_to_message_id לשרשורים</h2>
<p>פרט חשוב: שומרים את ה-message_id של ההודעה המקורית ומעבירים אותו ב-reply_to_message_id כששולחים תשובה. כך נוצר בצ'אט שרשור טבעי, והמשתמש יכול לקשר בין התשובה לבקשה, במיוחד כשכמה בקשות מטופלות במקביל.</p>

<h2>קונטיינריזציה</h2>
<p>הבוט וה-workers רצים בקונטיינרים נפרדים בתוך אותו פוד של Podman. גם Valkey רץ בפוד, והתקשורת עוברת דרך localhost.</p>

<h2>סיכום</h2>
<p>הפרדה של בוט Telegram לצד קדמי (aiogram) ולצד אחורי (workers של RQ) שומרת על תגובתיות הבוט ומאפשרת להרחיב את יכולת העיבוד. Valkey משמש גם כמתווך הודעות וגם כמאגר המצב.</p>
