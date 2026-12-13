---
slug: facts-before-fix
view: dev
date: 2026-12-14
tags: [ci-cd, podman, networking]
translations:
  ru:
    title: "Найти причину, а не правдоподобную догадку"
    excerpt: "Как я довёл падающий деплой до рабочего состояния: читать код возврата, не путать TCP с аутентификацией, измерять переменные и искать рабочий аналог в том же окружении."
  en:
    title: "Find the cause, not a plausible guess"
    excerpt: "How I brought a failing deploy back to green: read the exit code, tell TCP apart from authentication, measure variables and look for a working analogue in the same environment."
  he:
    title: "למצוא את הסיבה, לא ניחוש סביר"
    excerpt: "איך החזרתי דיפלוי שנכשל למצב עובד: לקרוא את קוד היציאה, לא לבלבל בין TCP לבין אימות, למדוד משתנים ולחפש אנלוג עובד באותה סביבה."
---

<!-- lang:ru -->

## Падение — это симптом, а не задача

Задача пришла одной строкой, когда я поднимал новый проект: «исправь падение пайплайна». Свежий сервис, свой репозиторий, свой workflow `Deploy` — и он красный на каждом пуше в `main`: три последних запуска подряд. Первое желание в такой ситуации — найти виноватый коммит и поправить в нём то, что выглядит подозрительно. Это самое дорогое из возможных решений: правка на основе догадки добавляет ещё одно изменение, о котором ничего не известно, и следующий красный запуск уже не отличить от регрессии.

<!-- вилка: сколько всего было запусков и сколько времени занял поиск — если хочется назвать цифры -->

Дальше я держал одно правило: пока причина не подтверждена фактом из системы, любая правка — ставка. Правка гипотезу не проверяет, она её следствие. Проверяет наблюдение, которое даёт новый факт. Круг получается такой:

```mermaid
flowchart TD
    A["Симптом: запуск красный"]:::neutral --> B["Факт из лога: шаг, код возврата, строка"]:::neutral
    B --> C["Гипотеза: на каком слое отказ"]:::neutral
    C --> D["Минимальная проверка, дающая факт"]:::neutral
    D -->|"опровергнута"| C
    D -->|"подтверждена"| E["Правка, снимающая причину"]:::good
    E --> F["Новый запуск — следующий факт"]:::neutral
    F --> B
```

Круг замыкается не на правке, а на следующем запуске: он и есть источник истины.

## Первый факт: код возврата, а не догадка

Лог падения открывается двумя командами: `gh run view` показывает, на каком шаге упало, `gh run view --log-failed` — саму строку. В моём случае:

```
/home/runner/_work/_temp/….sh: line 5: podman: command not found
##[error]Process completed with exit code 127
```

Здесь два факта сразу. Первый: код 127 — это «команда не найдена», то есть отказ окружения, а не ошибка в коде сервиса. Второй: тот же лог у всех трёх последних запусков, значит регрессии от последнего коммита нет — и читать его дифф вообще не нужно. Одна команда сэкономила весь разбор изменений.

Отдельно отмечу: чтобы добраться до лога, пришлось разбираться не с пайплайном, а с доступом к логу — сначала сеть не отдавала архив, потом `gh` не мог записать его в кэш. Это тоже факты, и лечатся они разрешениями, а не правкой workflow. Не путайте препятствие на пути к данным с самими данными.

## Правка, которая добывает факт

Гипотеза: `podman` на раннере нет, значит пусть workflow поставит его сам — шаг проверяет наличие и при отсутствии ставит пакет через `apt` или `dnf`. Установочный шаг сам по себе правка, но ценность его была не в установке, а в следующем факте:

```
podman not found on the runner - installing it
sudo: a password is required
```

Раннер живёт в контейнере, и `sudo` там закрыт. Гипотеза «поставить podman из CI» отпала за один запуск, без гаданий про образ раннера.

