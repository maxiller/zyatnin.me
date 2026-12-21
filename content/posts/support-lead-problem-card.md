---
slug: support-lead-problem-card
view: leader
date: 2026-12-31
tags: [process, product]
series: support-strategy
part: 22
translations:
  ru:
    title: "Карточка проблемы для продукта, которую не закрыть без статуса"
    excerpt: "Карточка проблемы с затронутыми клиентами, трудозатратами и обходом превращает данные поддержки в изменения продукта — со статусом."
  en:
    title: "A problem card for product that won't close without a status"
    excerpt: "A problem card with affected clients, hours spent and a workaround turns support data into product change — with a status."
  he:
    title: "כרטיס בעיה למוצר שאי אפשר לסגור בלי סטטוס"
    excerpt: "כרטיס בעיה עם לקוחות שנפגעו, שעות עבודה ומעקף הופך את נתוני התמיכה לשינוי במוצר — עם סטטוס ובעלים בצד השני."
---

<!-- lang:ru -->

## Введение

Поддержка — единственное место в компании, где видно, что на самом деле ломается у клиента. Продукт смотрит на метрики и план релиза, поддержка — на людей, которые не смогли сделать свою работу. Канала между этими картинами обычно нет, и проблема, о которой каждый день пишут в заявках, годами живёт в поддержке как «особенность продукта».

Формулировка «у нас много жалоб на выгрузку» не переживает первой встречи с планированием релиза, а карточка проблемы — переживает, потому что в ней есть клиенты, часы и цена обхода. [Blameless-разбор](/ru/blog/lead/support-lead-blameless-postmortem/) закрывает отдельный инцидент; здесь речь о проблемах, решение которых лежит в продукте.

## Почему «у нас проблемы» игнорируется

Список болячек есть в каждой поддержке, и почти всегда он не работает: он не отвечает ни на один вопрос, который задаёт планирование.

- **Проблема сформулирована как эмоция.** «Клиенты жалуются» не говорит, сколько клиентов, каких и что именно происходит. Такой запрос проигрывает любой задаче, у которой есть оценка.
- **Не видна цена бездействия.** Пока поддержка не посчитала часы на обход, проблема выглядит мелочью.
- **Нет адресата и статуса.** Запрос без владельца в продукте умирает в переписке, а через квартал никто не вспомнит, что уже решили.

## Анатомия карточки

Карточка — минимальный набор сведений, при котором чужая боль становится задачей с оценкой:

| Поле | Что в нём | Зачем это продукту |
| --- | --- | --- |
| Проблема в терминах поведения | Что делает клиент и что получает вместо ожидаемого | Отделяет жалобу от сценария, который можно воспроизвести |
| Кого задело | Заявки, сегменты, критичность клиентов, частота | Даёт масштаб и основание для приоритета |
| Цена для поддержки | Часы и доля потока, повторные обращения | Показывает, сколько стоит бездействие |
| Обходной путь | Что инженеры делают вместо нормального решения и с каким риском | Показывает ручную работу, которую можно убрать |
| Условия воспроизведения | Окружение, версия, шаги, набор данных | Экономит продукту недели уточнений |
| Предложение | Варианты решения с ценой каждого | Переводит запрос из «почините» в выбор |
| Ожидаемый эффект | Что уйдёт из потока и что перестанет ломаться | Позволяет сравнивать с другими задачами |
| Владелец и статус | Имя человека в продукте, статус, дата следующего касания | Проблема перестаёт быть бесхозной |

Чаще всего неправильно заполняют три поля.

**Кого задело.** «Все клиенты страдают» не проверяется и потому не весит ничего; список заявок, сегментов и повторных обращений — проверяется. Одна раздутая цифра портит доверие ко всей карточке и к следующим пяти.

**Цена и обход.** Даже грубая оценка «количество обращений умножить на среднее время обхода» сильнее, чем никакой. Обход показывает, что проблему уже решают руками и что у этого есть цена — время, риск ошибки, зависимость от конкретного инженера. Именно она делает задачу срочной в чужой системе приоритетов.

