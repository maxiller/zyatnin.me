---
slug: sdd-10-empty-event-investigation
view: dev
date: 2026-07-24
updated: 2026-12-26
tags: ["spec-driven-dev", "containers"]
series: sdd-live
part: 3
translations:
  ru:
    title: "Где мои логи: спека права, прод пустой"
    excerpt: "Тесты зелёные, а события в проде нет. Как поиск по цепочке привёл к пустому фильтру Jira и почему после этого вызов переехал из диспетчера в функции."
  en:
    title: "Where are my logs: the spec is right, production is empty"
    excerpt: "Tests are green, but the event isn't in production. How tracing the chain led to an empty Jira filter, and why the call then moved from the dispatcher to the functions."
  he:
    title: "איפה הלוגים שלי: המפרט צודק, הפרודקשן ריק"
    excerpt: "הבדיקות ירוקות, אבל האירוע לא מופיע בפרודקשן. איך מעקב אחרי השרשרת הוביל לפילטר ריק ב-Jira, ולמה הקריאה עברה אחר כך מה-dispatcher לפונקציות."
---

<!-- lang:ru -->

Фича [со строчкой в логе](/ru/blog/dev/sdd-04-spec-for-one-log-line/) выкачена, 747 тестов зелёные. Включаю TRACE, перезапускаю под, отправляю боту команду с JQL. В `journalctl` ни одного `function_next_payload`.

Первая мысль: новый код не попал в контейнер.

## Поиск

**Контейнер.** Захожу внутрь: функция на месте, вызванная вручную пишет событие как надо. Сборка ни при чём.

**Цепочка заданий.** Ищу по `root_job_id` своего запроса. Задание `search_jql` одно, дочерних ноль. Функция отработала и ничего не породила.

**Ответ Jira.** Он в том же логе:

```text
event: jira_search_result
  status: 200
  total: 0
  issues: []
```

Фильтр пуст. Заданий нет, а по требованию FR-007 пустой список события не даёт. Всё сработало правильно.

Обидно, что тест на пустой список у меня был. Спека об этом помнила, а я нет.

Теперь при тишине в логе я сначала смотрю, было ли что записывать, и иду от начала цепочки: ответ внешнего API, созданные задания, потом запись. Начни я с кода, перечитал бы несколько файлов вместо одной строки.

## Что ещё было в этом логе

Рядом лежали заголовок `Authorization` с токеном Jira и задачи с рабочей доски. TRACE пишет всё. Поэтому сырые логи этого уровня я никуда не выкладываю, а примеры в статьях с вымышленными данными.

## Вызов переезжает

Во время разбора стало видно, что план ошибся с местом вызова. Диспетчер знает о следующем задании только то, что ему передали, а полный payload собирает функция. Чтобы логировать в диспетчере, payload пришлось бы тащить между слоями.

В `uveon/functions/base.py` появился хелпер, и каждая из пяти функций вызывает его перед завершением:

```python
next_jobs = [build_fetch_issue_job(ctx, issue) for issue in issues]
log_next_payloads(ctx, "search_jql", next_jobs)
await function_done(ctx, ...)
```

Из диспетчера вызов удалён, иначе записи бы двоились.

Версия контракта осталась 4.12. Имя события, поля и условия прежние, потребителю всё равно, откуда оно пишется.

## Сколько стоил разворот

Я поправил план и описание данных, переписал шестнадцать тестов под новое место и прогнал их ещё раз. Ни один не удалил. По-моему, на таких разворотах спеки и окупаются: видно, какие тесты меняются из-за решения, а какие просто мешают сдать работу.

<!-- lang:en -->

The [log line feature](/en/blog/dev/sdd-04-spec-for-one-log-line/) is deployed, and 747 tests are green. I turn on TRACE, restart the pod, and send the bot a command with JQL. There isn't a single `function_next_payload` in `journalctl`.

My first thought: the new code didn't make it into the container.

## The search

**The container.** I look inside: the function is there, and when called by hand it writes the event correctly. The build isn't to blame.

**The chain of jobs.** I search by my request's `root_job_id`. There is one `search_jql` job and no child jobs. The function ran and produced nothing.

**Jira's response.** It's in the same log:

```text
event: jira_search_result
  status: 200
  total: 0
  issues: []
```

The filter is empty. There are no jobs, and by requirement FR-007 an empty list produces no event. Everything worked correctly.

It's annoying that I had a test for an empty list. The spec remembered it; I didn't.

