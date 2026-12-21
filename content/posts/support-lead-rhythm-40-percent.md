---
slug: support-lead-rhythm-40-percent
view: leader
date: 2026-12-07
tags: [team-leadership, process]
series: support-strategy
part: 13
translations:
  ru:
    title: "Ритм руководителя: правило 40 %"
    excerpt: "Обязательные ритуалы лида — обзор очереди, разбор недели, 1:1, QA-выборка и статусы — не должны съедать больше 40 % времени."
  en:
    title: "The lead's rhythm: the 40% rule"
    excerpt: "The mandatory rituals — queue review, weekly review, one-on-ones, QA sampling, status updates — must not cost the lead more than 40% of the working week."
  he:
    title: "הקצב של מנהל התמיכה: חוק 40%"
    excerpt: "הטקסים המחייבים — סקירת התור, סיכום השבוע, שיחות 1:1, דגימת QA וסטטוס להנהלה — לא אמורים לעלות למנהל יותר מ-40% מזמן העבודה."
---

<!-- lang:ru -->

## Введение

Я долго считал, что главная проблема лида поддержки — нехватка времени и лечится она дисциплиной. Через несколько лет выяснилось обратное: времени хватает, уходит оно не туда.

День лида заполнен работой, которая не ждёт: чистка очереди, ответы на «а как тут поступить», согласования, зависшие заявки. Ритуалы, ради которых роль существует, тоже стоят в календаре, но поток календарь не признаёт: первым съедается то, что не горит сегодня, — то есть ровно ритуалы.

Поэтому в годовом плане у меня записано ограничение: обязательные ритуалы занимают не больше 40 % рабочего времени. Не «желательно» — бюджет. Всё, что выше, вычитается из изменений, развития людей и договорённостей с руководством, а на то, что не горит сейчас, нужно не меньше двух дней в неделю.

## Где уходит неделя лида

Считать надо не по памяти: в пятницу она подсунет неделю пожаров и вычеркнет четыре часа встреч, на которых вы молчали. Я в конце дня записывал три-четыре слова — на что ушёл день, а в конце недели раскладывал по категориям: пожары, вопросы команды, согласования, чужие встречи, отчёты и то, ради чего роль существует.

Из такого расклада видны две вещи. Половина строк — не работа лида, а работа, которую некому было взять. И ритуалов в нём нет отдельной строкой: обзор очереди превращается в разбор конкретной заявки, а встреча один на один — в статус по проекту. Ритуал, съеденный по дороге, не оставляет следа.

<!-- вилка: свой расклад недели — 4–6 категорий и их доли. -->

Если вести записи не хочется, есть косвенные признаки: календарь плотный, а вспомнить решение про качество за прошлую неделю невозможно; инженеры приносят проблемы, когда они уже случились; отчёт руководству собирается из переписки в последний вечер. Каждый из них значит одно: ритуалы стали тем, что делают, если останется время.

Свободный слот в календаре не пустует — он заполняется входящим:

```mermaid
flowchart TD
    S["Свободный слот в календаре"]:::neutral --> I["Приходит заявка или вопрос"]:::neutral
    I --> W{"У этого есть владелец и регламент?"}:::neutral
    W -->|"нет"| L["Слот забирает лид"]:::bad
    L --> R["Ритуал переносится на потом"]:::bad
    R --> N["Неделя прошла, правила не изменились"]:::bad
    W -->|"да"| O["Вопрос решается без лида"]:::good
    O --> P["Слот остаётся у ритуала"]:::good
```

Утечка происходит не тогда, когда вы решили не проводить ритуал, а раньше — когда слот занял входящий без владельца. Лечится она не силой воли, а [границами ответственности](/ru/blog/lead/support-lead-boundaries/): решение с владельцем и регламентом не обязано проходить через лида.

## Минимальный ритм руководителя

Минимальный набор — пять ритуалов, и каждый отвечает на вопрос, которого иначе некому задать.

| Ритуал | Каденция | Что теряется без него |
| --- | --- | --- |
| Обзор очереди | Ежедневно, в начале дня | Отклонения замечаются, когда их уже разгребают |
| Разбор недели | Раз в неделю | Решения принимаются по одному, системные причины не видны |
| Встреча один на один | Раз в неделю или раз в две недели | О проблеме узнают, когда она уже случилась |
| QA-выборка | Каждую неделю | Качество обсуждается по впечатлениям и памяти |
| Статус руководству | Регулярно, в согласованной форме | Ресурс просят в момент аварии, и его не дают |