**Предложение.** Поддержка видит сценарий чаще всех и вправе предлагать решение — но как варианты с ценой, а не требование. «Можно поправить валидацию — дёшево; можно переделать форму — дорого, зато закроет ещё две проблемы» даёт продукту выбор.

**Владелец и статус.** Имя человека в продукте превращает карточку из письма в задачу. Не «команда продукта», а инженер или владелец направления, который её взял; статус и дата следующего касания не дают карточке утонуть.

Одна карточка — одна проблема: если внутри три причины, не движется ни одна. В карточке нет оценок людей, и всё записанное проверяется по трекеру.

<!-- вилка: поля своей карточки — как называется, где лежит, что реально заполняется, а что приходится вытаскивать руками. -->

## Ежеквартальный отчёт топ-причин

Раз в квартал я собираю страницу с топ-причинами для того, кто распределяет приоритеты продукта. По каждой причине: карточка и формулировка, масштаб, цена для поддержки, тренд, статус и что просим. Тренд важнее абсолютного числа: медленно растущая проблема через два квартала станет главной.

В отчёт попадают только карточки с данными, сортировка — по цене для поддержки, а блок «что уже сделано» обязателен: без него встреча превращается в перечень претензий и теряет союзников. По каждой строке прошлого квартала нужен статус, а не повтор резолюции. «Вот двадцать проблем» разбирать никто не будет; «вот пять, две просим взять в квартал, по остальным — решение об отсрочке» заканчивается результатом.

<!-- вилка: формат своего отчёта — кому идёт, какой объём, что из него попало в план продукта. -->

## Статусы и эскалация молчания

Статус ставит продукт, а поддержка отвечает за данные и сроки напоминаний.

```mermaid
flowchart TD
    D["Черновик карточки"]:::neutral --> S["Отправлена продукту"]:::neutral
    S --> A{"Статус получен?"}:::neutral
    A -->|"принято"| W["Работа в бэклоге продукта"]:::good
    A -->|"отложено"| L["Обход остаётся, цена известна"]:::neutral
    L --> Q{"Прошло два квартала?"}:::neutral
    A -->|"отклонено"| R["Причина отказа записана"]:::neutral
    R --> N["Ответ клиентам и обход"]:::bad
    A -->|"молчание"| Q
    Q -->|"да"| E["Эскалация с ценой обхода"]:::neutral
    Q -->|"нет"| S
```

- **Молчание — не статус.** Без ответа в оговорённый срок карточка получает отметку «молчание» с датой: кварталы съедает именно молчание, а не отказы.
- **Отложено — с датой пересмотра.** Без даты «отложено» — вежливое «никогда». Отказ тоже результат: причина записана, обход становится видимым расходом.
- **Эскалация — с числами.** После двух кварталов отсрочки разговор идёт на уровень выше — с ценой обхода за период и риском. Как [просить решения, а не сочувствия](/ru/blog/lead/support-lead-ask-for-decisions/), — отдельный навык.

Карточка не должна становиться оружием в споре о том, кто виноват в задержке: тогда продукт начинает защищаться, а не читать данные, и канал закрывается.

<!-- вилка: как у вас устроены статусы — кто их ставит, сколько живёт карточка без ответа, был ли случай эскалации. -->

## Что меняется, когда карточки работают

Приоритет продукта перестаёт зависеть от громкости последнего письма: у очереди появляются основания — число клиентов и цена обхода. Поддержка перестаёт быть единственным местом, где знают о проблеме: у неё появляется владелец на той стороне, а у лида — способ показать руководству, что происходит с потоком, не пересказывая заявки по одной. Через год видно, какие проблемы решены, какие закрыты отказом, — это сильнейший аргумент в разговоре о ресурсах. А инженер первой линии перестаёт писать в пустоту: его наблюдения становятся данными с номером и статусом.

