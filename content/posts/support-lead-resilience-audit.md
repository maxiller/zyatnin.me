---
slug: support-lead-resilience-audit
view: leader
date: 2027-01-06
tags: [process, team-leadership]
series: support-strategy
part: 24
translations:
  ru:
    title: "Аудит живучести: что сломается, когда вас не будет"
    excerpt: "Аудит живучести проверяет сервис на прочность: сценарии отказа, норматив подхвата за 15 минут, процедуры восстановления и график проверок."
  en:
    title: "Resilience audit: what breaks when you are not there"
    excerpt: "A resilience audit stress-tests the service: failure scenarios, the 15-minute ticket pickup norm, recovery procedures, and a schedule for the checks."
  he:
    title: "ביקורת עמידות: מה יישבר כשלא תהיו שם"
    excerpt: "ביקורת עמידות בודקת את השירות על חוזקו: תרחישי כשל, תקן איסוף של 15 דקות, נהלי שחזור ולוח זמנים לבדיקות."
---

<!-- lang:ru -->

## Введение

У лида поддержки есть один честный тест на то, чем он на самом деле управляет: уйти и посмотреть, что останется. Не «справятся ли ребята» — они почти всегда справляются, — а с какой скоростью сервис начнёт терять заявки, обещания и контекст.

Эту проверку я называю аудитом живучести: поиск точек отказа до того, как отказ случится — в отпуске, на больничном, в день увольнения или в день, когда лёг трекер. Живучесть — свойство системы, а не характера людей: пока знание, маршрут и решение живут в одном человеке, сервис работает на его присутствии, а не на регламенте. Если [паспорт метрики](/ru/blog/lead/support-lead-metric-passport/) проверяет, что у цифры есть действие, то аудит — что действие выполнится без вас.

## Три сценария провала

Почти все сценарии сводятся к трём: недоступен ключевой человек, отказал инструмент, потеряна база знаний. Каждый проверяет не героизм команды, а наличие заранее написанного ответа и владельца:

```mermaid
flowchart TD
    P["Ключевой человек недоступен"]:::neutral --> Q1{"Норматив подхвата есть?"}:::neutral
    Q1 -->|"нет"| B1["Очередь встаёт, сроки тихо ломаются"]:::bad
    Q1 -->|"да"| G1["Тикеты подхвачены, контекст сохранён"]:::good
    T["Трекер недоступен"]:::neutral --> Q2{"Доступы и ручной режим описаны?"}:::neutral
    Q2 -->|"нет"| B2["Заявки живут в чатах и теряются"]:::bad
    Q2 -->|"да"| G2["Ручной режим на дни, а не на недели"]:::good
    K["База знаний недоступна"]:::neutral --> Q3{"Резерв и владелец есть?"}:::neutral
    Q3 -->|"нет"| B3["Знания остались только в головах"]:::bad
    Q3 -->|"да"| G3["Работа идёт по резервной копии"]:::good
```

## Норматив «подхват за 15 минут»

Норматив, на котором держится живучесть: любая новая заявка подхвачена в течение пятнадцати минут в рабочее время. «Подхвачена» — значит, у неё есть владелец, категория и критичность, а клиент получил первый содержательный ответ или хотя бы честный срок. Это не решение: требовать решения за пятнадцать минут бессмысленно, требовать, чтобы заявка не висела безымянной, — обязательно.

Чтобы норматив выполнялся без конкретного человека, нужны:

- **Триаж при первом касании и дежурство по календарю.** У очереди есть дежурный на каждый день, категория и маршрут ставятся при приёме.
- **Матрица маршрутов.** Для типовых поводов записано, куда уходит заявка: L2, продукт, эксплуатация, подрядчик. Если маршрут в голове лида, подхват невозможен по определению.
- **Доступ по роли, а не по просьбе.** Человек, который «знает, у кого попросить доступ», — и есть одноточечный риск.

Круглосуточный подхват — другая модель смен и другой штат; обещать его без ресурса значит заложить тихое нарушение в собственный регламент.