Обзор очереди — это взгляд на отклонения, а не разбор заявок. Разбор недели — единственное место, где решения становятся системными. Как устроены [встречи один на один](/ru/blog/lead/support-lead-one-on-one/) и [QA-выборка](/ru/blog/lead/support-lead-facts-based-assessment/), разобрано в отдельных статьях серии.

Почему пять, а не пятнадцать: у ритуала есть владелец и результат, который видно снаружи. Собрание, после которого ничего не изменилось, — привычка, и пятнадцать ритуалов гарантируют, что половина будет именно такой.

## Правило 40 %

40 % — примерно два дня из пяти. Остальное время нужно на работу, которую нельзя сделать между делом. Порог именно такой по двум причинам:

- **Ритуалы обслуживают систему, а не развивают её.** Они показывают, что происходит, но не меняют правил; если всё время уходит на наблюдение, менять правила некому.
- **Ритуал растягивается до отведённого времени.** Выше половины недели лид начинает оптимизировать ритуалы вместо сервиса: отчёты красивее, протоколы подробнее — и ни одного изменения в правилах.

Измеряю тем же недельным раскладом: трекер покажет заявки, а нужны часы. Если две-три недели подряд ритуалы съедают больше 40 %, правильный вопрос не «как ускориться», а «что из входящего не должно идти через меня». А если ритуалы не приводят к изменению правил, их надо не защищать, а переделывать.

## Иерархия жертв

Неделя не сходится регулярно — инциденты не согласуются с календарём. Плохо, когда жертва выбирается случайно, поэтому порядок я задаю заранее:

1. **Формат, а не содержание.** Презентация становится письмом, синк — сообщением в канале.
2. **Встречи, дублирующие письменное.** Если итог можно было прочитать, встреча не нужна.
3. **Перенос встречи один на один.** Переносить можно, отменять нельзя; если переносы идут третью неделю подряд, дело уже не в календаре.

Не сокращаются никогда обзор очереди, QA-выборка и разбор недели. Их отсутствие не видно месяц: очередь выглядит нормально, пока половина заявок не окажется за нормативом, а качество — приемлемым, пока клиент не уйдёт.

## Неделя в двух режимах

Разница между неделей с правилом и без него не в количестве сделанного, а в том, кто определяет день.

| Признак | Неделя без правила | Неделя с правилом |
| --- | --- | --- |
| Что определяет день | Входящий поток | Календарь ритуалов и решений |
| Где принимаются решения | В чатах и по одному | На разборе недели, с владельцем |
| Что видно в пятницу | Список закрытых заявок | Что изменилось в правилах |
| Откуда берётся время сверх бюджета | Из изменений и людей | Ниоткуда: бюджет не растёт |
| Что происходит в отпуске лида | Очередь встаёт | Ритуалы выполняет второй человек |

<!-- вилка: своё расписание ритуалов — дни, длительность, кто подстраховывает в отпуске. -->

И последнее: ритм, который держится только на вас, — ещё одна форма одноточечного риска. В расписании ритуалов сразу стоит записать второго человека: кто ведёт обзор очереди, собирает статус и читает выборку, когда вас нет. Проверка простая — уйдите в отпуск и посмотрите, что выжило.

Правило 40 % не про то, чтобы работать меньше. Управление имеет цену, и её лучше платить регулярно небольшими порциями, чем однажды обнаружить, что год прошёл в диспетчеризации.

<!-- lang:en -->

## Introduction

For a long time I believed a support lead's main problem was a lack of time, and that discipline was the cure. A few years in it turned out the other way round: there is enough time, it just goes to the wrong places.

A lead's day is full of work that won't wait: cleaning the queue, answering "how should I handle this", approvals, stuck tickets. The rituals the role exists for are in the calendar too, but the flow does not respect the calendar: the first thing eaten is whatever isn't on fire today — which is exactly the rituals.

So my yearly plan carries a constraint: mandatory rituals take no more than 40% of working time. Not "ideally" — a budget. Everything above it is subtracted from changes, people development, and agreements with management, and what isn't burning right now needs at least two days a week.

## Where the lead's week goes

Don't count from memory: by Friday it will serve up a week of fires and erase the four hours of meetings where you said nothing. At the end of each day I wrote three or four words on where the day went, and at the end of the week sorted them into categories: fires, team questions, approvals, other people's meetings, reports, and the thing the role exists for.

