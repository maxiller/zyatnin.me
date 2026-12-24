---
slug: universal-container-dispatcher
view: dev
date: 2025-10-27
tags: ["python", "containers", "automation"]
series: podman-practice
part: 3
translations:
  ru:
    title: "Универсальный контейнерный диспетчер на Python"
    excerpt: "Паттерн Python-воркера, запускающего произвольные Podman-контейнеры по конфигурации."
  en:
    title: "Building a Universal Container Dispatcher in Python"
    excerpt: "Pattern where a Python worker launches arbitrary Podman containers based on config."
  he:
    title: "בניית Dispatcher קונטיינרים אוניברסלי ב-Python"
    excerpt: "תבנית שבה worker ב-Python מפעיל כל קונטיינר Podman לפי קובץ הגדרות."
---

<!-- lang:ru -->

<h2>Введение</h2>
<p>При автоматизации разнородных задач часто возникает паттерн, когда Python-воркер должен запускать различные контейнеры в зависимости от типа задачи. Вместо хардкодинга каждого контейнера мы создаём универсальный диспетчер, управляемый YAML-конфигурацией.</p>

<h2>YAML-конфигурация с секцией runners</h2>

<pre><code><span class="cm"># config.yaml</span>
runners:
  jira-processor:
    image: localhost/jira-proc:latest
    command: [<span class="str">"python"</span>, <span class="str">"process.py"</span>]
    podman_args:
      - <span class="str">"--pod"</span>
      - <span class="str">"main-stack"</span>
      - <span class="str">"--secret"</span>
      - <span class="str">"jira-token"</span>
    timeout: <span class="num">300</span>

  asterisk-handler:
    image: localhost/asterisk-ari:latest
    command: [<span class="str">"python"</span>, <span class="str">"handle.py"</span>]
    podman_args:
      - <span class="str">"--pod"</span>
      - <span class="str">"voip-stack"</span>
    timeout: <span class="num">60</span>

  report-generator:
    image: localhost/reports:latest
    command: [<span class="str">"python"</span>, <span class="str">"generate.py"</span>]
    podman_args: []
    timeout: <span class="num">600</span></code></pre>

<h2>EphemeralContainer Context Manager</h2>
<p>Контекстный менеджер управляет полным жизненным циклом контейнера — от создания до удаления:</p>

<pre><code><span class="kw">import</span> subprocess, json, uuid

<span class="kw">class</span> <span class="fn">EphemeralContainer</span>:
    <span class="kw">def</span> <span class="fn">__init__</span>(self, runner_config):
        self.config = runner_config
        self.name = <span class="str">f"task-</span>{uuid.uuid4().hex[:8]}<span class="str">"</span>
        self.process = <span class="kw">None</span>

    <span class="kw">def</span> <span class="fn">__enter__</span>(self):
        <span class="kw">return</span> self

    <span class="kw">def</span> <span class="fn">run</span>(self, input_data):
        cmd = [<span class="str">"podman"</span>, <span class="str">"run"</span>, <span class="str">"--rm"</span>, <span class="str">"-i"</span>,
               <span class="str">"--name"</span>, self.name]
        cmd.extend(self.config.get(<span class="str">'podman_args'</span>, []))
        cmd.append(self.config[<span class="str">'image'</span>])
        cmd.extend(self.config.get(<span class="str">'command'</span>, []))

        result = subprocess.run(
            cmd,
            input=json.dumps(input_data).encode(),
            capture_output=<span class="kw">True</span>,
            timeout=self.config.get(<span class="str">'timeout'</span>, <span class="num">300</span>)
        )

        <span class="kw">if</span> result.returncode != <span class="num">0</span>:
            <span class="kw">raise</span> RuntimeError(
                <span class="str">f"Container failed: </span>{result.stderr.decode()}<span class="str">"</span>
            )
        <span class="kw">return</span> json.loads(result.stdout)

    <span class="kw">def</span> <span class="fn">__exit__</span>(self, *args):
        <span class="cm"># Гарантируем остановку при ошибке</span>
        subprocess.run(
            [<span class="str">"podman"</span>, <span class="str">"rm"</span>, <span class="str">"-f"</span>, self.name],
            capture_output=<span class="kw">True</span>
        )</code></pre>

