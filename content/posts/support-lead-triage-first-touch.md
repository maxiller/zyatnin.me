---
slug: support-lead-triage-first-touch
view: leader
date: 2026-11-18
updated: 2026-12-26
tags: [process, support-management, sla]
series: support-strategy
part: 4
translations:
  ru:
    title: "Путь заявки: триаж, контроль сроков, эскалация"
    excerpt: "Как принять заявку, не потерять срок и передать её в разработку: порядок триажа, три еженедельных фильтра и состав пакета для третьей линии."
  en:
    title: "A ticket's path: triage, deadline control, escalation"
    excerpt: "How to take in a ticket, keep its deadline, and hand it to development: the order of triage, three weekly filters, and what the third line needs in the package."
  he:
    title: "מסלול הפנייה: מיון, בקרת זמנים, הסלמה"
    excerpt: "איך לקלוט פנייה, לא לפספס את המועד ולהעביר אותה לפיתוח: סדר המיון, שלושה מסננים שבועיים ומה צריך להיות בחבילה לקו השלישי."
---

<!-- lang:ru -->

Заявка теряется в трёх местах: на входе, пока ждёт в работе и когда уходит в другую команду. Для каждого хватает простого правила.

## На входе: сначала критичность

{{Триаж | первичный разбор обращения: насколько оно срочное, о чём оно и кому его передать}} начинается с критичности. От неё зависят срок и место в очереди, поэтому ошибка здесь обходится дороже всего. Категорию можно уточнить позже, когда станет понятна причина.

| Уровень | Когда ставить | Что обещаем |
| --- | --- | --- |
| Критический | Сервис не работает у многих, обхода нет | Немедленный ответ и вызов третьей линии |
| Высокий | Затронуты многие, но обход есть | Срок ответа и срок решения |
| Средний | Не работает одна функция или у одного клиента | Ответ в рабочие часы |
| Низкий | Вопрос или мелочь | Ответ в порядке очереди |

Смотрите на влияние. Спокойное письмо может сообщать о полном отказе, а письмо капсом просить поменять логотип. Повысить критичность может любой инженер, для понижения нужна причина в комментарии. Сроки согласуйте с третьей линией: одна первая линия их не удержит.

## В работе: три фильтра раз в неделю

Статус «в работе» выглядит одинаково за час до срока и через неделю после него. Поэтому раз в неделю прогоняйте очередь через три фильтра:

- до срока осталось меньше четверти времени;
- в заявке несколько дней нет ответа;
- заявку открыли повторно.

По каждой найденной заявке нужно решение: успеваем, переносим срок или зовём на помощь. Если переносите, напишите клиенту раньше, чем срок истечёт. Скажите, что происходит, почему задержка, какой новый срок и нужно ли что-то от него.

Две похожие заявки в фильтре за неделю указывают на общую причину. Проверьте триаж, потом загрузку команды.

## На передаче: пакет и владелец

Третья линия возвращает заявки, когда ей не хватает данных. Перед передачей соберите:

- что делал клиент, чего ждал и что получил;
- что уже проверили и с каким результатом;
- версию, окружение и шаги, чтобы повторить проблему;
- что и к какому сроку обещано клиенту;
- по какому признаку заявку можно закрыть;
- кто отвечает за неё в поддержке.

Догадки пишите отдельно и так их и называйте.

С разработкой договоритесь о трёх сроках: когда она ответит, когда даст оценку и что будет, если откажется. Для начала возьмите фактическое время ответа за последний месяц и спросите, какое значение команда готова держать.

Клиент остаётся за поддержкой. Он пишет тому же человеку и получает новости так же часто, как до передачи. Поставьте в заявке дату следующей проверки, и еженедельный фильтр её подхватит.

<!-- lang:en -->

A ticket gets lost in three places: at intake, while it waits in progress, and when it moves to another team. A simple rule is enough for each.

## At intake: severity first

{{Triage | the first look at a request: how urgent it is, what it is about, and who should get it}} starts with severity. It sets the deadline and the place in the queue, so a mistake here costs the most. The category can be corrected later, once the cause is clear.

| Level | When to set it | What we promise |
| --- | --- | --- |
| Critical | The service is down for many and there is no workaround | An immediate response and a call to the third line |
| High | Many are affected, but there is a workaround | A response time and a resolution time |
| Medium | One function or one client is affected | A response during business hours |
| Low | A question or something minor | A response in queue order |

Look at the impact. A calm email may report a full outage, while one in capitals asks to change a logo. Any engineer can raise the severity; lowering it takes a reason in a comment. Agree on the times with the third line: the first line can't hold them alone.