Two things show up in that breakdown. Half the lines aren't a lead's work, but work nobody else picked up. And the rituals have no line of their own: the queue review turns into a dig into one ticket, the one-on-one into a project status. A ritual eaten along the way leaves no trace.

<!-- вилка: свой расклад недели — 4–6 категорий и их доли. -->

If you don't want to keep records, there are indirect signs: the calendar is packed, yet you can't recall a single quality decision from last week; engineers bring you problems after they've happened; the report to management gets assembled from chat history on the last evening. Each means the same thing: the rituals became what you do if there's time left.

A free slot in the calendar never stays empty — the incoming flow fills it:

```mermaid
flowchart TD
    S["Free slot in the calendar"]:::neutral --> I["A ticket or a question arrives"]:::neutral
    I --> W{"Does it have an owner and a process?"}:::neutral
    W -->|"no"| L["The lead takes the slot"]:::bad
    L --> R["The ritual is pushed to later"]:::bad
    R --> N["The week is over, the rules haven't changed"]:::bad
    W -->|"yes"| O["It gets resolved without the lead"]:::good
    O --> P["The slot stays with the ritual"]:::good
```

The leak doesn't happen when you decide to skip a ritual; it happens earlier, when the slot was taken by an incoming item with no owner. Willpower isn't the fix — [ownership boundaries](/en/blog/lead/support-lead-boundaries/) are: a decision with an owner and a process doesn't have to pass through the lead.

## The lead's minimum rhythm

The minimum set is five rituals, and each answers a question nobody else would ask.

| Ritual | Cadence | What's lost without it |
| --- | --- | --- |
| Queue review | Daily, at the start of the day | Deviations get noticed when they're already being cleaned up |
| Weekly review | Once a week | Decisions are made one at a time, systemic causes stay invisible |
| One-on-one | Weekly or every two weeks | You learn about a problem after it has happened |
| QA sampling | Every week | Quality is discussed from impressions and memory |
| Status to management | Regularly, in an agreed format | Resources are requested mid-incident, and not granted |

The queue review is a look at deviations, not ticket work. The weekly review is the only place where decisions become systemic. How [one-on-ones](/en/blog/lead/support-lead-one-on-one/) and [QA sampling](/en/blog/lead/support-lead-facts-based-assessment/) work is covered in separate articles of the series.

Why five and not fifteen: a ritual has an owner and a result visible from outside. A meeting after which nothing changed is a habit, and fifteen rituals guarantee half of them will be exactly that.

## The 40% rule

40% is about two days out of five. The rest is needed for work that can't be done in between other things. The threshold is set there for two reasons:

- **Rituals maintain the system; they don't develop it.** They show what's happening but don't change the rules; if all the time goes on observing, nobody is left to change the rules.
- **A ritual expands to fill the time it's given.** Past half the week, the lead starts optimising rituals instead of the service: nicer reports, more detailed minutes — and not a single change in the rules.

I measure it with the same weekly breakdown: a tracker shows tickets, and you need hours. If rituals take more than 40% for two or three weeks running, the right question isn't "how do I speed up" but "what incoming work shouldn't go through me". And if the rituals don't lead to rule changes, they need to be rebuilt, not defended.

## The hierarchy of sacrifices

The week regularly doesn't add up — incidents don't check the calendar. The bad part is choosing the sacrifice at random, so I set the order in advance:

1. **Format, not content.** A presentation becomes an email, a sync becomes a channel message.
2. **Meetings that duplicate something written.** If the outcome could have been read, the meeting isn't needed.
3. **Rescheduling a one-on-one.** Rescheduling is allowed, cancelling isn't; if it's been rescheduled three weeks in a row, the calendar isn't the problem.

The queue review, QA sampling and the weekly review are never cut. Their absence stays invisible for a month: the queue looks fine until half the tickets turn out to be past target, and quality looks acceptable until a client leaves.

## A week in two modes

The difference between a week with the rule and without it isn't how much gets done, but who decides what the day is.

| Trait | A week without the rule | A week with the rule |
| --- | --- | --- |
| What defines the day | The incoming flow | The calendar of rituals and decisions |
| Where decisions get made | In chats, one at a time | At the weekly review, with an owner |
| What's visible on Friday | A list of closed tickets | What changed in the rules |
| Where over-budget time comes from | From change and from people | Nowhere: the budget doesn't grow |
| What happens during the lead's vacation | The queue stalls | A second person runs the rituals |

