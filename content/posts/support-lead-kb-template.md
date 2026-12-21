---
slug: support-lead-kb-template
view: leader
date: 2026-11-29
tags: [knowledge, process]
series: support-strategy
part: 10
translations:
  ru:
    title: "Шаблон статьи базы знаний и владелец КБ"
    excerpt: "Полезная статья КБ — это структура и владелец, а не талант: симптомы, окружение, причина, решение, проверенные версии."
  en:
    title: "A knowledge base article template and its owner"
    excerpt: "A useful KB article is structure and an owner, not talent: symptoms, environment, cause, solution, and the versions it was verified on."
  he:
    title: "תבנית מאמר בבסיס הידע ובעל הבסיס"
    excerpt: "מאמר שימושי בבסיס הידע הוא מבנה ובעלים ולא כשרון: תסמינים, סביבה, סיבה, פתרון והגרסאות שבהן נבדק."
---

<!-- lang:ru -->

## Введение

Когда я предложил команде навести порядок в базе знаний, первая реакция была предсказуемой: «я не умею писать». Люди, которые каждый день объясняют клиентам сложное простыми словами, считали статью литературой, а литературу — не своей работой.

Через полгода те же люди писали статьи за десять минут. Изменилось не отношение к тексту, а формат: вместо чистого листа появился шаблон из пяти блоков, каждый со своим вопросом. Когда знаешь, что первый блок — симптомы словами клиента, а последний — версии, на которых решение проверено, придумывать нечего: остаётся вспомнить, что было.

## Почему статьи в свободной форме не переиспользуются

У свободной формы три системных дефекта, и ни один не лечится призывом «пишите лучше».

- **Поиск не находит.** Инженер ищет «не открывается личный кабинет», статья называется «Проблема с авторизацией после обновления», а внутри — рассказ про токены. Выдача пуста, человек идёт в чат.
- **Непонятно, про мой ли это случай.** Читатель не может быстро проверить, совпадают ли версия и сценарий, — и не доверяет результату.
- **Версии не проверены.** Продукт меняется, инструкция применяется к другой версии, и читатель делает вывод, что база врёт.

За всеми тремя стоит одна причина: автор пишет для себя. Контекст ему очевиден, поэтому он его не описывает. Шаблон заставляет ответить на вопросы, которые автор сам себе не задавал. Поэтому шаблон — не бюрократия, а способ сократить число статей, которые прочитали, но не применили.

## Шаблон статьи КБ

Шаблон намеренно короткий: чем больше полей, тем меньше шансов, что их заполнят в тикете.

| Блок | Вопрос, на который отвечает | Типичная ошибка заполнения |
| --- | --- | --- |
| Симптомы | Что видит клиент и какими словами он это называет | Пересказ терминами системы вместо фраз пользователя |
| Окружение | При каких условиях воспроизводится | «У всех» или отсутствие версии продукта |
| Причина | Почему это происходит | Название ошибки вместо механизма |
| Решение | Что сделать по шагам | Один абзац вместо последовательности с проверкой |
| Проверенные версии | Где решение действительно работает | «Актуально» без даты и без списка версий |

Четыре правила сверх таблицы:

- **Симптомы — словами клиента.** То, что человек набрал бы в поиске: «после смены пароля не пускает в личный кабинет».
- **Окружение — только то, что влияет.** Перечислять всё подряд бессмысленно; нужны два-три параметра, которые меняют исход.
- **Причина — механизм, а не ярлык.** «Просроченный сертификат на прокси» объясняет, почему помогло именно это решение, и позволяет узнать ту же причину в другом симптоме.
- **Решение — шагами и с проверкой.** Последний шаг отвечает на вопрос «как понять, что получилось».

<!-- вилка: ваши обязательные поля шаблона — что вы добавили к пяти блокам под свой продукт. -->

## Разобранный пример

Шаблон легко принять на словах и трудно применить. Поэтому в обучении я показываю не пустой шаблон, а одну статью, разобранную до конца, — ту, на которую команда ссылается чаще всего: её читают в спешке, и ошибка формата в ней стоит дороже всего.

Что видно в хорошем разборе:

- **Симптом и причина — разные вещи.** Поэтому статья находится по словам клиента, а не по названию технологии.
- **Проверка результата отделена от шага.** «Перезапустить сервис» — шаг; «убедиться, что в журнале больше нет ошибки подключения» — проверка.
- **Границы применимости названы.** Видно, в каком случае решение не поможет и что делать тогда.

