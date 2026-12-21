---
slug: sdd-10-empty-event-investigation
view: dev
date: 2026-07-24
tags: ["spec-driven-dev", "containers"]
series: sdd-live
part: 10
translations:
  ru:
    title: "А где мои логи? Прод-расследование пустого события"
    excerpt: "Тесты зелёные, спека соблюдена, а в логах прода события нет. Разбор расследования, в котором оказались правы и код, и спека."
  en:
    title: "Where are my logs? A production investigation of an empty event"
    excerpt: "Green tests, the spec obeyed, and no event in production logs. An investigation in which both the code and the spec turned out to be right."
  he:
    title: "איפה הלוגים שלי? חקירה בפרודקשן של אירוע ריק"
    excerpt: "טסטים ירוקים, המפרט נשמר, ובלוגי הפרודקשן אין אירוע. חקירה שבה גם הקוד וגם המפרט התבררו כצודקים."
---

<!-- lang:ru -->

## Симптом

Фича в проде, 747 тестов зелёные, контракт поднят. Переключаю уровень логирования в конфиге инстанса на `TRACE` (принцип II: уровень — в конфиге, не в коде), перезапускаю под, шлю боту привычную команду с JQL — и в `journalctl` нет ни одного `function_next_payload`.

Первая мысль: «код в контейнер не попал».

## Расследование

**Контейнер.** Внутри `localhost/worker:dev` хелпер на месте; probe из REPL пишет событие в правильном формате. Проблема не в сборке.

**Каскад.** Дальше ищу не код, а данные. По `root_job_id` одного запроса: задание `search_jql` — одно, дочерних — ноль, событий — ноль. Функция отработала, но ничего не породила.

**Jira.** В том же логе — ответ на JQL:

```text
event: jira_search_result
  status: 200
  total: 0
  issues: []
```

Фильтр `59251` пуст. Функция честно вернула `next_jobs: []`, а по FR-007 пустой список — нет события.

| Уровень | Что видно | Что значит |
| --- | --- | --- |
| Контейнер | хелпер на месте, probe пишет | код свежий |
| Каскад | 1 задание, 0 детей | функция отработала |
| Jira | `HTTP 200, total: 0` | данных нет |
| Спека | FR-007: пустой список — нет записи | поведение совпадает с требованием |

## Не баг, а пустые данные

Самый неприятный класс дефектов: всё работает правильно, а выглядит как поломка. Правило: «в логе тишина» не значит «код сломан» — сначала спросите, было ли что логировать. И идите по цепочке от предшественника: ответ внешнего API → построенные задания → эмиссия. Начни я с кода эмиссии — проверил бы больше трёх файлов вместо одной строки в логе Jira.

Обидно другое: тест на пустой результат у меня был (седьмой из [поста 8](/ru/blog/dev/sdd-08-tasks-and-tdd/)). Спека помнила, а я — нет.

## Про безопасность логов

Рядом с полезной строкой в TRACE-логе лежат заголовок `Authorization: Bearer …` с токеном Jira и полный payload задач с реальной боевой доски. С тех пор правило: сырые TRACE-логи не выкладываются никуда — ни в блог, ни в трекер. В серии всё перефразировано, идентификаторы и ключи вымышленные.

Дефекта нет, но остался вопрос, который превратит следующую часть в переделку архитектуры: если функция не породила заданий — должна ли она молчать? Тогда ответ казался очевидным.

---

[← Пост 9: `/speckit.analyze`](/ru/blog/dev/sdd-09-analyze-findings/) · [Пост 11: эмиссия переезжает в функции →](/ru/blog/dev/sdd-11-emission-moves-to-functions/)

<!-- lang:en -->

## The symptom

The feature is in production, 747 tests are green, the contract is bumped. I switch the log level in the instance config to `TRACE` (principle II: the level lives in config, not code), restart the pod, send the bot the usual JQL command — and `journalctl` has not a single `function_next_payload`.

First thought: "the code did not make it into the container".

## The investigation

**Container.** Inside `localhost/worker:dev` the helper is there; a probe from the REPL writes the event in the right format. The build is fine.

**Cascade.** Next I look not at code but at data. By one request's `root_job_id`: one `search_jql` job, zero children, zero events. The function ran but produced nothing.

**Jira.** The same log has the JQL response:

```text
event: jira_search_result
  status: 200
  total: 0
  issues: []
```

Filter `59251` is empty. The function honestly returned `next_jobs: []`, and per FR-007 an empty list means no event.

| Level | What is visible | What it means |
| --- | --- | --- |
| Container | helper present, probe writes | the code is fresh |
| Cascade | 1 job, 0 children | the function ran |
| Jira | `HTTP 200, total: 0` | there is no data |
| Spec | FR-007: empty list — no record | behaviour matches the requirement |