Отсюда приём, которым я потом пользовался ещё дважды: если гипотезу нельзя проверить иначе, кроме правки, делайте правку так, чтобы она падала с внятным сообщением. Вместо `sudo: a password is required` в аннотациях запуска должна стоять инструкция: «podman на раннере нет, passwordless sudo недоступен, поставьте командой такой-то и перезапустите». Такой шаг ничего не чинит, но превращает следующий красный запуск в готовое решение.

## Ошибку надо читать буквально

Пользователь добавил ключ в `authorized_keys` и попросил перезапустить. Соблазн согласиться велик: перезапуск дешёвый. Но в логе стояло `Connection refused`, а это отказ на уровне TCP — до того, как sshd вообще посмотрит на ключ. Ключ, который хост не принял, даёт другую строку: `Permission denied (publickey)`. Разные слои, разные причины, разные правки.

Я не стал перезапускать «на всякий случай» и назвал слой. Перезапуск всё равно случился — и дал тот же `Connection refused`, что подтвердило: `authorized_keys` здесь ни при чём, и круг на его правке мы не потеряли.

Порядок слоёв, по которому стоит идти сверху вниз:

```mermaid
flowchart TD
    A["TCP: адрес и порт"]:::neutral -->|"refused, timed out"| A1["Сеть, sshd, порт"]:::bad
    A -->|"соединение установлено"| B["sshd: предлагаем ключ"]:::neutral
    B -->|"Permission denied"| B1["authorized_keys, ключ, пользователь"]:::bad
    B -->|"аутентификация прошла"| C["Команда на хосте"]:::neutral
    C -->|"command not found, exit 127"| C1["Окружение раннера или хоста"]:::bad
    C --> D["Конфиг и креды оператора"]:::neutral
```

Таблица тех же слоёв — в том виде, в котором удобно сверяться с логом:

| Строка в логе | Слой | Что проверять |
| --- | --- | --- |
| `command not found`, exit 127 | окружение | наличие инструмента и `PATH` |
| `sudo: a password is required` | права в контейнере | есть ли passwordless sudo |
| `Could not resolve hostname` | DNS | значение адреса в секрете |
| `Connection refused` | TCP | слушает ли sshd и на каком порту |
| `timed out`, `No route to host` | маршрут и файрвол | правила сети, доступность хоста |
| `Permission denied (publickey)` | аутентификация | `authorized_keys`, какой ключ предлагается |
| exit 125 | podman | `login`, `pull`, `build`, права на пакет |

## Измерять, а не спорить о переменных

Следующая гипотеза: в секретах репозитория мусор — лишний перевод строки, обрезанное значение, не тот порт. Спорить об этом бессмысленно, проверяется измерением: временный шаг, который печатает переменные.

Тонкость, на которой такой шаг обычно и проваливается: GitHub маскирует значения секретов в логах, поэтому `echo "$DEPLOY_HOST"` даст `***`. Печатать надо так, чтобы точное совпадение с секретом не складывалось, — например, с пробелом между символами, — и обязательно добавлять длину в байтах: лишний байт и есть тот самый перевод строки. Для ключа — только размер и первая строка, содержимое в лог не попадает никогда.

Результат: значения чистые, длины ровно по длине адреса и имени пользователя, порт не задан вовсе. Гипотеза «мусор в переменных» закрыта одним запуском. Заодно стало видно, что шаг временный и его не жалко держать до зелёного прогона.

## Точка наблюдения важнее значения

Дальше случилось самое полезное за всю историю. CI получал `Connection refused` на адрес хоста, а ручной тест с той же машины подключался успешно. Разница была не в значении переменной, а в том, откуда мы смотрим: из сетевого namespace хоста соединение проходит, из контейнера раннера — нет.

Правило, которое я вынес: сравнивать можно только одинаковые точки наблюдения. «У меня локально работает» без указания, где именно, — не факт, а шум. Пока сравнивались разные места, гипотезы множились; как только обе проверки встали в один сетевой namespace, остался один вопрос — чем контейнерная сеть отличается от хостовой.