## In progress: three filters a week

"In progress" looks the same an hour before the deadline and a week after it. So once a week, run the queue through three filters:

- less than a quarter of the time is left;
- the ticket has had no reply for several days;
- the ticket was reopened.

Every ticket you find needs a decision: we'll make it, we move the deadline, or we ask for help. If you move it, write to the client before the deadline passes. Say what is happening, why there is a delay, what the new date is, and whether you need anything from them.

Two similar tickets in the filter within a week point to a common cause. Check the triage first, then the team's workload.

## At handover: a package and an owner

The third line returns tickets when it lacks information. Before handing one over, collect:

- what the client did, expected, and got;
- what you have already checked, with the results;
- the version, environment, and steps to reproduce the problem;
- what the client has been promised and by when;
- how you will know the ticket can be closed;
- who is responsible for it in support.

Write guesses separately and call them guesses.

Agree on three things with development: when they respond, when they give an estimate, and what happens if they decline. To start, take the actual response time for the last month and ask what value the team is ready to keep.

The client stays with support. They write to the same person and get news as often as before the handover. Put the next check date in the ticket, and the weekly filter will pick it up.

<!-- lang:he -->

פנייה הולכת לאיבוד בשלושה מקומות: בכניסה, בזמן שהיא ממתינה בטיפול וכשהיא עוברת לצוות אחר. לכל אחד מהם מספיק כלל פשוט.

## בכניסה: קודם חומרה

{{מיון | בדיקה ראשונה של פנייה: כמה היא דחופה, במה מדובר ולמי להעביר אותה}} מתחיל בחומרה. היא קובעת את המועד ואת המקום בתור, ולכן טעות כאן היא היקרה ביותר. את הקטגוריה אפשר לתקן אחר כך, כשהסיבה מתבררת.

| רמה | מתי קובעים | מה מבטיחים |
| --- | --- | --- |
| קריטית | השירות לא עובד אצל רבים ואין מעקף | תגובה מיידית והזעקת הקו השלישי |
| גבוהה | רבים מושפעים, אבל יש מעקף | זמן תגובה וזמן פתרון |
| בינונית | פונקציה אחת או לקוח אחד מושפעים | תגובה בשעות העבודה |
| נמוכה | שאלה או דבר קטן | תגובה לפי התור |

הסתכלו על ההשפעה. מייל רגוע יכול לדווח על השבתה מלאה, ומייל נסער יכול לבקש להחליף לוגו. כל מהנדס רשאי להעלות חומרה; כדי להוריד צריך לכתוב סיבה בהערה. תאמו את הזמנים עם הקו השלישי: הקו הראשון לא יעמוד בהם לבדו.

## בטיפול: שלושה מסננים בשבוע

הסטטוס «בטיפול» נראה אותו דבר שעה לפני המועד ושבוע אחריו. לכן פעם בשבוע העבירו את התור דרך שלושה מסננים:

- נשאר פחות מרבע מהזמן;
- אין תשובה בפנייה כבר כמה ימים;
- הפנייה נפתחה מחדש.

לכל פנייה שנמצאה צריך החלטה: מספיקים, דוחים את המועד או מבקשים עזרה. אם דוחים, כתבו ללקוח לפני שהמועד עובר. אמרו מה קורה, למה יש עיכוב, מה המועד החדש ואם צריך ממנו משהו.

שתי פניות דומות במסנן באותו שבוע מצביעות על סיבה משותפת. בדקו את המיון, ואחר כך את העומס על הצוות.

## בהעברה: חבילה ואחראי

הקו השלישי מחזיר פניות כשחסר לו מידע. לפני ההעברה אספו:

- מה הלקוח עשה, למה ציפה ומה קיבל;
- מה כבר בדקתם ומה הייתה התוצאה;
- גרסה, סביבה וצעדים לשחזור הבעיה;
- מה הובטח ללקוח ועד מתי;
- לפי איזה סימן אפשר לסגור את הפנייה;
- מי אחראי עליה בתמיכה.

השערות כתבו בנפרד וקראו להן השערות.

סכמו עם הפיתוח שלושה דברים: מתי הם מגיבים, מתי הם נותנים הערכה ומה קורה אם הם מסרבים. להתחלה קחו את זמן התגובה בפועל בחודש האחרון ושאלו באיזה ערך הצוות מוכן לעמוד.

הלקוח נשאר אצל התמיכה. הוא כותב לאותו אדם ומקבל עדכונים באותה תדירות כמו לפני ההעברה. רשמו בפנייה את מועד הבדיקה הבאה, והמסנן השבועי יתפוס אותה.
