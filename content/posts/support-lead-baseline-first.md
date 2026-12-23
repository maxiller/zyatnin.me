---
slug: support-lead-baseline-first
view: leader
date: 2026-11-10
tags: [process, kpi, support-management]
series: support-strategy
part: 3
translations:
  ru:
    title: "Baseline раньше целей: почему годовые планы проваливаются на старте"
    excerpt: "Цель без измеренной точки А — гипотеза, выдающая себя за план. Сначала baseline из трекера, потом калибровка целей с руководством."
  en:
    title: "Baseline before goals: why annual plans collapse at the start"
    excerpt: "A goal without a measured point A is a hypothesis posing as a plan. Take the baseline from the tracker first, then calibrate goals with management."
  he:
    title: "בסיס לפני מטרות: למה תוכניות שנתיות קורסות כבר בהתחלה"
    excerpt: "מטרה בלי נקודת מוצא מדודה היא השערה שמתיימרת להיות תוכנית. קודם בסיס מהמערכת, אחר כך כיול המטרות עם ההנהלה."
---

<!-- lang:ru -->

## Введение

В первый рабочий день на позиции лида поддержки у меня было два документа: список ожиданий от руководства и уверенность, что я знаю, как их выполнить. Через месяц выяснилось, что половина ожиданий измерялась не тем, чем я думал, а вторая половина не измерялась никак. Цифры, которые я называл на планёрках, были суммой чужих впечатлений.

[«Границы ответственности»](/ru/blog/lead/support-lead-boundaries/) освобождают время лида от чужих решений. Эта статья — о том, на что его потратить в первые недели. Тезис простой и неприятный: цель, поставленная до измерения, — это гипотеза, которая выдаёт себя за план.

## Цели в день старта — типовая ошибка

Цели обычно приходят готовыми: из ожиданий руководителя, описания вакансии, прошлогоднего плана. «Первый ответ в течение 30 минут», «сократить время решения вдвое» — звучит как постановка задачи, а по сути пожелание. Такие цели не переживают первый месяц:

- **У них нет начала.** «Сократить вдвое» не содержит числа «от». Через квартал не с чем сравнивать.
- **Они описывают не тот объект.** Среднее время решения включает заявки, которые месяцами ждут ответа клиента. Метрика двигается, когда клиент соизволил ответить, а не когда работает команда.
- **Измеритель подбирается задним числом.** Сначала цель, потом метрика, которая её «подтвердит». Так появляются отчёты, где всё хорошо.

В годовом плане, по которому я работаю, это названо первой типовой ошибкой лида. Измерять страшно — факт может оказаться хуже ожиданий, — поэтому цель ставится первой: она создаёт ощущение контроля. Мнимое.

```mermaid
flowchart TD
    Q{"На чём стоит цель?"}:::neutral
    Q -->|"на ожиданиях"| A["Гипотеза, выданная за план"]:::bad
    A --> M["Метрика подбирается под ответ"]:::bad
    M --> Z["Через квартал непонятно, стало ли лучше"]:::bad
    Q -->|"на измеренной точке А"| B["Цель с базой, сроком и владельцем"]:::good
    B --> C["Видно узкое место и первый шаг"]:::good
```

## Что меняет точка А

{{Baseline | в русской практике — базовая линия, точка А}} — измеренное состояние сервиса на входе: сколько заявок приходит, какого рода, сколько времени до первого ответа и до решения, где поток стоит. Не ощущение «вроде справляемся», а счёт по событиям из трекера.

Цель «первый ответ за 30 минут» при факте «первый ответ через три дня» — это не цель, а другой сервис с другим штатом. Между фактом и целью лежит не мотивация, а работа: триаж первого касания, дежурства, регламент эскалаций.

Baseline даёт три вещи важнее самой цифры:

1. **Масштаб.** Он почти всегда отличается от того, что кажется: часть потока — не инциденты, а вопросы и запросы на изменение.
2. **Узкое место.** Гипотез обычно пять, факт называет одну — и это экономит квартал.
3. **Проверяемость.** Не «ускорить реакцию», а «первый ответ с трёх дней до восьми часов к концу второго квартала». Такую цель можно проверить, оспорить и разбить на шаги.

<!-- вилка: 3–4 фактических значения точки А — MTTA, доля реопенов, доля решений по базе знаний, просроченные заявки. -->

## Baseline из трекера за первый месяц

Первый месяц — единственное время, когда у вас есть право не знать цифр. Поэтому выгрузка делается сразу и целиком, даже если разбирать её вы будете постепенно.

| Показатель | Что показывает | Зачем в точке А |
| --- | --- | --- |
| Объём и структура потока | Заявок в неделю по категориям: инцидент, вопрос, запрос на изменение | Масштаб и правильная очередь |
| Время первого ответа | От создания заявки до первого содержательного ответа | Дисциплина реакции, а не занятость |
| Время до решения | От создания до закрытия — с разделением на время в работе и время в ожидании | Работа команды отдельно от ожидания клиента |
| Реопены и возвраты | Доля заявок, открытых повторно | Качество решения, а не скорость закрытия |
| Доля эскалаций | Передачи в L2 и L3 | Где ломается маршрут и не хватает компетенций |
| Возраст бэклога | Заявки, висящие дольше норматива | Тихие нарушения, которых не видно в отчётах |
| Нагрузка по инженерам | Распределение заявок и времени | Мощность и одноточечные риски |

Правила, без которых выгрузка превращается в набор несопоставимых чисел:

- **Один период, один источник.** Данные из чата, почты и памяти в baseline не входят.
- **Определения записаны.** «Первый ответ» — шаблонное подтверждение или содержательный ответ? Пока это не зафиксировано, цифру можно трактовать как угодно.
- **Считаем по событиям, а не по текущим статусам**, и разделяем время в работе и в ожидании.
- **Никаких ручных правок.** Одна цифра, «поправленная, чтобы не выглядело так плохо», — и baseline перестаёт быть аргументом.

<!-- вилка: свои выгрузки — какие поля, за какой период, где хранится таблица. -->

Отдельно стоит учесть то, чего в трекере нет: ручные операции, переключение между системами, разбор инцидентов в чате. Именно это объясняет, почему инженер «занят, но заявки не закрываются».

## Калибровка с руководством

Второй месяц — время разговора, и его лучше готовить как защиту проекта. Схема — четыре шага:

1. **Факт.** Точка А без прикрас и оправданий.
2. **Узкое место.** Одна-две причины, подтверждённые данными.
3. **Вектор.** Что изменится после конкретных шагов и какие цели это даёт на год.
4. **Запрос.** Если нужен ресурс — человек, инструмент, решение руководства, — он называется прямо и в том же разговоре.

Правила, которые я вывел из собственных ошибок:

- **Приходить с выгрузкой, а не с настроением.** «Команда перегружена» обсуждается, «в очереди висят заявки старше норматива, вот они» — решается.
- **У каждой цели четыре атрибута:** «от», «до», срок и владелец. Цель, требующая ресурса, содержит запрос ресурса.
- **Промежуточные вехи вместо годовых обещаний.** «К концу первого квартала — первый ответ в течение дня, к концу второго — восемь часов».
- **Договорённость фиксируется письменно, с датой пересмотра.**

Если руководитель настаивает на цели, недостижимой при текущем ресурсе, спорить с формулировкой бесполезно. Работает другое: согласиться с направлением и разложить его на вехи с условиями — «к такой-то дате выходим на такую-то цифру при таком-то ресурсе; без ресурса веха сдвигается». Цель остаётся амбициозной, а вы — не человеком, который обещал и не сделал.

<!-- вилка: ваш разговор о целях — что было на входе, какие цели согласовали, какой ресурс запросили. -->