<!-- вилка: своё расписание ритуалов — дни, длительность, кто подстраховывает в отпуске. -->

One last thing: a rhythm that rests only on you is another form of single-point risk. Write a second person into the ritual schedule right away: who runs the queue review, assembles the status and reads the sample when you're away. The check is simple — go on holiday and see what survived.

The 40% rule isn't about working less. Management has a price, and it's better paid regularly in small portions than discovered all at once when the year has gone on dispatching.

<!-- lang:he -->

## מבוא

הרבה זמן חשבתי שהבעיה של מנהל התמיכה היא מחסור בזמן, ושהתרופה היא משמעת. התברר ההפך: זמן יש, הוא הולך למקומות הלא נכונים.

היום של מנהל התמיכה מלא בעבודה שלא מחכה: ניקוי התור, תשובות ל"איך לפעול כאן", אישורים, פניות תקועות. גם הטקסים של התפקיד נמצאים ביומן, אבל הזרם לא מכבד אותו: ראשון נבלע מה שלא בוער היום — כלומר הטקסים.

לכן בתוכנית השנתית שלי רשומה מגבלה: טקסים מחייבים תופסים לא יותר מ־40% מזמן העבודה. לא "רצוי" — תקציב. כל מה שמעבר לזה יורד משינויים, מפיתוח אנשים ומהסכמות עם ההנהלה, ומה שלא בוער עכשיו צריך לפחות יומיים בשבוע.

## לאן הולך השבוע של מנהל התמיכה

לא סופרים מהזיכרון: ביום שישי הוא יזכור שריפות וימחק ארבע שעות של פגישות שבהן שתקתם. בסוף כל יום רשמתי שלוש־ארבע מילים על מה שהלך היום, ובסוף השבוע מיינתי לקטגוריות: שריפות, שאלות הצוות, אישורים, פגישות של אחרים, דוחות, ומה שבשבילו התפקיד קיים.

מהפירוק הזה רואים שני דברים. חצי מהשורות אינן עבודה של מנהל תמיכה, אלא עבודה שאף אחד אחר לא לקח. ולטקסים אין בו שורה משלהם: סקירת התור הופכת לבירור של פנייה אחת, והשיחה האחת־על־אחד — לסטטוס של פרויקט. טקס שנבלע לא משאיר עקבות.

<!-- вилка: свой расклад недели — 4–6 категорий и их доли. -->

אם לא בא לכם לתעד, יש סימנים עקיפים: היומן צפוף, אבל אי אפשר להיזכר בהחלטה אחת על איכות מהשבוע שעבר; מוקדנים מביאים בעיות אחרי שהן כבר קרו; הדוח להנהלה מורכב מהתכתבות בערב האחרון. המשמעות: הטקסים הפכו למה שעושים אם נשאר זמן.

חלון פנוי ביומן אף פעם לא נשאר ריק — הזרם הנכנס ממלא אותו:

```mermaid
flowchart TD
    S["חלון פנוי ביומן"]:::neutral --> I["מגיעה פנייה או שאלה"]:::neutral
    I --> W{"יש לזה בעלים ונוהל?"}:::neutral
    W -->|"לא"| L["מנהל התמיכה לוקח את החלון"]:::bad
    L --> R["הטקס נדחה לאחר כך"]:::bad
    R --> N["השבוע עבר, הכללים לא השתנו"]:::bad
    W -->|"כן"| O["זה נפתר בלי מנהל התמיכה"]:::good
    O --> P["החלון נשאר לטקס"]:::good
```

הדליפה לא קורית כשהחלטתם לוותר על טקס, אלא קודם — כשאת החלון תפס משהו נכנס שאין לו בעלים. התיקון אינו כוח רצון אלא [גבולות אחריות](/he/blog/lead/support-lead-boundaries/): החלטה שיש לה בעלים ונוהל לא חייבת לעבור דרך מנהל התמיכה.

## הקצב המינימלי של מנהל התמיכה

חמישה טקסים, וכל אחד עונה על שאלה שאיש אחר לא ישאל.

| טקס | תדירות | מה הולך לאיבוד בלעדיו |
| --- | --- | --- |
| סקירת תור | כל יום, בתחילת היום | חריגות מתגלות כשכבר מנקים אותן |
| סיכום שבוע | פעם בשבוע | החלטות מתקבלות אחת־אחת, הסיבות המערכתיות לא נראות |
| שיחה אחת־על־אחד | פעם בשבוע או פעם בשבועיים | שומעים על בעיה אחרי שכבר קרתה |
| דגימת QA | כל שבוע | מדברים על איכות לפי רשמים וזיכרון |
| סטטוס להנהלה | באופן קבוע, בפורמט מוסכם | מבקשים משאבים באמצע תקלה, ולא מקבלים |