Для этого я собрал воспроизводящий тест: ключ из base64 в переменной окружения раскладывается во временный файл с правами `600`, дальше `nc -vz` для TCP и `ssh -v` для sshd. Тот же путь, что в CI, но запускается руками в одном окне.

## Рабочий аналог рядом

В том же окружении, на том же раннере, работал другой пайплайн того же типа. Это лучший источник истины, который бывает: не документация про идеальную систему, а работающая система в вашем окружении.

Читать в нём стоило не shell-код, а комментарии. Там было написано прямым текстом: из контейнера хост достижим по имени `host.containers.internal`, а не по внешнему адресу машины. Одно значение секрета — и проверка подключения, сборка на хосте и пуш в реестр прошли впервые.

## После переноса сборки перепроверьте остальные шаги

Сборку пришлось перевезти с раннера на хост деплоя: раннер — контейнер, менять его образ нельзя, а `podman` нужен. Это архитектурное решение, принятое по ограничению, а не по вкусу, — и оно сразу обесценило часть пайплайна. Шаг `podman pull` падал с `denied`, потому что у PAT не было доступа к только что созданному приватному пакету.

Чинить права было бы лечением симптома: образ после сборки уже лежит на хосте локально, тянуть его из реестра незачем. Шаг удалили, логин оставили — он нужен для откатов на старый тег. Правило простое: перенесли место действия — перечитайте весь список шагов на актуальность. Половина из них могла описывать мир, которого больше нет.

## Где остановиться

В конце пайплайн упёрся в отсутствие файла конфигурации на хосте — того самого, где лежат доступы к Jira и мессенджеру для нового сервиса. Здесь важно не «дожать до зелёного», а увидеть границу: конфиг с кредами по дизайну создаёт человек на хосте, в CI его нет и быть не должно.

Падение на этом шаге корректно. Хороший пайплайн в такой ситуации не выдаёт стектрейс, а печатает готовые команды: что создать, чем заполнить, какие права выставить. Всё, что CI не может и не должен делать сам, — это не баг пайплайна, а последний ручной шаг, и он должен быть назван явно.

## Что я вынес

1. Симптом — не задача. Пока причина не подтверждена фактом, правка — ставка.
2. Первый источник факта — код возврата и строка лога, а не дифф последнего коммита.
3. Одинаковый лог у нескольких запусков снимает вопрос о регрессии.
4. Правку, которая проверяет гипотезу, делайте с внятным сообщением при отказе.
5. Читайте ошибку буквально: `Connection refused` и `Permission denied` — разные слои.
6. Значения измеряйте, а не обсуждайте: с длиной в байтах и обходом маскирования.
7. Сравнивайте только одинаковые точки наблюдения — netns с netns, контейнер с контейнером.
8. Ищите работающий аналог в своём окружении и читайте его комментарии.
9. После смены места действия перепроверьте остальные шаги на актуальность.
10. Останавливайтесь там, где начинается то, что CI делать не должен.

Подробности про контейнеры и сеть, из которых выросла эта история, — в статьях про [SSH-туннели в контейнерах](/ru/dev/blog/ssh-tunnels-containers/) и [эфемерные sidecar-поды](/ru/dev/blog/ephemeral-sidecar-podman-pods/).

<!-- lang:en -->

## A failure is a symptom, not a task

The task arrived as a single line while I was setting up a new project: «fix the pipeline failure». A fresh service, its own repository, its own `Deploy` workflow — and it is red on every push to `main`: three runs in a row. The first instinct in that situation is to find the guilty commit and patch whatever looks suspicious in it. That is the most expensive option available: a fix built on a guess adds one more change nobody knows anything about, and the next red run is no longer distinguishable from a regression.

The rule I held to from there on: until the cause is confirmed by a fact from the system, any fix is a bet. A fix does not test a hypothesis, it follows from one. What tests a hypothesis is an observation that produces a new fact. The loop looks like this:

```mermaid
flowchart TD
    A["Symptom: the run is red"]:::neutral --> B["Fact from the log: step, exit code, line"]:::neutral
    B --> C["Hypothesis: which layer failed"]:::neutral
    C --> D["Minimal check that yields a fact"]:::neutral
    D -->|"refuted"| C
    D -->|"confirmed"| E["Fix that removes the cause"]:::good
    E --> F["New run — the next fact"]:::neutral
    F --> B
```

The loop closes not on the fix but on the next run: that is the source of truth.

## First fact: the exit code, not a guess

The failure log opens with two commands: `gh run view` shows which step failed, `gh run view --log-failed` shows the line itself. In my case:

```
/home/runner/_work/_temp/….sh: line 5: podman: command not found
##[error]Process completed with exit code 127
```

Two facts at once. First: exit code 127 means «command not found», so this is an environment failure, not a bug in the service code. Second: the same log appears on all three recent runs, so there is no regression from the last commit — and there is no reason to read its diff at all. One command saved the whole change review.

A side note: to get to the log I had to deal not with the pipeline but with access to the log — first the network refused to serve the archive, then `gh` could not write it to the cache. Those are facts too, and permissions fix them, not edits to the workflow. Do not confuse an obstacle on the way to the data with the data itself.

## A fix that produces a fact

Hypothesis: the runner has no `podman`, so let the workflow install it — a step that checks availability and installs the package through `apt` or `dnf` when it is missing. That step is a fix in itself, but its value was not the installation, it was the next fact:

```
podman not found on the runner - installing it
sudo: a password is required
```

The runner lives in a container and `sudo` there is closed. The hypothesis «install podman from CI» died in one run, with no guessing about the runner image.

Hence a technique I used twice more later: if a hypothesis can only be tested by a change, make the change fail with a clear message. Instead of `sudo: a password is required`, the run annotation should carry the instruction: «the runner has no podman and no passwordless sudo, install it with this command and re-run». Such a step fixes nothing, but it turns the next red run into a ready-made decision.

## Read the error literally

The user added the key to `authorized_keys` and asked me to retry. The temptation to agree is strong: a retry is cheap. But the log said `Connection refused`, and that is a TCP-level rejection — before sshd ever looks at the key. A key the host does not accept produces a different line: `Permission denied (publickey)`. Different layers, different causes, different fixes.

So I did not retry «just in case»; I named the layer. The retry happened anyway — and produced the same `Connection refused`, which confirmed that `authorized_keys` is irrelevant here and we lost no round on fixing it.

The order of layers, top to bottom:

```mermaid
flowchart TD
    A["TCP: address and port"]:::neutral -->|"refused, timed out"| A1["Network, sshd, port"]:::bad
    A -->|"connection established"| B["sshd: offer the key"]:::neutral
    B -->|"Permission denied"| B1["authorized_keys, key, user"]:::bad
    B -->|"authentication passed"| C["Command on the host"]:::neutral
    C -->|"command not found, exit 127"| C1["Runner or host environment"]:::bad
    C --> D["Operator config and credentials"]:::neutral
```

The same layers as a table, in the shape you can check against a log:

| Line in the log | Layer | What to check |
| --- | --- | --- |
| `command not found`, exit 127 | environment | tool availability, `PATH` |
| `sudo: a password is required` | rights inside the container | passwordless sudo available |
| `Could not resolve hostname` | DNS | the address value in the secret |
| `Connection refused` | TCP | does sshd listen, on which port |
| `timed out`, `No route to host` | routing and firewall | network rules, host reachability |
| `Permission denied (publickey)` | authentication | `authorized_keys`, which key is offered |
| exit 125 | podman | `login`, `pull`, `build`, package permissions |

## Measure instead of arguing about variables

Next hypothesis: the repository secrets are dirty — a stray newline, a truncated value, the wrong port. Arguing about it is pointless; it is measured: a temporary step that prints the variables.

The catch where such a step usually fails: GitHub masks secret values in logs, so `echo "$DEPLOY_HOST"` gives `***`. Print them in a way that does not form the exact secret string — for example with a space between characters — and always add the byte length: one byte too many is precisely that newline. For the key, print only the size and the first line; the contents never reach the log.