<!-- вилка: история одной карточки — от записи до решения продукта: что было в данных, какой аргумент сработал, что изменилось после. -->

Чтобы числа, на которых стоят карточки, кто-то действительно использовал для решений, нужен [паспорт метрики](/ru/blog/lead/support-lead-metric-passport/).

<!-- lang:en -->

## Introduction

Support is the only place in a company where you can see what actually breaks for the client. Product looks at metrics and the release plan; support looks at people who could not get their work done. There is usually no channel between these pictures, and a problem that tickets mention every day lives in support for years as "a quirk of the product".

"We get a lot of complaints about the export" does not survive the first meeting with release planning; a problem card does, because it has clients, hours and the cost of the workaround. A [blameless postmortem](/en/blog/lead/support-lead-blameless-postmortem/) closes a single incident; this is about problems whose fix lies in the product.

## Why "we have problems" gets ignored

Every support team has a list of sore points, and it almost never works: it answers none of the questions planning asks.

- **The problem is stated as an emotion.** "Clients are complaining" does not say how many, which ones or what exactly happens. Such a request loses to any task that has an estimate.
- **The cost of inaction is invisible.** Until support has counted the hours spent on the workaround, the problem looks minor.
- **No addressee and no status.** A request without an owner in product dies in correspondence, and a quarter later nobody remembers what was decided.

## Anatomy of the card

A card is the minimum set of facts at which someone else's pain becomes a task with an estimate:

| Field | What goes in it | Why product needs it |
| --- | --- | --- |
| Problem in terms of behaviour | What the client does and what they get instead of the expected | Separates a complaint from a scenario that can be reproduced |
| Who is affected | Tickets, segments, client criticality, frequency | Gives scale and grounds for priority |
| Cost to support | Hours and share of the flow, repeat contacts | Shows what inaction costs |
| Workaround | What engineers do instead of a proper fix, and at what risk | Shows manual work that can be removed |
| Reproduction conditions | Environment, version, steps, data set | Saves product weeks of clarification |
| Proposal | Solution options with the cost of each | Turns "fix it" into a choice |
| Expected effect | What leaves the flow and what stops breaking | Allows comparison with other tasks |
| Owner and status | A named person in product, status, date of next touch | The problem stops being nobody's |

Three fields are filled in wrong most often.

**Who is affected.** "All clients are suffering" cannot be checked and so weighs nothing; a list of tickets, segments and repeat contacts can. One inflated number spoils trust in the whole card and in the next five.

**Cost and workaround.** Even a rough estimate — "number of contacts times average workaround time" — beats none. The workaround shows that the problem is already being solved by hand and that this has a price: time, risk of error, dependence on a particular engineer. That price is what makes the task urgent in someone else's priority system.

**Proposal.** Support sees the scenario more often than anyone and has every right to propose a fix — but as options with costs, not a demand. "We can patch the validation — cheap; we can redo the form — expensive, but it closes two more problems" gives product a choice.

**Owner and status.** A named person in product turns the card from a letter into a task. Not "the product team" but the engineer or area owner who took it; the status and the date of the next touch keep the card from sinking.

One card, one problem: if there are three causes inside, none of them moves. No judgements of people, and everything written can be checked against the tracker.

<!-- вилка: поля своей карточки — как называется, где лежит, что реально заполняется, а что приходится вытаскивать руками. -->

## The quarterly report of top causes

Once a quarter I put together a page of top causes for whoever sets product priorities. For each cause: the card and its wording, scale, cost to support, trend, status and what we ask for. The trend matters more than the absolute number: a slowly growing problem becomes the main one in two quarters.

Only cards with data make it into the report, it is sorted by cost to support, and a "what has already been done" block is mandatory: without it the meeting becomes a list of grievances and loses allies. Every line from the previous quarter needs a status, not a repeated resolution. Nobody will go through "here are twenty problems"; "here are five, we ask you to take two this quarter and to decide on deferral for the rest" ends with a result.