<!-- вилка: обезличенный реальный пример статьи КБ целиком по шаблону — одна статья из вашей базы, приведённая целиком. -->

Разбор снимает и главный страх: по шаблону пишется быстрее, чем свободным текстом, потому что ответы на пять вопросов у автора уже есть.

## Владелец КБ без отдельной ставки

Шаблон решает проблему структуры, но не времени: статьи стареют и дублируются. В статье [«KCS в рабочем потоке: статья пишется в момент решения»](/ru/blog/lead/support-lead-kcs-workflow/) за это отвечает владелец базы знаний. На практике это инженер с выделенными часами в неделю и мандатом менять чужие статьи. Его работа:

1. **Ревизия по сигналам.** Не «перечитать всё», а посмотреть, какие статьи отметили как неполезные, где появились дубли, что перестали открывать.
2. **Слияние и чистка.** Две статьи про одно хуже одной: читатель выбирает неверную. Дубли сливаются, устаревшее уходит в архив.
3. **Правки авторам.** Не переписать самому, а вернуть замечание: «в статье про VPN не хватает версии клиента, добавь, пожалуйста».

Ключевое ограничение: кроме линии, у владельца не больше одной-двух задач. Если он одновременно «главный по базе» и «главный по эскалациям», база обрабатывается по остаточному принципу — то есть никогда. А решения о процессе, например требовать от команды отмечать полезность статей, остаются за лидом.

<!-- вилка: частота ревизии и её формат — раз в неделю или раз в две, по какому списку, сколько времени занимает. -->

Шаблон, разбор и владелец — три вещи, которые превращают черновики из тикетов в базу, которой пользуются.

<!-- lang:en -->

## Introduction

When I proposed tidying up the knowledge base, the first reaction was predictable: "I can't write". People who explain complicated things to clients in plain words every day saw an article as literature, and literature as not their job.

Six months later the same people were writing articles in ten minutes. What changed was not their attitude to text but the format: instead of a blank page there was a template of five blocks, each with its own question. Once you know that the first block is the symptoms in the client's words and the last is the versions the fix was verified on, there is nothing to invent — you only have to recall what happened.

## Why free-form articles are not reused

Free form has three systemic defects, and none of them is cured by asking people to write better.

- **Search does not find it.** An engineer searches for "can't open the customer portal", the article is called "Authorisation issue after the update", and inside is a story about tokens. Empty results, and the person goes to the chat.
- **It's unclear whether it's my case.** The reader can't quickly check whether version and scenario match — and doesn't trust the result.
- **The versions are unverified.** The product changes, the instruction gets applied to a different version, and the reader concludes the base lies.

Behind all three is one cause: the author writes for themselves. The context is obvious to them, so they don't describe it. The template forces answers to questions the author never asked themselves. That's why the template isn't bureaucracy but a way to reduce the number of articles that were read but not applied.

## The KB article template

The template is deliberately short: the more fields there are, the lower the chance they get filled in inside a ticket.

| Block | The question it answers | The typical filling mistake |
| --- | --- | --- |
| Symptoms | What the client sees and what words they use for it | Retelling in system terms instead of user phrases |
| Environment | Under which conditions it reproduces | "Everyone" or a missing product version |
| Cause | Why it happens | The name of the error instead of the mechanism |
| Solution | What to do, step by step | One paragraph instead of a sequence with a check |
| Verified versions | Where the solution actually works | "Current" with no date and no version list |

Four rules on top of the table:

- **Symptoms in the client's words.** What the person would type into search: "after changing the password the customer portal rejects me".
- **Environment — only what matters.** Listing everything is pointless; you need the two or three parameters that change the outcome.
- **Cause — a mechanism, not a label.** "An expired certificate on the proxy" explains why this particular fix worked and lets the reader recognise the same cause behind a different symptom.
- **Solution — as steps, with a check.** The last step answers "how do I know it worked".

<!-- вилка: ваши обязательные поля шаблона — что вы добавили к пяти блокам под свой продукт. -->

## A worked example

A template is easy to accept in words and hard to apply. So in training I show not an empty template but one article taken apart completely — the one the team references most often: everybody reads it in a hurry, and a format mistake there costs the most.