Result: the values were clean, the lengths matched the address and the user name exactly, the port was not set at all. The «dirty variables» hypothesis closed in one run. It also became clear that the step was temporary and could safely stay until a green run.

## The vantage point matters more than the value

Then came the most useful moment of the whole story. CI got `Connection refused` to the host address, while a manual test from the same machine connected fine. The difference was not in a variable value but in where we were looking from: from the host network namespace the connection works, from the runner container it does not.

The rule I took from it: compare only identical vantage points. «It works locally for me», with no word on where exactly, is noise, not a fact. While we compared different places, hypotheses multiplied; once both checks stood in the same network namespace, one question remained — how the container network differs from the host one.

For that I built a reproducing test: the key from base64 in an environment variable lands in a temporary file with `600` permissions, then `nc -vz` for TCP and `ssh -v` for sshd. Same path as in CI, but run by hand in one window.

## A working analogue next door

In the same environment, on the same runner, another pipeline of the same kind was working. That is the best source of truth there is: not documentation about an ideal system, but a working system in your environment.

What was worth reading there was not the shell code but the comments. They said it plainly: from a container the host is reachable by the name `host.containers.internal`, not by the machine's external address. One secret value — and the connectivity check, the build on the host and the push to the registry passed for the first time.

## After moving the build, re-read the other steps

The build had to move from the runner to the deploy host: the runner is a container, its image cannot be changed, and `podman` is required. That is an architectural decision forced by a constraint rather than by taste — and it instantly devalued part of the pipeline. The `podman pull` step failed with `denied`, because the PAT had no access to the freshly created private package.

Fixing permissions would have been treating a symptom: after the build the image already sits on the host locally, and there is no reason to pull it from the registry. The step was removed, the login stayed — it is needed for rollbacks to an older tag. The rule is simple: move where the work happens, and re-read every step for relevance. Half of them may describe a world that no longer exists.

## Where to stop

In the end the pipeline hit the absence of a configuration file on the host — the one holding the Jira and messenger credentials for the new service. What matters here is not «pushing it to green» but seeing the boundary: by design that credential file is created by a human on the host; it is not in CI and must not be.

Failing at that step is correct. A good pipeline does not dump a stack trace there; it prints ready-made commands: what to create, what to fill in, which permissions to set. Anything CI can neither do nor should do is not a pipeline bug but the last manual step, and it has to be named explicitly.

## What I took away

1. A symptom is not a task. Until the cause is confirmed by a fact, a fix is a bet.
2. The first source of fact is the exit code and the log line, not the last commit's diff.
3. The same log across several runs rules out a regression.
4. A fix that tests a hypothesis should fail with a clear message.
5. Read the error literally: `Connection refused` and `Permission denied` are different layers.
6. Measure values instead of debating them: byte length and a way around masking.
7. Compare only identical vantage points — netns with netns, container with container.
8. Look for a working analogue in your own environment and read its comments.
9. After moving where the work happens, re-check the other steps for relevance.
10. Stop where the things CI must not do begin.

More on the containers and networking this story grew out of — in the articles on [SSH tunnels in containers](/en/dev/blog/ssh-tunnels-containers/) and [ephemeral sidecar pods](/en/dev/blog/ephemeral-sidecar-podman-pods/).

<!-- lang:he -->

## כשל הוא סימפטום, לא משימה

המשימה הגיעה בשורה אחת, בזמן שהקמתי פרויקט חדש: «תקן את כשל הצינור». שירות חדש, מאגר משלו, workflow בשם `Deploy` משלו — והוא אדום בכל דחיפה ל-`main`: שלוש הרצות ברצף. הדחף הראשון במצב כזה הוא למצוא את הקומיט האשם ולתקן בו את מה שנראה חשוד. זו האפשרות היקרה מכולן: תיקון שמבוסס על ניחוש מוסיף שינוי נוסף שאין עליו שום מידע, וההרצה האדומה הבאה כבר לא ניתנת להבחנה מרגרסיה.