סקירת התור היא מבט על חריגות, לא עבודה על פניות. סיכום השבוע הוא המקום היחיד שבו החלטות הופכות למערכתיות. איך בנויות [השיחות האחת־על־אחד](/he/blog/lead/support-lead-one-on-one/) ו[דגימת ה־QA](/he/blog/lead/support-lead-facts-based-assessment/) — במאמרים נפרדים בסדרה.

למה חמישה ולא חמישה־עשר: לטקס יש בעלים ותוצאה שנראית מבחוץ. פגישה שאחריה שום דבר לא השתנה היא הרגל, וחמישה־עשר טקסים מבטיחים שחצי מהם יהיו בדיוק כאלה.

## חוק 40%

40% הם בערך יומיים מתוך חמישה. שאר הזמן נדרש לעבודה שאי אפשר לעשות בין לבין. הסף נקבע כאן משתי סיבות:

- **טקסים מתחזקים את המערכת ולא מפתחים אותה.** הם מראים מה קורה אבל לא משנים כללים; אם כל הזמן הולך על התבוננות, אין מי שישנה את הכללים.
- **טקס מתרחב עד הזמן שהוקצב לו.** מעבר לחצי שבוע מנהל התמיכה מתחיל לשפר טקסים במקום את השירות: דוחות יפים יותר, פרוטוקולים מפורטים יותר — ואף שינוי בכללים.

אני מודד באותו פירוק שבועי: מערכת הפניות מראה פניות, ונדרשות שעות. אם שבועיים־שלושה ברציפות הטקסים לוקחים יותר מ־40%, השאלה הנכונה היא לא "איך להאיץ" אלא "איזו עבודה נכנסת לא צריכה לעבור דרכי". ואם הטקסים לא מובילים לשינוי בכללים, צריך לבנות אותם מחדש, לא להגן עליהם.

## היררכיית הוויתורים

השבוע לא מסתדר לעיתים קרובות — תקלות לא מתואמות עם היומן. כדי לא לוותר באקראי, אני קובע את הסדר מראש:

1. **פורמט, לא תוכן.** מצגת הופכת למייל, סנכרון — להודעה בערוץ.
2. **פגישות שמשכפלות את הכתוב.** אם את התוצאה אפשר היה לקרוא, הפגישה מיותרת.
3. **דחיית שיחה אחת־על־אחד.** מותר לדחות, אסור לבטל; אם היא נדחית שבוע שלישי ברציפות, הבעיה כבר לא ביומן.

סקירת התור, דגימת ה־QA וסיכום השבוע לא מקוצצים לעולם. היעדרם לא נראה חודש: התור נראה תקין עד שמתברר שחצי מהפניות חרגו מהיעד, והאיכות נראית סבירה עד שלקוח עוזב.

## שבוע בשני מצבים

ההבדל אינו בכמות שנעשתה, אלא במי שקובע את היום.

| סימן | שבוע בלי החוק | שבוע עם החוק |
| --- | --- | --- |
| מה קובע את היום | הזרימה הנכנסת | לוח הטקסים וההחלטות |
| איפה מתקבלות החלטות | בצ'אטים, אחת־אחת | בסיכום השבוע, עם בעלים |
| מה רואים ביום שישי | רשימת פניות סגורות | מה השתנה בכללים |
| מנין בא זמן מעל התקציב | משינוי ומאנשים | משום מקום: התקציב לא גדל |
| מה קורה בחופשה של מנהל התמיכה | התור נעצר | אדם שני מבצע את הטקסים |

<!-- вилка: своё расписание ритуалов — дни, длительность, кто подстраховывает в отпуске. -->

ודבר אחרון: קצב שנשען רק עליכם הוא עוד צורה של נקודת כשל יחידה. רשמו מיד אדם שני: מי מנהל את סקירת התור, מרכיב את הסטטוס וקורא את הדגימה כשאתם לא שם. הבדיקה פשוטה — צאו לחופשה ותראו מה שרד.

חוק 40% אינו על לעבוד פחות: לניהול יש מחיר, ועדיף לשלם אותו בקביעות ובמנות קטנות מאשר לגלות שהשנה עברה בשיגור פניות.