Now, when a log is silent, I first check whether there was anything to write, and go from the start of the chain: the external API's response, the created jobs, then the entry. Had I started with the code, I would have reread several files instead of one line.

## What else was in that log

Nearby were an `Authorization` header with a Jira token and issues from a work board. TRACE writes everything. So I never publish raw logs of this level, and the examples in these posts use made-up data.

## The call moves

The investigation showed that the plan had put the call in the wrong place. The dispatcher knows only what it was told about the next job, while the function builds the full payload. Logging in the dispatcher would have meant dragging the payload across layers.

A helper appeared in `uveon/functions/base.py`, and each of the five functions calls it before finishing:

```python
next_jobs = [build_fetch_issue_job(ctx, issue) for issue in issues]
log_next_payloads(ctx, "search_jql", next_jobs)
await function_done(ctx, ...)
```

The call was removed from the dispatcher, or entries would have been doubled.

The contract version stayed at 4.12. The event name, fields, and conditions are the same, and a consumer doesn't care where it is written from.

## What the reversal cost

I corrected the plan and the data description, rewrote sixteen tests for the new location, and ran them again. I didn't delete any. I think reversals like this are where specs pay off: you can see which tests change because of the decision and which simply get in the way of finishing.

<!-- lang:he -->

הפיצ'ר [עם השורה בלוג](/he/blog/dev/sdd-04-spec-for-one-log-line/) עלה, ו-747 בדיקות ירוקות. אני מפעיל TRACE, מאתחל את הפוד ושולח לבוט פקודה עם JQL. ב-`journalctl` אין אפילו `function_next_payload` אחד.

המחשבה הראשונה: הקוד החדש לא הגיע לקונטיינר.

## החיפוש

**הקונטיינר.** אני נכנס פנימה: הפונקציה במקום, ובקריאה ידנית היא כותבת את האירוע כמו שצריך. הבנייה לא אשמה.

**שרשרת המשימות.** אני מחפש לפי `root_job_id` של הבקשה שלי. יש משימת `search_jql` אחת ואפס משימות בת. הפונקציה רצה ולא יצרה כלום.

**התשובה של Jira.** היא באותו לוג:

```text
event: jira_search_result
  status: 200
  total: 0
  issues: []
```

הפילטר ריק. אין משימות, ולפי דרישה FR-007 רשימה ריקה לא יוצרת אירוע. הכול עבד נכון.

מרגיז שהייתה לי בדיקה לרשימה ריקה. המפרט זכר את זה, אני לא.

עכשיו כשיש שקט בלוג אני בודק קודם אם היה מה לכתוב, והולך מתחילת השרשרת: תשובת ה-API החיצוני, המשימות שנוצרו, ואז הרשומה. אם הייתי מתחיל מהקוד, הייתי קורא שוב כמה קבצים במקום שורה אחת.

## מה עוד היה בלוג הזה

ליד היו כותרת `Authorization` עם טוקן של Jira ומשימות מלוח עבודה אמיתי. TRACE כותב הכול. לכן אני לא מפרסם לוגים גולמיים ברמה הזאת בשום מקום, והדוגמאות בפוסטים הן עם נתונים מומצאים.

## הקריאה עוברת מקום

בזמן החקירה התברר שהתוכנית טעתה במקום הקריאה. ה-dispatcher יודע על המשימה הבאה רק מה שמסרו לו, ואת ה-payload המלא בונה הפונקציה. כדי לכתוב ללוג ב-dispatcher היה צריך לגרור את ה-payload בין השכבות.

ב-`uveon/functions/base.py` נוספה פונקציית עזר, וכל אחת מחמש הפונקציות קוראת לה לפני הסיום:

```python
next_jobs = [build_fetch_issue_job(ctx, issue) for issue in issues]
log_next_payloads(ctx, "search_jql", next_jobs)
await function_done(ctx, ...)
```

מה-dispatcher הקריאה הוסרה, אחרת הרשומות היו מוכפלות.

גרסת החוזה נשארה 4.12. שם האירוע, השדות והתנאים אותו דבר, ולצרכן לא משנה מאיפה הוא נכתב.

## כמה עלה השינוי

תיקנתי את התוכנית ואת תיאור הנתונים, כתבתי מחדש שש עשרה בדיקות למקום החדש והרצתי אותן שוב. לא מחקתי אף אחת. לדעתי בשינויים כאלה המפרטים מחזירים את ההשקעה: רואים אילו בדיקות משתנות בגלל ההחלטה ואילו סתם מפריעות לסיים.