הכלל שהחזקתי בו מכאן והלאה: כל עוד הסיבה לא אומתה בעובדה מהמערכת, כל תיקון הוא הימור. תיקון לא בודק השערה, הוא תוצאה שלה. מה שבודק השערה הוא תצפית שמייצרת עובדה חדשה. הלולאה נראית כך:

```mermaid
flowchart TD
    A["סימפטום: ההרצה אדומה"]:::neutral --> B["עובדה מהלוג: שלב, קוד יציאה, שורה"]:::neutral
    B --> C["השערה: באיזה שכבה הכשל"]:::neutral
    C --> D["בדיקה מינימלית שנותנת עובדה"]:::neutral
    D -->|"הופרכה"| C
    D -->|"אומתה"| E["תיקון שמסיר את הסיבה"]:::good
    E --> F["הרצה חדשה — העובדה הבאה"]:::neutral
    F --> B
```

הלולאה נסגרת לא על התיקון אלא על ההרצה הבאה: היא מקור האמת.

## העובדה הראשונה: קוד היציאה, לא ניחוש

לוג הכשל נפתח בשתי פקודות: `gh run view` מראה באיזה שלב נפל, ו-`gh run view --log-failed` מראה את השורה עצמה. אצלי זה היה:

```
/home/runner/_work/_temp/….sh: line 5: podman: command not found
##[error]Process completed with exit code 127
```

שתי עובדות בבת אחת. הראשונה: קוד 127 פירושו «הפקודה לא נמצאה», כלומר כשל סביבה ולא באג בקוד השירות. השנייה: אותו לוג בשלוש ההרצות האחרונות, כלומר אין רגרסיה מהקומיט האחרון — ואין שום צורך לקרוא את ה-diff שלו. פקודה אחת חסכה את כל סקירת השינויים.

הערה בצד: כדי להגיע ללוג הייתי צריך להתמודד לא עם הצינור אלא עם הגישה ללוג — קודם הרשת לא מסרה את הארכיון, אחר כך `gh` לא הצליח לכתוב אותו למטמון. גם אלה עובדות, והן נרפאות בהרשאות ולא בעריכת ה-workflow. אל תבלבלו בין מכשול בדרך לנתונים לבין הנתונים עצמם.

## תיקון שמייצר עובדה

השערה: אין `podman` ברָאנר, אז שה-workflow יתקין אותו בעצמו — שלב שבודק זמינות ומתקין את החבילה דרך `apt` או `dnf` כשהיא חסרה. השלב הזה הוא תיקון בפני עצמו, אבל הערך שלו לא היה ההתקנה אלא העובדה הבאה:

```
podman not found on the runner - installing it
sudo: a password is required
```

הראנר חי בתוך קונטיינר, ו-`sudo` שם סגור. ההשערה «להתקין podman מתוך ה-CI» נפלה בהרצה אחת, בלי ניחושים על תמונת הראנר.

מכאן שיטה שהשתמשתי בה עוד פעמיים: אם השערה ניתנת לבדיקה רק באמצעות שינוי, עשו את השינוי כך שייפול עם הודעה ברורה. במקום `sudo: a password is required` צריכה להיות בהערת ההרצה הוראה: «אין podman בראנר ואין passwordless sudo, התקינו בפקודה הזו והריצו מחדש». שלב כזה לא מתקן דבר, אבל הוא הופך את ההרצה האדומה הבאה להחלטה מוכנה.

## את השגיאה צריך לקרוא כפשוטה

המשתמש הוסיף את המפתח ל-`authorized_keys` וביקש לנסות שוב. הפיתוי להסכים גדול: הרצה חוזרת זולה. אבל בלוג עמד `Connection refused`, וזה דחייה ברמת TCP — לפני ש-sshd בכלל מסתכל על המפתח. מפתח שהמארח לא מקבל נותן שורה אחרת: `Permission denied (publickey)`. שכבות שונות, סיבות שונות, תיקונים שונים.