<!-- вилка: формат своего отчёта — кому идёт, какой объём, что из него попало в план продукта. -->

## Statuses and escalating silence

Product sets the status; support is responsible for the data and the reminder dates.

```mermaid
flowchart TD
    D["Card draft"]:::neutral --> S["Sent to product"]:::neutral
    S --> A{"Status received?"}:::neutral
    A -->|"accepted"| W["Work in the product backlog"]:::good
    A -->|"deferred"| L["Workaround stays, cost is known"]:::neutral
    L --> Q{"Two quarters passed?"}:::neutral
    A -->|"rejected"| R["Reason for rejection recorded"]:::neutral
    R --> N["Answer to clients and workaround"]:::bad
    A -->|"silence"| Q
    Q -->|"yes"| E["Escalation with the cost of the workaround"]:::neutral
    Q -->|"no"| S
```

- **Silence is not a status.** With no answer by the agreed date, the card is marked "silence" with a date: it is silence that eats quarters, not rejections.
- **Deferred — with a review date.** Without a date, "deferred" is a polite "never". A rejection is a result too: the reason is recorded and the workaround becomes a visible expense.
- **Escalation — with numbers.** After two quarters of deferral the conversation goes a level up, with the cost of the workaround over the period and the risk. How to [ask for decisions rather than sympathy](/en/blog/lead/support-lead-ask-for-decisions/) is a separate skill.

A card must not become a weapon in an argument about who is to blame for a delay: then product starts defending itself instead of reading the data, and the channel closes.

<!-- вилка: как у вас устроены статусы — кто их ставит, сколько живёт карточка без ответа, был ли случай эскалации. -->

## What changes when cards work

Product priority stops depending on how loud the last email was: the queue gets grounds — the number of clients and the cost of the workaround. Support stops being the only place that knows about the problem: it gets an owner on the other side, and the lead gets a way to show management what is happening with the flow without retelling tickets one by one. A year later you can see which problems were fixed and which were closed with a refusal, and that is the strongest argument in a conversation about resources. And a first-line engineer stops writing into the void: their observations become data with a number and a status.

<!-- вилка: история одной карточки — от записи до решения продукта: что было в данных, какой аргумент сработал, что изменилось после. -->

To make sure the numbers behind the cards are actually used for decisions, you need a [metric passport](/en/blog/lead/support-lead-metric-passport/).

<!-- lang:he -->

## מבוא

התמיכה היא המקום היחיד בחברה שבו רואים מה באמת נשבר אצל הלקוח. המוצר מסתכל על מדדים ועל תוכנית השחרור, התמיכה — על אנשים שלא הצליחו לעשות את העבודה שלהם. בין שתי התמונות האלה בדרך כלל אין ערוץ, ובעיה שכותבים עליה בפניות כל יום חיה בתמיכה שנים כ"מאפיין של המוצר".

"יש לנו הרבה תלונות על הייצוא" לא שורד את הפגישה הראשונה עם תכנון השחרור; כרטיס בעיה שורד, כי יש בו לקוחות, שעות ומחיר המעקף. [ניתוח blameless](/he/blog/lead/support-lead-blameless-postmortem/) סוגר תקלה בודדת; כאן מדובר בבעיות שהפתרון שלהן נמצא במוצר.

## למה מתעלמים מ"יש לנו בעיות"

בכל תמיכה יש רשימת כאבים, וכמעט תמיד היא לא עובדת: היא לא עונה על אף שאלה שהתכנון שואל.

- **הבעיה מנוסחת כרגש.** "לקוחות מתלוננים" לא אומר כמה לקוחות, אילו ומה בדיוק קורה. בקשה כזאת מפסידה לכל משימה שיש לה הערכה.
- **לא רואים את מחיר אי־המעש.** כל עוד התמיכה לא ספרה את השעות שהולכות על המעקף, הבעיה נראית זוטה.
- **אין נמען ואין סטטוס.** בקשה בלי בעלים במוצר מתה בהתכתבות, וכעבור רבעון איש לא זוכר מה הוחלט.