## Not a bug but empty data

The nastiest class of defects: everything works correctly, yet it looks broken. The rule: "silence in the log" does not mean "the code is broken" — first ask whether there was anything to log. And walk the chain from the predecessor: external API response → jobs built from it → emission. Had I started with the emission code, I would have checked more than three files instead of one line in the Jira log.

What stings is that I had a test for the empty result (the seventh one from [post 8](/en/blog/dev/sdd-08-tasks-and-tdd/)). The spec remembered; I did not.

## About log security

Next to the useful line, the TRACE log holds an `Authorization: Bearer …` header with a Jira token and the full payload of tasks from a real production board. Since then the rule: raw TRACE logs are never published — not to a blog, not to a tracker. Everything in this series is paraphrased, identifiers and keys are fictional.

There is no defect, but a question remained that turns the next part into an architecture change: if a function produced no jobs — should it stay silent? Back then the answer seemed obvious.

---

[← Post 9: `/speckit.analyze`](/en/blog/dev/sdd-09-analyze-findings/) · [Post 11: emission moves into the functions →](/en/blog/dev/sdd-11-emission-moves-to-functions/)

<!-- lang:he -->

## הסימפטום

הפיצ'ר בפרודקשן, 747 טסטים ירוקים, החוזה עודכן. אני מעביר את רמת הלוג בקונפיג של ה-instance ל-`TRACE` (עיקרון II: הרמה יושבת בקונפיג, לא בקוד), מפעיל מחדש את הפוד, שולח לבוט את פקודת ה-JQL הרגילה — וב-`journalctl` אין אף `function_next_payload`.

מחשבה ראשונה: "הקוד לא הגיע לקונטיינר".

## החקירה

**הקונטיינר.** בתוך `localhost/worker:dev` ה-helper במקום; probe מה-REPL כותב את האירוע בפורמט הנכון. הבנייה תקינה.

**המפל.** מכאן אני מחפש לא בקוד אלא בנתונים. לפי ה-`root_job_id` של בקשה אחת: משימת `search_jql` אחת, אפס ילדים, אפס אירועים. הפונקציה רצה, אבל לא הולידה כלום.

**Jira.** באותו לוג — התשובה לשאילתת ה-JQL:

```text
event: jira_search_result
  status: 200
  total: 0
  issues: []
```

הפילטר `59251` ריק. הפונקציה החזירה ביושר `next_jobs: []`, ולפי FR-007 רשימה ריקה פירושה שאין אירוע.

| רמה | מה רואים | מה זה אומר |
| --- | --- | --- |
| קונטיינר | ה-helper במקום, probe כותב | הקוד טרי |
| מפל | משימה 1, ילדים 0 | הפונקציה רצה |
| Jira | `HTTP 200, total: 0` | אין נתונים |
| מפרט | FR-007: רשימה ריקה — אין רשומה | ההתנהגות תואמת את הדרישה |

## לא באג אלא נתונים ריקים

הסוג המעצבן ביותר של תקלות: הכול עובד נכון, ובכל זאת נראה שבור. הכלל: "שקט בלוג" לא אומר "הקוד שבור" — קודם בודקים אם בכלל היה מה לתעד. והולכים בשרשרת מהחוליה הקודמת: תשובת ה-API החיצוני ← המשימות שנבנו ממנה ← הפליטה. אילו התחלתי מקוד הפליטה, הייתי בודק יותר משלושה קבצים במקום שורה אחת בלוג של Jira.

מה שצורב: היה לי טסט לתוצאה ריקה (השביעי מ[פוסט 8](/he/blog/dev/sdd-08-tasks-and-tdd/)). המפרט זכר, אני לא.

## על אבטחת לוגים

ליד השורה השימושית, בלוג ה-TRACE יושבים כותרת `Authorization: Bearer …` עם טוקן של Jira ו-payload מלא של משימות מלוח ייצור אמיתי. מאז הכלל: לוגי TRACE גולמיים לא מתפרסמים בשום מקום — לא בבלוג ולא בטרקר. בסדרה הכול מנוסח מחדש, והמזהים והמפתחות בדויים.

פגם אין, אבל נשארה שאלה שהופכת את החלק הבא לשינוי ארכיטקטורה: אם פונקציה לא הולידה משימות — האם היא צריכה לשתוק? אז התשובה נראתה מובנת מאליה.

---

[← פוסט 9: `/speckit.analyze`](/he/blog/dev/sdd-09-analyze-findings/) · [פוסט 11: הפליטה עוברת לפונקציות →](/he/blog/dev/sdd-11-emission-moves-to-functions/)