## Итог первых двух месяцев

Старт удался, если выгрузка обновляется по одному правилу и у каждого показателя записано определение, узкое место подтверждено данными, а не авторитетом, и цели года имеют числа «от» и «до», срок и владельца. Точка А — способ перестать спорить о том, что происходит, и начать спорить о том, что делать. Следующий шаг — [дорожная карта на двенадцать месяцев](/ru/blog/lead/support-lead-year-roadmap/).

<!-- lang:en -->

## Introduction

On my first day as a support lead I had two documents: a list of management's expectations and the confidence that I knew how to meet them. A month later it turned out that half of the expectations were measured by something other than I thought, and the other half weren't measured at all. The numbers I quoted at stand-ups weren't the state of the service but a sum of other people's impressions.

["Ownership boundaries"](/en/blog/lead/support-lead-boundaries/) frees the lead's time from other people's decisions. This article is about what to spend it on in the first weeks. The thesis is simple and uncomfortable: a goal set before measurement is a hypothesis posing as a plan.

## Goals on day one are the standard mistake

Goals usually arrive ready-made: from the manager's expectations, the job description, last year's plan. "First response within 30 minutes," "halve resolution time" — it sounds like a task statement, but it's a wish. Such goals don't survive the first month:

- **They have no starting point.** "Halve" contains no "from" number. A quarter later there's nothing to compare with.
- **They describe the wrong object.** Average resolution time includes tickets that wait months for the client's reply. The metric moves when the client deigns to answer, not when the team works.
- **The measure is picked after the fact.** First the goal, then a metric that "confirms" it. That's how reports where everything is fine appear.

The annual plan I work by calls this the lead's first standard mistake. Measuring is scary — the facts may be worse than expected — so the goal comes first: it creates a sense of control. An illusory one.

```mermaid
flowchart TD
    Q{"What does the goal stand on?"}:::neutral
    Q -->|"expectations"| A["A hypothesis posing as a plan"]:::bad
    A --> M["The metric is chosen to match the answer"]:::bad
    M --> Z["A quarter later nobody knows if it got better"]:::bad
    Q -->|"a measured point A"| B["A goal with a baseline, a deadline and an owner"]:::good
    B --> C["The bottleneck and the first step are visible"]:::good
```

## What point A changes

The baseline is the measured state of the service at the start: how many tickets arrive, of what kind, how long to first response and to resolution, where the flow stalls. Not a feeling of "we seem to cope," but a count of events from the tracker.

A goal of "first response in 30 minutes" against a fact of "first response in three days" isn't a goal — it's a different service with different staffing. Between fact and goal lies not motivation but work: first-touch triage, on-call duty, an escalation process.

The baseline gives three things more important than the number itself:

1. **Scale.** It almost always differs from how it seems: part of the flow isn't incidents but questions and change requests.
2. **The bottleneck.** There are usually five hypotheses; the facts name one — and that saves a quarter.
3. **Verifiability.** Not "speed up response," but "first response from three days to eight hours by the end of Q2." Such a goal can be checked, challenged and broken into steps.

<!-- вилка: 3–4 фактических значения точки А — MTTA, доля реопенов, доля решений по базе знаний, просроченные заявки. -->

## A baseline from the tracker in the first month

The first month is the only time you have the right not to know the numbers. So the export is done at once and in full, even if you analyze it gradually.

| Indicator | What it shows | Why it belongs in point A |
| --- | --- | --- |
| Volume and structure of the flow | Tickets per week by category: incident, question, change request | Scale and the right queue |
| Time to first response | From ticket creation to the first substantive answer | Response discipline rather than busyness |
| Time to resolution | From creation to closure — split into time in work and time waiting | The team's work separately from the client's waiting |
| Reopens and returns | Share of tickets opened again | Quality of the resolution rather than speed of closing |
| Escalation rate | Handovers to L2 and L3 | Where the route breaks and competences are missing |
| Backlog age | Tickets pending longer than the norm | Silent breaches invisible in reports |
| Load per engineer | Distribution of tickets and time | Capacity and single points of failure |