What a good example makes visible:

- **Symptom and cause are different things.** That's why the article is found by the client's words rather than the name of the technology.
- **The result check is separate from the step.** "Restart the service" is a step; "make sure the connection error is gone from the log" is a check.
- **The limits of applicability are named.** You see in which case the solution won't help and what to do then.

<!-- вилка: обезличенный реальный пример статьи КБ целиком по шаблону — одна статья из вашей базы, приведённая целиком. -->

The example also removes the main fear: writing to the template is faster than free text, because the author already has the answers to the five questions.

## A KB owner without a separate headcount

The template solves structure but not time: articles age and get duplicated. In ["KCS in the workflow: the article is written at the moment of solving"](/en/blog/lead/support-lead-kcs-workflow/) this is the knowledge base owner's job. In practice it's an engineer with dedicated hours per week and a mandate to change other people's articles. The work:

1. **Review by signals.** Not "reread everything" but looking at which articles were marked unhelpful, where duplicates appeared, what stopped being opened.
2. **Merging and cleaning.** Two articles about the same thing are worse than one: the reader picks the wrong one. Duplicates get merged, the obsolete goes to the archive.
3. **Edits handed back to authors.** Not rewriting personally but returning a remark: "the article about the VPN is missing the client version, please add it".

The key constraint: besides the line, the owner has no more than one or two other duties. If they are both head of the base and head of escalations, the base gets handled on a leftover basis — that is, never. And process decisions, such as requiring the team to mark articles as helpful, stay with the lead.

<!-- вилка: частота ревизии и её формат — раз в неделю или раз в две, по какому списку, сколько времени занимает. -->

The template, the example and the owner are the three things that turn drafts from tickets into a base people use.

<!-- lang:he -->

## מבוא

כשהצעתי לצוות לעשות סדר בבסיס הידע, התגובה הראשונה הייתה צפויה: "אני לא יודע לכתוב". אנשים שמסבירים ללקוחות כל יום דברים מורכבים במילים פשוטות ראו במאמר ספרות, ובספרות — לא את העבודה שלהם.

כעבור חצי שנה אותם אנשים כתבו מאמרים בעשר דקות. לא היחס לטקסט השתנה אלא הפורמט: במקום דף ריק הופיעה תבנית של חמישה בלוקים, לכל אחד שאלה משלו. כשיודעים שהבלוק הראשון הוא התסמינים במילים של הלקוח והאחרון הוא הגרסאות שבהן הפתרון נבדק, אין מה להמציא — נשאר רק להיזכר מה היה.

## למה מאמרים בטקסט חופשי לא משמשים שימוש חוזר

לטקסט חופשי יש שלושה פגמים מערכתיים, ואף אחד מהם לא נרפא בקריאה "לכתוב יותר טוב".

- **החיפוש לא מוצא.** מוקדן מחפש "לא נפתח אזור אישי", המאמר נקרא "בעיית הזדהות אחרי עדכון", ובפנים יש סיפור על טוקנים. התוצאות ריקות, והאדם הולך לצ'אט.
- **לא ברור אם זה המקרה שלי.** הקורא לא יכול לבדוק מהר אם הגרסה והתרחיש תואמים — ולא בוטח בתוצאה.
- **הגרסאות לא נבדקו.** המוצר משתנה, ההוראה מיושמת על גרסה אחרת, והקורא מסיק שהבסיס משקר.

מאחורי שלושתם עומדת סיבה אחת: הכותב כותב לעצמו. ההקשר ברור לו, ולכן הוא לא מתאר אותו. התבנית מכריחה לענות על שאלות שהכותב לא שאל את עצמו. לכן התבנית אינה בירוקרטיה אלא דרך לצמצם את מספר המאמרים שקראו ולא יישמו.

## תבנית המאמר בבסיס הידע

התבנית קצרה במכוון: ככל שיש יותר שדות, כך קטן הסיכוי שימלאו אותם בתוך הפנייה.

| בלוק | על איזו שאלה הוא עונה | הטעות השגרתית במילוי |
| --- | --- | --- |
| תסמינים | מה הלקוח רואה ובאילו מילים הוא מכנה את זה | סיפור במונחי המערכת במקום במשפטים של המשתמש |
| סביבה | באילו תנאים זה משוחזר | "אצל כולם" או היעדר גרסת מוצר |
| סיבה | למה זה קורה | שם השגיאה במקום מנגנון |
| פתרון | מה לעשות, צעד אחר צעד | פסקה אחת במקום רצף עם בדיקה |
| גרסאות שנבדקו | איפה הפתרון באמת עובד | "רלוונטי" בלי תאריך ובלי רשימת גרסאות |

