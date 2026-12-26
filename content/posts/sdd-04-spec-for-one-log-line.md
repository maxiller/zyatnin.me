---
slug: sdd-04-spec-for-one-log-line
view: dev
date: 2026-05-14
updated: 2026-12-26
tags: ["spec-driven-dev", "ai-agents"]
series: sdd-live
part: 2
translations:
  ru:
    title: "18 требований на одну строчку в логе"
    excerpt: "Полный цикл speckit на маленькой фиче: какие требования всплыли, что решил план, зачем тесты до кода и какую дыру нашла сверка документов."
  en:
    title: "18 requirements for one log line"
    excerpt: "The full speckit cycle on a small feature: what requirements surfaced, what the plan decided, why tests came before code, and what gap the document check found."
  he:
    title: "18 דרישות לשורה אחת בלוג"
    excerpt: "מחזור speckit מלא על פיצ'ר קטן: אילו דרישות צפו, מה החליטה התוכנית, למה הבדיקות לפני הקוד ואיזה חור מצאה הצלבת המסמכים."
---

<!-- lang:ru -->

Задача звучала так: «в TRACE-режиме лог должен включать payload следующих заданий». Функции `next_*` решают, что запускать дальше, и хочется видеть, что они выбрали. На вид это один вызов `logger.trace(...)`.

`/speckit.specify` выдал три пользовательских сценария и 18 требований.

## Что всплыло

**FR-005.** Событие пишется для каждого выбранного задания, даже если дедупликация не пустила его в очередь. Лог показывает решения функции.

**FR-007.** Если функция ничего не выбрала, события нет.

**FR-008.** На INFO и DEBUG событие не пишется и ничего не замедляет. Payload сериализуется целиком, это дорого.

**FR-011.** Payload не усекается и не маскируется. Обрезанный бесполезен при расследовании, а полный содержит чужие данные, поэтому TRACE включаем на время и никуда не выкладываем.

**FR-014.** Событие пишется и при успехе, и при ошибке.

Формулировка «лог должен быть информативным» тестом не проверяется. «Каждая запись содержит `next_function`, `next_job_id` и `payload`» проверяется одним `assert`.

## Что решил план

`/speckit.plan` заставил выбрать место для вызова: одно в диспетчере или по одному в каждой из пяти функций. План выбрал диспетчер, потому что одну точку труднее забыть. Решение оказалось неудачным, но причина была записана, и пересмотреть его было легко.

До первой строки кода событие попало в контракт, версия выросла до 4.12:

```json
{
  "event": "function_next_payload",
  "next_function": "fetch_jira_issue",
  "next_job_id": "4f1c9a24-...",
  "payload": { "issue_key": "PROJ-1042", "fields": ["summary", "status"] },
  "level": "TRACE"
}
```

## Задачи: сначала тесты

`/speckit.tasks` разложил план по порядку: контракт и документация, тесты, код, общий прогон. Тесты писались на функцию, которой ещё не было. Среди них единый формат для всех пяти функций, длинный payload без усечения, пустой список заданий.

Без этого порядка я бы вставил вызов, проверил руками на одной функции и через месяц узнал, что в других он не работает.

## Дыра, которую нашёл analyze

`/speckit.analyze` сверяет спеку, план и задачи между собой. Он нашёл, что для ветки с ошибкой из FR-014 нет теста. Ещё спека говорила «при выборе задания», а описание данных «при постановке в очередь». В коде это два разных места.

Я вынес два правила. Запускать сверку до кода: потом любую находку хочется отложить, раз всё и так работает. Серьёзную находку закрывать тестом, а не переписыванием требования.

## Итог

Один коммит на 22 файла: контракт, документация, спека, шестнадцать новых тестов и код. Полный прогон дал 747 пройденных тестов. А в проде события [не оказалось](/ru/blog/dev/sdd-10-empty-event-investigation/).

<!-- lang:en -->

The task was: "in TRACE mode the log should include the payload of the next jobs." The `next_*` functions decide what to run next, and I wanted to see what they chose. It looks like one `logger.trace(...)` call.

`/speckit.specify` produced three user stories and 18 requirements.

## What surfaced

**FR-005.** The event is written for every chosen job, even if deduplication kept it out of the queue. The log shows the function's decisions.

**FR-007.** If the function chose nothing, there is no event.

**FR-008.** At INFO and DEBUG the event isn't written and slows nothing down. The whole payload is serialized, which is expensive.

**FR-011.** The payload is neither truncated nor masked. A truncated one is useless in an investigation, and a full one contains other people's data, so we turn TRACE on temporarily and never publish it.

**FR-014.** The event is written on both success and error.

No test can check "the log should be informative." One `assert` checks "every entry contains `next_function`, `next_job_id`, and `payload`."

## What the plan decided

`/speckit.plan` made me choose where to put the call: once in the dispatcher or once in each of the five functions. The plan chose the dispatcher, because a single point is harder to forget. It turned out to be a poor decision, but the reason was written down, so it was easy to revisit.