## אנטומיה של הכרטיס

הכרטיס הוא סט המידע המינימלי שבו כאב של מישהו אחר הופך למשימה עם הערכה:

| שדה | מה בו | למה זה נחוץ למוצר |
| --- | --- | --- |
| הבעיה במונחי התנהגות | מה הלקוח עושה ומה הוא מקבל במקום המצופה | מפריד בין תלונה לבין תרחיש שאפשר לשחזר |
| מי נפגע | פניות, סגמנטים, קריטיות של לקוחות, תדירות | נותן קנה מידה ובסיס לעדיפות |
| מחיר לתמיכה | שעות וחלק הזרימה, פניות חוזרות | מראה כמה עולה אי־מעש |
| מעקף | מה המוקדנים עושים במקום פתרון רגיל ובאיזה סיכון | מראה עבודה ידנית שאפשר להסיר |
| תנאי שחזור | סביבה, גרסה, צעדים, סט נתונים | חוסך למוצר שבועות של הבהרות |
| הצעה | אפשרויות פתרון עם מחיר לכל אחת | מתרגם את הבקשה מ"תתקנו" לבחירה |
| האפקט הצפוי | מה ייצא מהזרימה ומה יפסיק להישבר | מאפשר להשוות למשימות אחרות |
| בעלים וסטטוס | שם האדם במוצר, סטטוס, תאריך המגע הבא | הבעיה מפסיקה להיות בלי בעלים |

שלושה שדות ממלאים לא נכון לעתים קרובות במיוחד.

**מי נפגע.** "כל הלקוחות סובלים" אי אפשר לבדוק, ולכן זה לא שוקל כלום; רשימת פניות, סגמנטים ופניות חוזרות — אפשר. מספר מנופח אחד הורס את האמון בכל הכרטיס, וגם בחמשת הבאים.

**מחיר ומעקף.** אפילו הערכה גסה — "מספר הפניות כפול הזמן הממוצע של המעקף" — עדיפה על כלום. המעקף מראה שכבר פותרים את הבעיה ידנית ושיש לזה מחיר: זמן, סיכון לטעות, תלות במוקדן מסוים. המחיר הזה הוא מה שהופך את המשימה לדחופה במערכת העדיפויות של מישהו אחר.

**הצעה.** התמיכה רואה את התרחיש יותר מכולם ורשאית להציע פתרון — אבל כאפשרויות עם מחיר, לא כדרישה. "אפשר לתקן את הוולידציה — זול; אפשר לבנות מחדש את הטופס — יקר, אבל זה יסגור עוד שתי בעיות" נותן למוצר בחירה.

**בעלים וסטטוס.** שם של אדם במוצר הופך את הכרטיס ממכתב למשימה. לא "צוות המוצר", אלא המהנדס או בעל התחום שלקח אותו; הסטטוס ותאריך המגע הבא לא נותנים לכרטיס לטבוע.

כרטיס אחד — בעיה אחת: אם יש בו שלוש סיבות, אף אחת לא זזה. אין בו הערכות של אנשים, וכל מה שנכתב ניתן לבדיקה מול הטראקר.

<!-- вилка: поля своей карточки — как называется, где лежит, что реально заполняется, а что приходится вытаскивать руками. -->

## דוח רבעוני של הסיבות המובילות

פעם ברבעון אני מכין עמוד של הסיבות המובילות למי שקובע את סדרי העדיפויות של המוצר. לכל סיבה: הכרטיס והניסוח, קנה המידה, המחיר לתמיכה, המגמה, הסטטוס ומה אנחנו מבקשים. המגמה חשובה מהמספר המוחלט: בעיה שגדלה לאט תהפוך בתוך שני רבעונים לעיקרית.