ארבעה כללים מעבר לטבלה:

- **תסמינים במילים של הלקוח.** מה שאדם היה מקליד בחיפוש: "אחרי החלפת סיסמה לא מכניסים אותי לאזור האישי".
- **סביבה — רק מה שמשפיע.** אין טעם לפרט הכל; דרושים שניים־שלושה פרמטרים שמשנים את התוצאה.
- **סיבה — מנגנון ולא תווית.** "תעודה שפג תוקפה בפרוקסי" מסבירה למה דווקא הפתרון הזה עזר ומאפשרת לזהות את אותה סיבה מאחורי תסמין אחר.
- **פתרון — בצעדים ועם בדיקה.** הצעד האחרון עונה על השאלה "איך יודעים שזה הצליח".

<!-- вилка: ваши обязательные поля шаблона — что вы добавили к пяти блокам под свой продукт. -->

## דוגמה מפורקת

קל להסכים לתבנית במילים וקשה ליישם אותה. לכן בהדרכה אני מראה לא תבנית ריקה אלא מאמר אחד שמפורק עד הסוף — זה שהצוות מפנה אליו הכי הרבה: כולם קוראים אותו בחופזה, וטעות פורמט בו עולה הכי ביוקר.

מה רואים בדוגמה טובה:

- **תסמין וסיבה הם שני דברים שונים.** לכן המאמר נמצא לפי המילים של הלקוח ולא לפי שם הטכנולוגיה.
- **בדיקת התוצאה נפרדת מהצעד.** "להפעיל מחדש את השירות" הוא צעד; "לוודא שאין יותר שגיאת חיבור ביומן" היא בדיקה.
- **גבולות התחולה נקראים בשמם.** רואים באיזה מקרה הפתרון לא יעזור ומה לעשות אז.

<!-- вилка: обезличенный реальный пример статьи КБ целиком по шаблону — одна статья из вашей базы, приведённая целиком. -->

הדוגמה גם מורידה את הפחד העיקרי: לפי תבנית כותבים מהר יותר מאשר בטקסט חופשי, כי התשובות לחמש השאלות כבר נמצאות אצל הכותב.

## בעל בסיס הידע בלי משרה נפרדת

התבנית פותרת את בעיית המבנה אבל לא את בעיית הזמן: מאמרים מתיישנים ומשתכפלים. במאמר ["KCS בזרימת העבודה: המאמר נכתב ברגע הפתרון"](/he/blog/lead/support-lead-kcs-workflow/) זה התפקיד של בעל בסיס הידע. בפועל זה מוקדן עם שעות מוקצות בשבוע ומנדט לשנות מאמרים של אחרים. העבודה שלו:

1. **בחינה לפי אותות.** לא "לקרוא הכל מחדש" אלא לראות אילו מאמרים סומנו כלא מועילים, איפה הופיעו כפילויות, מה הפסיקו לפתוח.
2. **איחוד וניקוי.** שני מאמרים על אותו דבר גרועים מאחד: הקורא בוחר את הלא נכון. כפילויות מאוחדות, מיושן עובר לארכיון.
3. **תיקונים חזרה לכותבים.** לא לשכתב בעצמו אלא להחזיר הערה: "במאמר על ה-VPN חסרה גרסת הלקוח, בבקשה תוסיף".

המגבלה העיקרית: מעבר לקו, לבעל הבסיס אין יותר מאחת־שתיים משימות נוספות. אם הוא גם ראש הבסיס וגם ראש ההסלמות, הבסיס יטופל לפי מה שנשאר — כלומר אף פעם. והחלטות על התהליך, למשל לדרוש מהצוות לסמן מאמרים כמועילים, נשארות אצל מנהל התמיכה.

<!-- вилка: частота ревизии и её формат — раз в неделю или раз в две, по какому списку, сколько времени занимает. -->

התבנית, הדוגמה והבעלים — שלושה דברים שהופכים טיוטות מפניות לבסיס שמשתמשים בו.