<h2>Передача JSON через stdin</h2>
<p>Данные задачи сериализуются в JSON и передаются через stdin контейнера. Контейнер читает stdin, обрабатывает данные и записывает результат в stdout. Этот подход обеспечивает полную изоляцию и универсальность — контейнер не зависит от конкретного транспорта.</p>

<h2>Захват результатов из stdout</h2>
<p>Результат обработки парсится из stdout контейнера. Stderr используется для логов и отладки. При ненулевом коде возврата выбрасывается исключение с содержимым stderr.</p>

<h2>Обработка ошибок и удаление контейнера</h2>
<p>Метод <code>__exit__</code> контекстного менеджера гарантирует удаление контейнера даже при исключениях. Это предотвращает утечку ресурсов — зависшие контейнеры не будут накапливаться после сбоев.</p>

<h2>Интеграция с RQ</h2>
<p>Универсальная задача для {{RQ | Redis Queue}} выглядит элементарно — она принимает имя раннера и данные, загружает конфигурацию и запускает соответствующий контейнер. Это позволяет добавлять новые типы задач без изменения кода воркера.</p>

<h2>Заключение</h2>
<p>Универсальный контейнерный диспетчер — элегантное решение для систем с разнородными задачами. YAML-конфигурация, context manager и передача данных через stdin/stdout обеспечивают гибкость, надёжность и полную изоляцию выполнения.</p>

<!-- lang:en -->

<h2>Introduction</h2>
<p>When automating heterogeneous tasks, a common pattern emerges where a Python worker needs to launch different containers depending on the task type. Instead of hardcoding each container, we create a universal dispatcher driven by YAML configuration.</p>

<h2>YAML Configuration with Runners Section</h2>

<pre><code><span class="cm"># config.yaml</span>
runners:
  jira-processor:
    image: localhost/jira-proc:latest
    command: [<span class="str">"python"</span>, <span class="str">"process.py"</span>]
    podman_args:
      - <span class="str">"--pod"</span>
      - <span class="str">"main-stack"</span>
      - <span class="str">"--secret"</span>
      - <span class="str">"jira-token"</span>
    timeout: <span class="num">300</span>

  asterisk-handler:
    image: localhost/asterisk-ari:latest
    command: [<span class="str">"python"</span>, <span class="str">"handle.py"</span>]
    podman_args:
      - <span class="str">"--pod"</span>
      - <span class="str">"voip-stack"</span>
    timeout: <span class="num">60</span>

  report-generator:
    image: localhost/reports:latest
    command: [<span class="str">"python"</span>, <span class="str">"generate.py"</span>]
    podman_args: []
    timeout: <span class="num">600</span></code></pre>

<h2>EphemeralContainer Context Manager</h2>
<p>The context manager handles the complete container lifecycle, from creation to removal:</p>

<pre><code><span class="kw">import</span> subprocess, json, uuid