Rules without which the export becomes a set of incomparable numbers:

- **One period, one source.** Data from chat, email and memory don't go into the baseline.
- **Definitions are written down.** Is "first response" a template acknowledgement or a substantive answer? Until that's fixed, the number can be read any way you like.
- **Count by events, not current statuses**, and separate time in work from time waiting.
- **No manual corrections.** One number "adjusted so it doesn't look so bad" — and the baseline stops being an argument.

<!-- вилка: свои выгрузки — какие поля, за какой период, где хранится таблица. -->

Separately, account for what the tracker doesn't hold: manual operations, switching between systems, incident analysis in chat. That's what explains why an engineer is "busy, but tickets don't close."

## Calibration with management

The second month is the time for the conversation, and it's best prepared like a project defense. The outline is four steps:

1. **Fact.** Point A without embellishment or excuses.
2. **Bottleneck.** One or two causes backed by data.
3. **Direction.** What changes after concrete steps and what annual goals that gives.
4. **Request.** If a resource is needed — a person, a tool, a management decision — it's named directly, in the same conversation.

Rules I drew from my own mistakes:

- **Come with the export, not a mood.** "The team is overloaded" gets debated; "here are the tickets older than the norm sitting in the queue" gets decided.
- **Every goal has four attributes:** from, to, deadline and owner. A goal that needs a resource includes the resource request.
- **Milestones instead of annual promises.** "By the end of Q1 — first response within a day, by the end of Q2 — eight hours."
- **The agreement is written down, with a review date.**

If a manager insists on a goal unreachable with the current resources, arguing with the wording is useless. What works is agreeing with the direction and breaking it into milestones with conditions: "by this date we reach this number with this resource; without the resource the milestone moves." The goal stays ambitious, and you aren't the person who promised and didn't deliver.

<!-- вилка: ваш разговор о целях — что было на входе, какие цели согласовали, какой ресурс запросили. -->

## The outcome of the first two months

The start succeeded if the export is updated by one rule and every indicator has a written definition, the bottleneck is backed by data rather than authority, and the year's goals have from and to numbers, a deadline and an owner. Point A is a way to stop arguing about what is happening and start arguing about what to do. The next step is a [twelve-month roadmap](/en/blog/lead/support-lead-year-roadmap/).

<!-- lang:he -->

## מבוא

ביום העבודה הראשון שלי כמנהל תמיכה היו לי שני מסמכים: רשימת הציפיות של ההנהלה, והביטחון שאני יודע איך למלא אותן. כעבור חודש התברר שחצי מהציפיות נמדדו במשהו אחר ממה שחשבתי, והחצי השני לא נמדד בכלל. המספרים שציטטתי בישיבות היו סכום של רשמים של אחרים.

["גבולות אחריות"](/he/blog/lead/support-lead-boundaries/) משחררים את הזמן של מנהל התמיכה מהחלטות של אחרים. המאמר הזה עוסק במה לעשות איתו בשבועות הראשונים. הטענה פשוטה ולא נוחה: מטרה שנקבעה לפני המדידה היא השערה שמתיימרת להיות תוכנית.

## מטרות ביום הראשון — הטעות השגרתית

המטרות מגיעות בדרך כלל מוכנות: מציפיות הממונה, מתיאור התפקיד, מהתוכנית של השנה שעברה. "תגובה ראשונה בתוך 30 דקות", "לחצות את זמן הפתרון" — זה נשמע כמו הצבת משימה, אבל בפועל זו משאלה. מטרות כאלה לא שורדות את החודש הראשון:

- **אין להן נקודת התחלה.** "לחצות" לא מכיל "מ". רבעון אחר כך אין עם מה להשוות.
- **הן מתארות את האובייקט הלא נכון.** זמן פתרון ממוצע כולל פניות שממתינות חודשים לתשובת הלקוח. המדד זז כשהלקוח טרח להגיב, לא כשהצוות עובד.
- **המדד נבחר בדיעבד.** קודם המטרה, אחר כך המדד ש"יאשר" אותה. כך נולדים דוחות שבהם הכל בסדר.

בתוכנית השנתית שלפיה אני עובד זה נקרא הטעות השגרתית הראשונה של מנהל תמיכה. למדוד מפחיד — העובדה עשויה להיות גרועה מהציפיות — ולכן המטרה באה ראשונה: היא יוצרת תחושת שליטה. מדומה.

```mermaid
flowchart TD
    Q{"על מה נשענת המטרה?"}:::neutral
    Q -->|"על ציפיות"| A["השערה שמתיימרת להיות תוכנית"]:::bad
    A --> M["המדד נבחר כדי להתאים לתשובה"]:::bad
    M --> Z["רבעון אחר כך לא ברור אם נהיה טוב יותר"]:::bad
    Q -->|"על נקודת מוצא מדודה"| B["מטרה עם בסיס, מועד ובעלים"]:::good
    B --> C["רואים את צוואר הבקבוק ואת הצעד הראשון"]:::good
```

## מה משנה נקודת המוצא

נקודת המוצא היא המצב המדוד של השירות בכניסה: כמה פניות מגיעות, מאיזה סוג, כמה זמן עד תגובה ראשונה ועד פתרון, איפה הזרימה נתקעת. לא תחושה של "נראה שאנחנו מסתדרים", אלא ספירת אירועים מהמערכת.

מטרה של "תגובה ראשונה בתוך 30 דקות" מול עובדה של "תגובה ראשונה אחרי שלושה ימים" היא לא מטרה, אלא שירות אחר עם כוח אדם אחר. בין העובדה למטרה עומדת לא מוטיבציה אלא עבודה: טריאז' במגע הראשון, תורנויות, נוהל הסלמה.

הבסיס נותן שלושה דברים חשובים יותר מהמספר עצמו:

1. **קנה מידה.** הוא כמעט תמיד שונה ממה שנדמה: חלק מהזרימה הוא לא תקלות אלא שאלות ובקשות שינוי.
2. **צוואר הבקבוק.** יש בדרך כלל חמש השערות; העובדה מצביעה על אחת — וזה חוסך רבעון.
3. **אפשרות לבדיקה.** לא "להאיץ את התגובה" אלא "תגובה ראשונה משלושה ימים לשמונה שעות עד סוף הרבעון השני". אפשר לבדוק מטרה כזאת, לערער עליה ולפרק אותה לצעדים.

<!-- вилка: 3–4 фактических значения точки А — MTTA, доля реопенов, доля решений по базе знаний, просроченные заявки. -->

## בסיס מהמערכת בחודש הראשון

החודש הראשון הוא הזמן היחיד שבו מותר לכם לא לדעת את המספרים. לכן מוציאים את הדיווח מיד ובמלואו, גם אם מנתחים אותו בהדרגה.

| מדד | מה הוא מראה | למה הוא נחוץ בבסיס |
| --- | --- | --- |
| היקף ומבנה הזרימה | פניות בשבוע לפי קטגוריה: תקלה, שאלה, בקשת שינוי | קנה מידה ותור נכון |
| זמן לתגובה ראשונה | מרגע פתיחת הפנייה ועד תשובה מהותית | משמעת תגובה ולא עומס |
| זמן לפתרון | מרגע הפתיחה עד הסגירה — בפיצול לזמן בעבודה ולזמן המתנה | עבודת הצוות בנפרד מההמתנה ללקוח |
| פתיחות חוזרות | חלק הפניות שנפתחו שוב | איכות הפתרון ולא מהירות הסגירה |
| שיעור הסלמות | העברות ל-L2 ול-L3 | איפה נשבר המסלול ואיפה חסרות יכולות |
| גיל תור הפניות | פניות שממתינות מעבר לנוהל | הפרות שקטות שלא נראות בדוחות |
| עומס לפי מוקדן | התפלגות הפניות והזמן | כושר נשיאה ונקודות כשל יחידות |