<!-- вилка: ваш норматив подхвата — значение, часы работы, что считается подхватом и как фиксируется. -->

## Проверка нормативов расчётом

Норматив проверяется расчётом из статьи [«Мощность вместо героизма»](/ru/blog/lead/support-lead-capacity-planning/): поток за период, умноженный на среднее время обработки, делённый на доступные часы команды. Аудит добавляет один вопрос: сходится ли расчёт, если вычесть одного человека?

1. **Минус ключевой инженер.** Если норматив не выполняется даже на бумаге, героизм не выполнит его и в жизни.
2. **Минус лид.** Если поток сходится только при вашем участии, маршрутизация и споры о критичности не переданы — вы отказались от этих ролей только в документе.
3. **Минус инструмент.** Отказ трекера стоит не часов, а дней, и этот период должен быть оценён заранее.

Вторая проверка — по событиям: дни, когда ключевой человек отсутствовал, и заявки этих дней. Если сроки росли, а после его возвращения заявки переоткрывались, проблема в передаче контекста, а не в людях.

<!-- вилка: свой расчёт — сколько заявок в неделю, среднее время, доступные часы, что показал вычет одного человека. -->

## Процедуры восстановления

Каждый найденный риск получает процедуру на страницу, с владельцем и датой проверки:

- **Передача дел** — заявки в работе, обещания клиентам, кого предупредить. Заполняется до отпуска, а не в первый день больничного.
- **Реестр доступов и аварийный вход** — с условиями применения и записью о нём.
- **Резерв базы знаний** — владелец, периодичность, где копия. Проверка резерва — восстановление одной статьи, а не галочка.
- **Ручной режим при отказе трекера** — куда пишут клиенты, кто разбирает входящее, как заявки потом переносятся в трекер.

<!-- вилка: ваши процедуры — что уже написано, что проверялось на практике и чем закончилось. -->

## График аудита

Аудит — ритм, а не разовое мероприятие: раз в квартал по одному сценарию. Один квартал — недоступность человека, следующий — отказ инструмента, третий — потеря знаний, четвёртый — сценарий, который выбрала команда.

```mermaid
flowchart TD
    S["Назначена дата и сценарий"]:::neutral --> R["Сценарий разыгран по шагам"]:::neutral
    R --> T{"Процедура сработала?"}:::neutral
    T -->|"нет"| F["Правим процедуры, доступы, резерв"]:::bad
    F --> R
    T -->|"да"| P["Фиксируем владельца и дату проверки"]:::good
    P --> N["Следующий сценарий в следующем квартале"]:::neutral
```

Главная ловушка — театр: разыграть сценарий, убедиться, что «в целом все справились», и ничего не изменить. У каждого аудита должен быть видимый результат: обновлённая процедура, новый доступ, выгруженный резерв или снятый риск. Руководителя стоит позвать не для отчёта, а чтобы он увидел точки отказа своими глазами.

<!-- вилка: результаты вашего аудита — какие точки риска нашли, что закрыли, что осталось открытым. -->

Живучесть доказывает один факт: сервис работает, когда вас нет, и никто не выясняет по ходу дела, где лежит нужный доступ. С этого факта стоит начинать [годовой отчёт](/ru/blog/lead/support-lead-nine-mistakes/).

<!-- lang:en -->

## Introduction

A support lead has one honest test of what they actually manage: leave and see what remains. Not "will the team cope" — they almost always do — but how fast the service starts losing tickets, promises and context.

I call this check a resilience audit: finding failure points before they fail — on vacation, on sick leave, on the day someone resigns, or on the day the tracker goes down. Resilience is a property of the system, not of people's character: while knowledge, routing and decisions live in one person, the service runs on their presence, not on the process. If the [metric passport](/en/blog/lead/support-lead-metric-passport/) checks that a number has an action, the audit checks that the action happens without you.

## Three failure scenarios

Almost all scenarios come down to three: a key person is unavailable, a tool fails, the knowledge base is lost. Each tests not the team's heroism but whether a pre-written answer and an owner exist:

```mermaid
flowchart TD
    P["Key person unavailable"]:::neutral --> Q1{"Pickup norm exists?"}:::neutral
    Q1 -->|"no"| B1["The queue stalls, deadlines quietly break"]:::bad
    Q1 -->|"yes"| G1["Tickets picked up, context preserved"]:::good
    T["Tracker unavailable"]:::neutral --> Q2{"Access and manual mode documented?"}:::neutral
    Q2 -->|"no"| B2["Tickets live in chats and get lost"]:::bad
    Q2 -->|"yes"| G2["Manual mode for days, not weeks"]:::good
    K["Knowledge base unavailable"]:::neutral --> Q3{"Backup and owner exist?"}:::neutral
    Q3 -->|"no"| B3["Knowledge left only in heads"]:::bad
    Q3 -->|"yes"| G3["Work continues from the backup"]:::good
```

## The "pickup in 15 minutes" norm

The norm resilience rests on: every new ticket is picked up within fifteen minutes during working hours. "Picked up" means it has an owner, a category and a severity, and the client has a first substantive reply or at least an honest timeframe. It is not a resolution: demanding a fix in fifteen minutes is pointless; demanding that a ticket doesn't hang ownerless is mandatory.

For the norm to hold without a specific person, you need:

- **Triage at first touch and an on-call rota by calendar.** The queue has an on-call person every day; category and route are set on intake.
- **A routing matrix.** For typical cases it is written down where the ticket goes: L2, product, operations, a contractor. If routing lives in the lead's head, pickup is impossible by definition.
- **Access by role, not by request.** The person who "knows whom to ask for access" is exactly the single point of failure.

Round-the-clock pickup is a different shift model and different headcount; promising it without resources builds a quiet violation into your own process.

<!-- вилка: ваш норматив подхвата — значение, часы работы, что считается подхватом и как фиксируется. -->

## Checking norms with a calculation

The norm is checked with the calculation from ["Capacity instead of heroism"](/en/blog/lead/support-lead-capacity-planning/): flow volume over a period, times average handling time, divided by the team's available hours. The audit adds one question: does it still balance if you subtract one person?

1. **Minus a key engineer.** If the norm fails even on paper, no heroism will meet it in real life.
2. **Minus the lead.** If the flow balances only with you in it, routing and severity disputes have not been handed over — you gave up those roles only on paper.
3. **Minus a tool.** A tracker outage costs days, not hours, and that period must be estimated in advance.

The second check is by events: the days when the key person was away, and the tickets from those days. If times grew and tickets were reopened after they returned, the problem is in context handover, not in people.

<!-- вилка: свой расчёт — сколько заявок в неделю, среднее время, доступные часы, что показал вычет одного человека. -->

## Recovery procedures

Every risk found gets a one-page procedure with an owner and a check date:

- **Handover** — tickets in progress, promises to clients, who to warn. Filled in before the vacation, not on the first day of sick leave.
- **Access register and emergency entry** — with conditions of use and a record of each use.
- **Knowledge base backup** — owner, frequency, where the copy lives. Checking the backup means restoring one article, not ticking a box.
- **Manual mode during a tracker outage** — where clients write, who sorts incoming mail, how tickets are moved back into the tracker.

<!-- вилка: ваши процедуры — что уже написано, что проверялось на практике и чем закончилось. -->

## The audit schedule

The audit is a rhythm, not a one-off: one scenario per quarter. One quarter a person is unavailable, the next a tool fails, the third knowledge is lost, the fourth is a scenario the team picks.

```mermaid
flowchart TD
    S["Date and scenario set"]:::neutral --> R["Scenario played out step by step"]:::neutral
    R --> T{"Did the procedure work?"}:::neutral
    T -->|"no"| F["Fix procedures, access, backup"]:::bad
    F --> R
    T -->|"yes"| P["Record owner and check date"]:::good
    P --> N["Next scenario next quarter"]:::neutral
```

The main trap is theatre: play out the scenario, conclude that "on the whole everyone coped", and change nothing. Every audit needs a visible result: an updated procedure, new access, an exported backup or a risk taken off the list. Invite your manager not for a report but so they see the failure points with their own eyes.