<span class="kw">class</span> <span class="fn">EphemeralContainer</span>:
    <span class="kw">def</span> <span class="fn">__init__</span>(self, runner_config):
        self.config = runner_config
        self.name = <span class="str">f"task-</span>{uuid.uuid4().hex[:8]}<span class="str">"</span>
        self.process = <span class="kw">None</span>

    <span class="kw">def</span> <span class="fn">__enter__</span>(self):
        <span class="kw">return</span> self

    <span class="kw">def</span> <span class="fn">run</span>(self, input_data):
        cmd = [<span class="str">"podman"</span>, <span class="str">"run"</span>, <span class="str">"--rm"</span>, <span class="str">"-i"</span>,
               <span class="str">"--name"</span>, self.name]
        cmd.extend(self.config.get(<span class="str">'podman_args'</span>, []))
        cmd.append(self.config[<span class="str">'image'</span>])
        cmd.extend(self.config.get(<span class="str">'command'</span>, []))

        result = subprocess.run(
            cmd,
            input=json.dumps(input_data).encode(),
            capture_output=<span class="kw">True</span>,
            timeout=self.config.get(<span class="str">'timeout'</span>, <span class="num">300</span>)
        )

        <span class="kw">if</span> result.returncode != <span class="num">0</span>:
            <span class="kw">raise</span> RuntimeError(
                <span class="str">f"Container failed: </span>{result.stderr.decode()}<span class="str">"</span>
            )
        <span class="kw">return</span> json.loads(result.stdout)

    <span class="kw">def</span> <span class="fn">__exit__</span>(self, *args):
        <span class="cm"># Make sure the container is removed on error</span>
        subprocess.run(
            [<span class="str">"podman"</span>, <span class="str">"rm"</span>, <span class="str">"-f"</span>, self.name],
            capture_output=<span class="kw">True</span>
        )</code></pre>

<h2>Passing JSON via stdin</h2>
<p>Task data is serialized to JSON and passed via the container's stdin. The container reads stdin, processes the data, and writes the result to stdout. This approach ensures complete isolation and universality — the container doesn't depend on a specific transport mechanizm.</p>

<h2>Capturing Results from stdout</h2>
<p>The result is parsed from the container's stdout. Stderr is used for logs and debugging. On a non-zero exit code, an exception is raised with the contents of stderr.</p>

<h2>Error Handling and Container Removal</h2>
<p>The context manager's <code>__exit__</code> method guarantees container removal even during exceptions. This prevents resource leaks — stuck containers won't accumulate after failures.</p>

<h2>Integration with RQ</h2>
<p>The universal {{RQ | Redis Queue}} task is trivial: it accepts a runner name and data, loads the config, and launches the corresponding container. New task types can be added without changing the worker code.</p>

<h2>Conclusion</h2>
<p>A universal container dispatcher is an elegant solution for systems with heterogeneous tasks. YAML configuration, context managers, and stdin/stdout data passing provide flexibility, reliability, and complete execution isolation.</p>

<!-- lang:he -->

<h2>מבוא</h2>
<p>באוטומציה של משימות מסוגים שונים חוזרת שוב ושוב אותה תבנית: worker ב-Python צריך להפעיל קונטיינרים שונים לפי סוג המשימה. במקום לקבע כל קונטיינר בקוד, אנחנו בונים dispatcher אוניברסלי שמנוהל באמצעות קובץ תצורה ב-YAML.</p>

<h2>תצורת YAML עם סעיף runners</h2>

<pre><code><span class="cm"># config.yaml</span>
runners:
  jira-processor:
    image: localhost/jira-proc:latest
    command: [<span class="str">"python"</span>, <span class="str">"process.py"</span>]
    podman_args:
      - <span class="str">"--pod"</span>
      - <span class="str">"main-stack"</span>
      - <span class="str">"--secret"</span>
      - <span class="str">"jira-token"</span>
    timeout: <span class="num">300</span>

  asterisk-handler:
    image: localhost/asterisk-ari:latest
    command: [<span class="str">"python"</span>, <span class="str">"handle.py"</span>]
    podman_args:
      - <span class="str">"--pod"</span>
      - <span class="str">"voip-stack"</span>
    timeout: <span class="num">60</span>

  report-generator:
    image: localhost/reports:latest
    command: [<span class="str">"python"</span>, <span class="str">"generate.py"</span>]
    podman_args: []
    timeout: <span class="num">600</span></code></pre>

<h2>מנהל ההקשר EphemeralContainer</h2>
<p>מנהל ההקשר (context manager) אחראי לכל מחזור החיים של הקונטיינר, מהיצירה ועד המחיקה:</p>