לא הרצתי שוב «ליתר ביטחון» אלא קראתי לשכבה בשמה. ההרצה החוזרת בכל זאת קרתה — והחזירה את אותו `Connection refused`, מה שאישר ש-`authorized_keys` לא רלוונטי כאן ושאיבדנו סיבוב על תיקונו.

סדר השכבות, מלמעלה למטה:

```mermaid
flowchart TD
    A["TCP: כתובת ופורט"]:::neutral -->|"refused, timed out"| A1["רשת, sshd, פורט"]:::bad
    A -->|"החיבור נוצר"| B["sshd: מציעים מפתח"]:::neutral
    B -->|"Permission denied"| B1["authorized_keys, מפתח, משתמש"]:::bad
    B -->|"האימות עבר"| C["פקודה על המארח"]:::neutral
    C -->|"command not found, exit 127"| C1["סביבת הראנר או המארח"]:::bad
    C --> D["קונפיג ו credentials של המפעיל"]:::neutral
```

אותן שכבות בטבלה, בצורה שנוח להצליב מול הלוג:

| שורה בלוג | שכבה | מה לבדוק |
| --- | --- | --- |
| `command not found`, exit 127 | סביבה | זמינות הכלי ו-`PATH` |
| `sudo: a password is required` | הרשאות בקונטיינר | האם יש passwordless sudo |
| `Could not resolve hostname` | DNS | ערך הכתובת בסוד |
| `Connection refused` | TCP | האם sshd מאזין ובאיזה פורט |
| `timed out`, `No route to host` | ניתוב וחומת אש | כללי רשת, זמינות המארח |
| `Permission denied (publickey)` | אימות | `authorized_keys`, איזה מפתח מוצע |
| exit 125 | podman | `login`, `pull`, `build`, הרשאות לחבילה |

## למדוד במקום להתווכח על משתנים

ההשערה הבאה: בסודות של המאגר יש לכלוך — שורה מיותרת, ערך קטוע, פורט לא נכון. להתווכח על זה חסר טעם; זה נמדד: שלב זמני שמדפיס את המשתנים.

המלכודת שבה שלב כזה בדרך כלל נופל: GitHub מסווה ערכי סודות בלוגים, ולכן `echo "$DEPLOY_HOST"` ייתן `***`. צריך להדפיס כך שהתאמה מדויקת לסוד לא תיווצר — למשל עם רווח בין התווים — ובהכרח להוסיף את האורך בבייטים: בייט עודף הוא בדיוק שורת המעבר ההיא. לגבי המפתח — רק הגודל והשורה הראשונה; התוכן לא מגיע ללוג לעולם.

התוצאה: הערכים נקיים, האורכים בדיוק באורך הכתובת ושם המשתמש, והפורט לא מוגדר בכלל. ההשערה «לכלוך במשתנים» נסגרה בהרצה אחת. בדרך התברר גם שהשלב זמני ואפשר להשאיר אותו עד הרצה ירוקה.

## נקודת התצפית חשובה יותר מהערך

אחר כך קרה הדבר השימושי ביותר בכל הסיפור. ה-CI קיבל `Connection refused` לכתובת המארח, בעוד בדיקה ידנית מאותה מכונה התחברה בהצלחה. ההבדל לא היה בערך של משתנה אלא במקום שממנו מסתכלים: מ-network namespace של המארח החיבור עובר, מהקונטיינר של הראנר — לא.

הכלל שהסקתי: אפשר להשוות רק נקודות תצפית זהות. «אצלי מקומית זה עובד» בלי לומר איפה בדיוק — זה רעש, לא עובדה. כל עוד השווינו מקומות שונים, ההשערות התרבו; ברגע ששתי הבדיקות עמדו באותו network namespace, נשארה שאלה אחת — במה רשת הקונטיינר שונה מרשת המארח.

לשם כך בניתי בדיקה משחזרת: המפתח מ-base64 במשתנה סביבה נפרס לקובץ זמני בהרשאות `600`, אחר כך `nc -vz` ל-TCP ו-`ssh -v` ל-sshd. אותו מסלול כמו ב-CI, אבל מורץ ביד בחלון אחד.