<!-- вилка: результаты вашего аудита — какие точки риска нашли, что закрыли, что осталось открытым. -->

One fact proves resilience: the service works when you are not there, and nobody has to figure out on the fly where the needed access lives. That fact is where the [annual report](/en/blog/lead/support-lead-nine-mistakes/) should start.

<!-- lang:he -->

## מבוא

למנהל תמיכה יש מבחן כן אחד למה שהוא באמת מנהל: ללכת ולראות מה נשאר. לא "האם הצוות יסתדר" — כמעט תמיד הוא מסתדר — אלא באיזו מהירות השירות יתחיל לאבד פניות, הבטחות והקשר.

לבדיקה הזאת אני קורא ביקורת עמידות: איתור נקודות כשל לפני שהן נכשלות — בחופשה, ביום מחלה, ביום עזיבה או ביום שמערכת הפניות נפלה. עמידות היא תכונה של המערכת, לא של אופי האנשים: כל עוד הידע, הניתוב וההחלטה חיים באדם אחד, השירות עובד על הנוכחות שלו ולא על הנוהל. אם [דרכון המדד](/he/blog/lead/support-lead-metric-passport/) בודק שלמספר יש פעולה, הביקורת בודקת שהפעולה תתבצע גם בלעדיכם.

## שלושה תרחישי כשל

כמעט כל התרחישים מסתכמים בשלושה: אדם מרכזי לא זמין, כלי נכשל, בסיס הידע אבד. כל אחד מהם בודק לא את הגבורה של הצוות, אלא אם יש תשובה כתובה מראש ובעלים:

```mermaid
flowchart TD
    P["אדם מרכזי לא זמין"]:::neutral --> Q1{"יש תקן איסוף?"}:::neutral
    Q1 -->|"לא"| B1["התור נתקע והזמנים נשברים בשקט"]:::bad
    Q1 -->|"כן"| G1["הפניות נאספות, ההקשר נשמר"]:::good
    T["המערכת לניהול פניות לא זמינה"]:::neutral --> Q2{"גישות ומצב ידני מתוקנים?"}:::neutral
    Q2 -->|"לא"| B2["פניות חיות בצ'אטים והולכות לאיבוד"]:::bad
    Q2 -->|"כן"| G2["מצב ידני לימים, לא לשבועות"]:::good
    K["בסיס הידע לא זמין"]:::neutral --> Q3{"יש גיבוי ובעלים?"}:::neutral
    Q3 -->|"לא"| B3["הידע נשאר רק בראשים"]:::bad
    Q3 -->|"כן"| G3["העבודה נמשכת מהגיבוי"]:::good
```

## התקן "איסוף תוך 15 דקות"

התקן שעליו נשענת העמידות: כל פנייה חדשה נאספת תוך חמש־עשרה דקות בשעות העבודה. "נאספת" פירושו שיש לה בעלים, קטגוריה וחומרה, והלקוח קיבל תשובה מהותית ראשונה או לפחות לוח זמנים כן. זה לא פתרון: לדרוש פתרון תוך רבע שעה זה חסר טעם, לדרוש שהפנייה לא תישאר בלי שם — חובה.

כדי שהתקן יתקיים בלי אדם מסוים, צריך:

- **מיון במגע הראשון ותורנות לפי לוח שנה.** לתור יש תורן לכל יום, והקטגוריה והניתוב נקבעים בקליטה.
- **מטריצת ניתוב.** למקרים טיפוסיים כתוב לאן הפנייה הולכת: L2, מוצר, תפעול, ספק חיצוני. אם הניתוב נמצא בראש של המנהל, איסוף בלעדיו בלתי אפשרי מעצם ההגדרה.
- **גישה לפי תפקיד, לא לפי בקשה.** מי ש"יודע את מי לבקש גישה" הוא בדיוק נקודת הכשל היחידה.

איסוף מסביב לשעון הוא מודל משמרות אחר וכוח אדם אחר; להבטיח אותו בלי משאבים פירושו להכניס הפרה שקטה לנוהל של עצמכם.