לדוח נכנסים רק כרטיסים עם נתונים, המיון הוא לפי המחיר לתמיכה, ובלוק "מה כבר נעשה" הוא חובה: בלעדיו הפגישה הופכת לרשימת טענות ומאבדת בעלי ברית. לכל שורה מהרבעון הקודם צריך סטטוס, לא חזרה על אותה החלטה. על "הנה עשרים בעיות" אף אחד לא יעבור; "הנה חמש, שתיים אנחנו מבקשים לקחת ברבעון הזה, ועל השאר — החלטה על דחייה" נגמר בתוצאה.

<!-- вилка: формат своего отчёта — кому идёт, какой объём, что из него попало в план продукта. -->

## סטטוסים והסלמה של שתיקה

את הסטטוס קובע המוצר, והתמיכה אחראית לנתונים ולמועדי התזכורות.

```mermaid
flowchart TD
    D["טיוטת הכרטיס"]:::neutral --> S["נשלח למוצר"]:::neutral
    S --> A{"התקבל סטטוס?"}:::neutral
    A -->|"אושר"| W["עבודה בתור העבודה של המוצר"]:::good
    A -->|"נדחה למועד אחר"| L["המעקף נשאר, המחיר ידוע"]:::neutral
    L --> Q{"עברו שני רבעונים?"}:::neutral
    A -->|"סורב"| R["סיבת הסירוב נרשמת"]:::neutral
    R --> N["מענה ללקוחות ומעקף"]:::bad
    A -->|"שתיקה"| Q
    Q -->|"כן"| E["הסלמה עם מחיר המעקף"]:::neutral
    Q -->|"לא"| S
```

- **שתיקה היא לא סטטוס.** אם אין תשובה במועד שסוכם, הכרטיס מסומן "שתיקה" עם תאריך: את הרבעונים אוכלת דווקא השתיקה, לא הסירובים.
- **נדחה — עם תאריך לבחינה מחדש.** בלי תאריך, "נדחה" הוא "אף פעם" מנומס. גם סירוב הוא תוצאה: הסיבה נרשמת, והמעקף הופך להוצאה גלויה.
- **הסלמה — עם מספרים.** אחרי שני רבעונים של דחייה השיחה עולה רמה — עם מחיר המעקף לתקופה והסיכון. איך [לבקש החלטות ולא אמפתיה](/he/blog/lead/support-lead-ask-for-decisions/) — זה כישור נפרד.

אסור שהכרטיס יהפוך לנשק בוויכוח על מי אשם בעיכוב: אז המוצר מתחיל להתגונן במקום לקרוא נתונים, והערוץ נסגר.

<!-- вилка: как у вас устроены статусы — кто их ставит, сколько живёт карточка без ответа, был ли случай эскалации. -->

## מה משתנה כשהכרטיסים עובדים

העדיפות של המוצר מפסיקה להיות תלויה בכמה רועש היה המייל האחרון: לתור יש בסיס — מספר הלקוחות ומחיר המעקף. התמיכה מפסיקה להיות המקום היחיד שיודע על הבעיה: יש לה בעלים בצד השני, ולמנהל התמיכה יש דרך להראות להנהלה מה קורה בזרימה בלי לספר על הפניות אחת־אחת. אחרי שנה רואים אילו בעיות נפתרו ואילו נסגרו בסירוב, וזה הטיעון החזק ביותר בשיחה על משאבים. והמוקדן בקו הראשון מפסיק לכתוב לחלל: התצפיות שלו הופכות לנתונים עם מספר וסטטוס.

<!-- вилка: история одной карточки — от записи до решения продукта: что было в данных, какой аргумент сработал, что изменилось после. -->

כדי שמישהו באמת ישתמש להחלטות במספרים שעליהם עומדים הכרטיסים, צריך [דרכון מדד](/he/blog/lead/support-lead-metric-passport/).