## אנלוג עובד ליד

באותה סביבה, על אותו ראנר, עבד צינור אחר מאותו סוג. זה מקור האמת הטוב ביותר שיש: לא תיעוד על מערכת אידיאלית אלא מערכת עובדת בסביבה שלכם.

מה שהיה שווה לקרוא שם זה לא קוד ה-shell אלא ההערות. שם היה כתוב במפורש: מתוך קונטיינר המארח נגיש בשם `host.containers.internal`, ולא בכתובת החיצונית של המכונה. ערך סוד אחד — ובדיקת החיבור, הבנייה על המארח והדחיפה לרישום עברו בפעם הראשונה.

## אחרי העברת הבנייה — לבדוק מחדש את שאר השלבים

את הבנייה היה צריך להעביר מהראנר למארח הדיפלוי: הראנר הוא קונטיינר, אי אפשר לשנות את התמונה שלו, ו-`podman` נדרש. זו החלטה ארכיטקטונית שנכפתה על ידי אילוץ ולא על ידי טעם — והיא מיד הפחיתה מערכם של חלקים בצינור. השלב `podman pull` נפל עם `denied`, כי ל-PAT לא היה גישה לחבילה הפרטית שנוצרה זה עתה.

תיקון הרשאות היה טיפול בסימפטום: אחרי הבנייה התמונה כבר נמצאת על המארח מקומית, ואין סיבה למשוך אותה מהרישום. את השלב הסרנו, את הכניסה השארנו — היא נדרשת לחזרה לגרסה קודמת. הכלל פשוט: העברתם את מקום הפעולה — קיראו מחדש את כל רשימת השלבים לבדיקת רלוונטיות. חצי מהם אולי מתארים עולם שכבר לא קיים.

## איפה לעצור

בסוף הצינור נתקל בהיעדר קובץ קונפיגורציה על המארח — זה שמחזיק את הגישות ל-Jira ולמסנג'ר של השירות החדש. מה שחשוב כאן הוא לא «לדחוף לירוק» אלא לראות את הגבול: את קובץ הקרדנציאלס, לפי התכנון, יוצר אדם על המארח; הוא לא נמצא ב-CI ואסור שיהיה.

כשל בשלב הזה הוא תקין. צינור טוב לא מפליט שם stack trace אלא מדפיס פקודות מוכנות: מה ליצור, במה למלא, אילו הרשאות לקבוע. כל מה ש-CI לא יכול ולא צריך לעשות — זה לא באג בצינור אלא השלב הידני האחרון, וחייבים לקרוא לו בשם מפורש.

## מה לקחתי מזה

1. סימפטום הוא לא משימה. כל עוד הסיבה לא אומתה בעובדה, תיקון הוא הימור.
2. מקור העובדה הראשון הוא קוד היציאה ושורת הלוג, ולא ה-diff של הקומיט האחרון.
3. אותו לוג בכמה הרצות שולל רגרסיה.
4. תיקון שבודק השערה צריך להיכשל עם הודעה ברורה.
5. קיראו את השגיאה כפשוטה: `Connection refused` ו-`Permission denied` הם שכבות שונות.
6. ערכים יש למדוד ולא לדון בהם: אורך בבייטים ועקיפת הסיווג.
7. השוו רק נקודות תצפית זהות — netns מול netns, קונטיינר מול קונטיינר.
8. חפשו אנלוג עובד בסביבה שלכם וקיראו את ההערות שלו.
9. אחרי שינוי מקום הפעולה בדקו מחדש את רלוונטיות שאר השלבים.
10. עצרו במקום שבו מתחיל מה ש-CI לא צריך לעשות.

פרטים נוספים על הקונטיינרים והרשת שמהם צמח הסיפור — במאמרים על [מנהרות SSH בקונטיינרים](/he/dev/blog/ssh-tunnels-containers/) ועל [פודי sidecar אפמרליים](/he/dev/blog/ephemeral-sidecar-podman-pods/).