<!-- вилка: ваш норматив подхвата — значение, часы работы, что считается подхватом и как фиксируется. -->

## בדיקת התקנים בחישוב

התקן נבדק בחישוב מהמאמר ["כושר נשיאה במקום גבורה"](/he/blog/lead/support-lead-capacity-planning/): היקף הזרימה בתקופה, כפול זמן הטיפול הממוצע, חלקי השעות הזמינות של הצוות. הביקורת מוסיפה שאלה אחת: האם החישוב עדיין מסתדר אם מחסירים אדם אחד?

1. **פחות מוקדן מרכזי.** אם התקן לא מתקיים אפילו על הנייר, שום גבורה לא תקיים אותו במציאות.
2. **פחות המנהל.** אם הזרימה מסתדרת רק כשאתם בפנים, הניתוב והוויכוחים על חומרה לא הועברו — ויתרתם על התפקידים האלה רק במסמך.
3. **פחות כלי.** נפילה של מערכת הפניות עולה ימים, לא שעות, ואת התקופה הזאת צריך להעריך מראש.

הבדיקה השנייה היא לפי אירועים: הימים שבהם האדם המרכזי נעדר, והפניות מאותם ימים. אם הזמנים גדלו ואחרי שחזר פניות נפתחו מחדש, הבעיה בהעברת ההקשר, לא באנשים.

<!-- вилка: свой расчёт — сколько заявок в неделю, среднее время, доступные часы, что показал вычет одного человека. -->

## נוהלי התאוששות

כל סיכון שנמצא מקבל נוהל של עמוד אחד, עם בעלים ותאריך בדיקה:

- **העברת עניינים** — פניות בטיפול, הבטחות ללקוחות, את מי להזהיר. ממלאים לפני החופשה, לא ביום המחלה הראשון.
- **מרשם גישות וכניסת חירום** — עם תנאי שימוש ורישום של כל שימוש.
- **גיבוי בסיס הידע** — בעלים, תדירות, איפה נמצא העותק. בדיקת הגיבוי היא שחזור של מאמר אחד, לא וי בנוהל.
- **מצב ידני כשמערכת הפניות נופלת** — לאן לקוחות כותבים, מי ממיין את הנכנס, ואיך הפניות חוזרות אחר כך למערכת.

<!-- вилка: ваши процедуры — что уже написано, что проверялось на практике и чем закончилось. -->

## לוח הזמנים של הביקורת

הביקורת היא קצב, לא אירוע חד־פעמי: תרחיש אחד ברבעון. רבעון אחד — אדם לא זמין, הבא — כלי נכשל, השלישי — ידע אבד, הרביעי — תרחיש שהצוות בחר.

```mermaid
flowchart TD
    S["נקבעו תאריך ותרחיש"]:::neutral --> R["התרחיש מוצג שלב אחר שלב"]:::neutral
    R --> T{"הנוהל עמד?"}:::neutral
    T -->|"לא"| F["מתקנים נהלים, גישות, גיבוי"]:::bad
    F --> R
    T -->|"כן"| P["רושמים בעלים ותאריך בדיקה"]:::good
    P --> N["התרחיש הבא ברבעון הבא"]:::neutral
```

המלכודת העיקרית היא תיאטרון: להריץ את התרחיש, לקבוע ש"בסך הכול כולם הסתדרו" ולא לשנות כלום. לכל ביקורת צריכה להיות תוצאה נראית: נוהל מעודכן, גישה חדשה, גיבוי מיוצא או סיכון שירד מהרשימה. את המנהל שלכם כדאי להזמין לא בשביל דוח, אלא כדי שיראה את נקודות הכשל במו עיניו.

<!-- вилка: результаты вашего аудита — какие точки риска нашли, что закрыли, что осталось открытым. -->

עמידות מוכיחה עובדה אחת: השירות עובד כשאתם לא שם, ואף אחד לא מברר תוך כדי איפה נמצאת הגישה הדרושה. מהעובדה הזאת כדאי להתחיל את [הדוח השנתי](/he/blog/lead/support-lead-nine-mistakes/).