<pre><code><span class="kw">import</span> subprocess, json, uuid

<span class="kw">class</span> <span class="fn">EphemeralContainer</span>:
    <span class="kw">def</span> <span class="fn">__init__</span>(self, runner_config):
        self.config = runner_config
        self.name = <span class="str">f"task-</span>{uuid.uuid4().hex[:8]}<span class="str">"</span>
        self.process = <span class="kw">None</span>

    <span class="kw">def</span> <span class="fn">__enter__</span>(self):
        <span class="kw">return</span> self

    <span class="kw">def</span> <span class="fn">run</span>(self, input_data):
        cmd = [<span class="str">"podman"</span>, <span class="str">"run"</span>, <span class="str">"--rm"</span>, <span class="str">"-i"</span>,
               <span class="str">"--name"</span>, self.name]
        cmd.extend(self.config.get(<span class="str">'podman_args'</span>, []))
        cmd.append(self.config[<span class="str">'image'</span>])
        cmd.extend(self.config.get(<span class="str">'command'</span>, []))

        result = subprocess.run(
            cmd,
            input=json.dumps(input_data).encode(),
            capture_output=<span class="kw">True</span>,
            timeout=self.config.get(<span class="str">'timeout'</span>, <span class="num">300</span>)
        )

        <span class="kw">if</span> result.returncode != <span class="num">0</span>:
            <span class="kw">raise</span> RuntimeError(
                <span class="str">f"Container failed: </span>{result.stderr.decode()}<span class="str">"</span>
            )
        <span class="kw">return</span> json.loads(result.stdout)

    <span class="kw">def</span> <span class="fn">__exit__</span>(self, *args):
        <span class="cm"># מוודאים שהקונטיינר יוסר גם במקרה של שגיאה</span>
        subprocess.run(
            [<span class="str">"podman"</span>, <span class="str">"rm"</span>, <span class="str">"-f"</span>, self.name],
            capture_output=<span class="kw">True</span>
        )</code></pre>

<h2>העברת JSON דרך stdin</h2>
<p>נתוני המשימה עוברים סריאליזציה ל-JSON ומועברים לקונטיינר דרך stdin. הקונטיינר קורא את הקלט, מעבד את הנתונים וכותב את התוצאה ל-stdout. הגישה הזאת מבטיחה בידוד מלא ואוניברסליות: הקונטיינר לא תלוי באמצעי תעבורה מסוים.</p>

<h2>קריאת התוצאות מ-stdout</h2>
<p>תוצאת העיבוד נקראת מה-stdout של הקונטיינר. ה-stderr משמש ללוגים ולניפוי שגיאות. כשקוד היציאה שונה מאפס, נזרקת חריגה עם תוכן ה-stderr.</p>

<h2>טיפול בשגיאות והסרת הקונטיינר</h2>
<p>המתודה <code>__exit__</code> של מנהל ההקשר מבטיחה שהקונטיינר יימחק גם אם נזרקה חריגה. כך נמנעת דליפת משאבים: קונטיינרים תקועים לא מצטברים אחרי כשלים.</p>

<h2>שילוב עם RQ</h2>
<p>המשימה האוניברסלית ל-{{RQ | Redis Queue}} פשוטה מאוד: היא מקבלת שם של runner ונתונים, טוענת את התצורה ומפעילה את הקונטיינר המתאים. כך אפשר להוסיף סוגי משימות חדשים בלי לשנות את קוד ה-worker.</p>

<h2>סיכום</h2>
<p>dispatcher אוניברסלי לקונטיינרים הוא פתרון אלגנטי למערכות עם משימות מסוגים שונים. תצורת YAML, מנהל הקשר והעברת נתונים דרך stdin/stdout מעניקים גמישות, אמינות ובידוד מלא של ההרצה.</p>