Before the first line of code, the event went into the contract, whose version rose to 4.12:

```json
{
  "event": "function_next_payload",
  "next_function": "fetch_jira_issue",
  "next_job_id": "4f1c9a24-...",
  "payload": { "issue_key": "PROJ-1042", "fields": ["summary", "status"] },
  "level": "TRACE"
}
```

## Tasks: tests first

`/speckit.tasks` put the plan in order: contract and documentation, tests, code, a full run. The tests were written for a function that didn't exist yet. They cover a single format for all five functions, a long payload without truncation, and an empty list of jobs.

Without this order, I would have added the call, checked one function by hand, and learned a month later that it didn't work in others.

## The gap analyze found

`/speckit.analyze` compares the spec, the plan, and the tasks. It found that the error branch from FR-014 had no test. Also, the spec said "when a job is chosen" while the data description said "when it is put in the queue." In code, those are two different places.

I took away two rules. Run the check before writing code: afterward you want to postpone every finding because things already work. Close a serious finding with a test, not by rewriting the requirement.

## The result

One commit across 22 files: the contract, documentation, the spec, sixteen new tests, and code. The full run gave 747 passing tests. And in production the event [wasn't there](/en/blog/dev/sdd-10-empty-event-investigation/).

<!-- lang:he -->

המשימה הייתה: «במצב TRACE הלוג צריך לכלול את ה-payload של המשימות הבאות». הפונקציות `next_*` מחליטות מה להריץ הלאה, ורציתי לראות מה הן בחרו. זה נראה כמו קריאה אחת ל-`logger.trace(...)`.

`/speckit.specify` הוציא שלושה תרחישי משתמש ו-18 דרישות.

## מה צף

**FR-005.** האירוע נכתב לכל משימה שנבחרה, גם אם מניעת הכפילויות לא הכניסה אותה לתור. הלוג מראה את ההחלטות של הפונקציה.

**FR-007.** אם הפונקציה לא בחרה כלום, אין אירוע.

**FR-008.** ברמות INFO ו-DEBUG האירוע לא נכתב ולא מאט דבר. ה-payload עובר סריאליזציה מלאה, וזה יקר.

**FR-011.** ה-payload לא נחתך ולא מוסווה. קטוע הוא חסר תועלת בחקירה, ומלא מכיל נתונים של אחרים, לכן מפעילים TRACE זמנית ולא מפרסמים אותו בשום מקום.

**FR-014.** האירוע נכתב גם בהצלחה וגם בשגיאה.

את הניסוח «הלוג צריך להיות אינפורמטיבי» שום בדיקה לא תבדוק. את «כל רשומה מכילה `next_function`, `next_job_id` ו-`payload`» בודק `assert` אחד.

## מה החליטה התוכנית

`/speckit.plan` אילץ אותי לבחור מקום לקריאה: פעם אחת ב-dispatcher או פעם בכל אחת מחמש הפונקציות. התוכנית בחרה ב-dispatcher, כי נקודה אחת קשה יותר לשכוח. ההחלטה התבררה כלא מוצלחת, אבל הסיבה הייתה כתובה והיה קל לבחון אותה מחדש.

לפני שורת הקוד הראשונה האירוע נכנס לחוזה, והגרסה עלתה ל-4.12:

```json
{
  "event": "function_next_payload",
  "next_function": "fetch_jira_issue",
  "next_job_id": "4f1c9a24-...",
  "payload": { "issue_key": "PROJ-1042", "fields": ["summary", "status"] },
  "level": "TRACE"
}
```

## משימות: קודם בדיקות

`/speckit.tasks` סידר את התוכנית: חוזה ותיעוד, בדיקות, קוד, הרצה מלאה. הבדיקות נכתבו לפונקציה שעוד לא הייתה קיימת. בין השאר הן מכסות פורמט אחיד לכל חמש הפונקציות, payload ארוך בלי חיתוך ורשימת משימות ריקה.

בלי הסדר הזה הייתי מוסיף את הקריאה, בודק ידנית פונקציה אחת ומגלה אחרי חודש שבאחרות היא לא עובדת.

## החור ש-analyze מצא

`/speckit.analyze` משווה בין המפרט, התוכנית והמשימות. הוא מצא שלענף השגיאה מ-FR-014 אין בדיקה. בנוסף, המפרט אמר «כשנבחרת משימה», ותיאור הנתונים אמר «כשהיא נכנסת לתור». בקוד אלה שני מקומות שונים.

למדתי שני כללים. להריץ את ההשוואה לפני הקוד: אחר כך רוצים לדחות כל ממצא, כי הכול כבר עובד. ממצא רציני סוגרים בבדיקה ולא בניסוח מחדש של הדרישה.

## התוצאה

קומיט אחד על 22 קבצים: חוזה, תיעוד, מפרט, שש עשרה בדיקות חדשות וקוד. בהרצה המלאה עברו 747 בדיקות. ובפרודקשן האירוע [לא הופיע](/he/blog/dev/sdd-10-empty-event-investigation/).