כללים שבלעדיהם הדיווח הופך לאוסף מספרים שאי אפשר להשוות:

- **תקופה אחת, מקור אחד.** נתונים מהצ'אט, מהמייל ומהזיכרון לא נכנסים לבסיס.
- **ההגדרות כתובות.** "תגובה ראשונה" — אישור קבלה אוטומטי או תשובה מהותית? כל עוד זה לא נקבע, אפשר לפרש את המספר איך שרוצים.
- **סופרים לפי אירועים ולא לפי סטטוסים נוכחיים**, ומפרידים זמן בעבודה מזמן המתנה.
- **בלי תיקונים ידניים.** מספר אחד ש"תוקן כדי שלא ייראה כל כך רע" — והבסיס מפסיק להיות טיעון.

<!-- вилка: свои выгрузки — какие поля, за какой период, где хранится таблица. -->

בנפרד כדאי להביא בחשבון את מה שאין במערכת: פעולות ידניות, מעבר בין מערכות, ניתוח תקלות בצ'אט. זה מה שמסביר למה מוקדן "עסוק, אבל הפניות לא נסגרות".

## כיול עם ההנהלה

החודש השני הוא זמן השיחה, ועדיף להתכונן אליה כמו להגנה על פרויקט. המבנה — ארבעה שלבים:

1. **עובדה.** נקודת המוצא בלי ייפוי ובלי התנצלות.
2. **צוואר הבקבוק.** סיבה אחת או שתיים שמבוססות על נתונים.
3. **כיוון.** מה ישתנה אחרי צעדים קונקרטיים ואילו מטרות שנתיות זה נותן.
4. **בקשה.** אם צריך משאב — אדם, כלי, החלטת הנהלה — אומרים זאת ישירות ובאותה שיחה.

כללים שהסקתי מהטעויות שלי:

- **לבוא עם דיווח, לא עם מצב רוח.** "הצוות עמוס" מתווכחים עליו; "בתור תלויות פניות מעל לנוהל, הנה הן" — מחליטים על זה.
- **לכל מטרה ארבעה מאפיינים:** מוצא, יעד, מועד ובעלים. מטרה שדורשת משאב מכילה בקשת משאב.
- **אבני דרך במקום הבטחות שנתיות.** "עד סוף הרבעון הראשון — תגובה ראשונה בתוך יום, עד סוף השני — שמונה שעות".
- **ההסכמה נרשמת בכתב, עם תאריך בחינה מחדש.**

אם הממונה מתעקש על מטרה שאי אפשר להשיג עם המשאב הנוכחי, להתווכח על הניסוח חסר תועלת. מה שעובד: להסכים עם הכיוון ולפרק אותו לאבני דרך עם תנאים — "עד תאריך כזה מגיעים למספר כזה עם משאב כזה; בלי המשאב אבן הדרך זזה". המטרה נשארת שאפתנית, ואתם לא האדם שהבטיח ולא עמד בזה.

<!-- вилка: ваш разговор о целях — что было на входе, какие цели согласовали, какой ресурс запросили. -->

## מה נשאר אחרי החודשיים הראשונים

ההתחלה הצליחה אם הדיווח מתעדכן לפי כלל אחד ולכל מדד יש הגדרה כתובה, צוואר הבקבוק מבוסס על נתונים ולא על סמכות, ולמטרות השנה יש מספרי מוצא ויעד, מועד ובעלים. נקודת המוצא היא דרך להפסיק להתווכח על מה קורה ולהתחיל להתווכח על מה לעשות. הצעד הבא — [מפת דרכים לשנים עשר חודש](/he/blog/lead/support-lead-year-roadmap/).
