---
slug: sdd-07-plan-research-contract
view: dev
date: 2026-06-18
tags: ["spec-driven-dev", "ai-agents"]
series: sdd-live
part: 7
translations:
  ru:
    title: "/speckit.plan: research, data-model и контракт до кода"
    excerpt: "План фичи как четыре документа: research, data-model, контракт события и quickstart. И главная развилка — где эмитить событие."
  en:
    title: "/speckit.plan: research, data-model and the contract before code"
    excerpt: "A feature plan as four documents: research, data-model, event contract and quickstart. And the main choice — where to emit the event."
  he:
    title: "/speckit.plan: research, data-model וחוזה לפני הקוד"
    excerpt: "תוכנית פיצ'ר כארבעה מסמכים: research, data-model, חוזה האירוע ו-quickstart. והפיצול המרכזי — מאיפה לפלוט את האירוע."
---

<!-- lang:ru -->

## Спека отвечает «что», план — «как»

После `/speckit.specify` у фичи восемнадцать требований и ни одного решения о коде. `/speckit.plan` выдаёт четыре документа.

## `research.md`: как уже сделано у нас

Не «как правильно вообще», а «как у нас уже работает»: где воркер логирует `function_payload`, что лежит в контексте задания (`ctx`), откуда взять `root_job_id` — идентификатор корневого задания каскада. Последнее оказалось ключевым: без него по логу не восстановить, какие задания относятся к одной цепочке.

Второй вывод: INFO и DEBUG включены всегда, TRACE включается руками на время расследования. Значит, дорогая сериализация payload допустима только на TRACE — иначе фича тормозит все инсталляции.

## `data-model.md`: одно событие и его поля

Событие `function_next_payload`:

| Поле | Тип | Смысл |
| --- | --- | --- |
| `next_function` | string | имя функции, выбранной следующим шагом |
| `next_job_id` | string | идентификатор созданного задания |
| `payload` | object | полный payload задания, без усечения |
| `dedupe_key` | string? | условное: только когда задание дедуплицируется |
| `dedupe_ttl_s` | int? | условное: TTL дедупликации, если он был |
| `level` | string | всегда `TRACE` |

Если дедупликации не было, `dedupe_key` отсутствует, а не равен `null`: «поля нет» и «поле пустое» — разный смысл. А `payload` пишется целиком, без маскировки: именно в нём причина, почему функция выбрала это задание. Риск компенсируем политикой: TRACE не включается постоянно, его выводы не выкладываются.

## Главная развилка: где эмитить

План заставил выбрать явно. Вариант первый — **в диспетчере** (`Dispatcher.dispatch`): он знает всё про каскад, одно место, легко тестировать. Вариант второй — **в каждой из пяти функций** перед сообщением о завершении.

План выбрал диспетчер: одна точка эмиссии — меньше шансов забыть. В [посте 11](/ru/blog/dev/sdd-11-emission-moves-to-functions/) это решение придётся развернуть, но выбор и его обоснование записаны — через полгода видно, почему код устроен так.

## Контракт v4.12 и `quickstart.md`

По принципу I изменение внешнего поведения сначала фиксируется в контракте: появляется `contracts/function-next-payload.md`, а `docs/CONTRACTS.md` поднимается до **v4.12** — до первой строчки кода.

```text
### function_next_payload  (added in 4.12)

Пример:
  {
    "event": "function_next_payload",
    "next_function": "fetch_jira_issue",
    "next_job_id": "4f1c9a24-...",
    "payload": { "issue_key": "PROJ-1042", "fields": ["summary", "status"] },
    "level": "TRACE"
  }

Событие аддитивное: потребители, не знающие о нём, игнорируют его.
```

Поля вымышленные намеренно: в реальных TRACE-логах светятся токены. Последний артефакт, `quickstart.md`, — пять строк для человека: «включи TRACE, выполни запрос, найди строку в `journalctl`». Через месяц они сэкономят полчаса поисков.

---

[← Пост 6: пост-мортем по волне](/ru/blog/dev/sdd-06-spec-wave-postmortem/) · [Пост 8: `/speckit.tasks` →](/ru/blog/dev/sdd-08-tasks-and-tdd/)

<!-- lang:en -->

## The spec answers "what", the plan answers "how"

After `/speckit.specify` a feature has eighteen requirements and not a single decision about code. `/speckit.plan` produces four documents.

## `research.md`: how we already do it

Not "how it should be done in general", but "how it already works for us": where the worker logs `function_payload`, what the job context (`ctx`) holds, where to get `root_job_id` — the identifier of the cascade's root job. That last one turned out to be key: without it the log cannot tell which jobs belong to one chain.

Second finding: INFO and DEBUG are always on, TRACE is switched on by hand for an investigation. So expensive payload serialization is acceptable on TRACE only — otherwise the feature slows down every installation.

## `data-model.md`: one event and its fields

The event `function_next_payload`:

| Field | Type | Meaning |
| --- | --- | --- |
| `next_function` | string | name of the function picked as the next step |
| `next_job_id` | string | identifier of the created job |
| `payload` | object | full job payload, without truncation |
| `dedupe_key` | string? | conditional: only when the job is deduplicated |
| `dedupe_ttl_s` | int? | conditional: dedupe TTL, if there was one |
| `level` | string | always `TRACE` |

If there was no deduplication, `dedupe_key` is absent rather than `null`: "no field" and "empty field" mean different things. And `payload` is written in full, unmasked: it holds the reason the function picked this job. We offset the risk with policy: TRACE is never on permanently and its output is never published.

## The main choice: where to emit

The plan forced an explicit choice. Option one — **in the dispatcher** (`Dispatcher.dispatch`): it knows everything about the cascade, one place, easy to test. Option two — **in each of the five functions** before it reports completion.

The plan chose the dispatcher: one emission point means fewer chances to forget. In [post 11](/en/blog/dev/sdd-11-emission-moves-to-functions/) that decision gets reversed, but the choice and its reasoning are on record — in six months you can see why the code is shaped this way.

## Contract v4.12 and `quickstart.md`

By principle I, a change to external behavior is recorded in the contract first: `contracts/function-next-payload.md` appears, and `docs/CONTRACTS.md` is bumped to **v4.12** — before the first line of code.

```text
### function_next_payload  (added in 4.12)

Example:
  {
    "event": "function_next_payload",
    "next_function": "fetch_jira_issue",
    "next_job_id": "4f1c9a24-...",
    "payload": { "issue_key": "PROJ-1042", "fields": ["summary", "status"] },
    "level": "TRACE"
  }

Additive event: consumers unaware of it ignore it.
```

The fields are fictional on purpose: real TRACE logs leak tokens. The last artifact, `quickstart.md`, is five lines for a human: "turn on TRACE, run the request, find the line in `journalctl`". A month later they save half an hour of searching.

---

[← Post 6: post-mortem on the wave](/en/blog/dev/sdd-06-spec-wave-postmortem/) · [Post 8: `/speckit.tasks` →](/en/blog/dev/sdd-08-tasks-and-tdd/)

<!-- lang:he -->

## המפרט עונה "מה", התוכנית — "איך"

אחרי `/speckit.specify` יש לפיצ'ר שמונה-עשרה דרישות ואף לא החלטה אחת על הקוד. `/speckit.plan` מפיק ארבעה מסמכים.

## `research.md`: איך זה כבר עשוי אצלנו

לא "איך נכון לעשות בכלל", אלא "איך זה כבר עובד אצלנו": איפה ה-worker כותב את `function_payload`, מה יש בהקשר של המשימה (`ctx`), ומאיפה לוקחים את `root_job_id` — המזהה של משימת השורש במפל. האחרון התברר כמפתח: בלעדיו אי אפשר לדעת מהלוג אילו משימות שייכות לאותה שרשרת.

מסקנה שנייה: INFO ו-DEBUG דלוקים תמיד, ואת TRACE מדליקים ידנית לזמן חקירה. לכן סריאליזציה יקרה של ה-payload מותרת רק ב-TRACE — אחרת הפיצ'ר מאט את כל ההתקנות.

## `data-model.md`: אירוע אחד והשדות שלו

האירוע `function_next_payload`:

| שדה | סוג | משמעות |
| --- | --- | --- |
| `next_function` | string | שם הפונקציה שנבחרה כצעד הבא |
| `next_job_id` | string | מזהה המשימה שנוצרה |
| `payload` | object | ה-payload המלא של המשימה, בלי קיצור |
| `dedupe_key` | string? | מותנה: רק כשהמשימה עוברת deduplication |
| `dedupe_ttl_s` | int? | מותנה: TTL של ה-dedupe, אם היה |
| `level` | string | תמיד `TRACE` |

אם לא היה deduplication, השדה `dedupe_key` פשוט לא קיים, ולא שווה ל-`null`: "אין שדה" ו"שדה ריק" הם דברים שונים. ואת ה-`payload` כותבים במלואו, בלי מיסוך: בו נמצאת הסיבה שהפונקציה בחרה דווקא במשימה הזאת. את הסיכון מאזנים במדיניות: TRACE לא דלוק דרך קבע, והפלט שלו לא מתפרסם.

## הפיצול המרכזי: מאיפה לפלוט

התוכנית הכריחה בחירה מפורשת. אפשרות ראשונה — **ב-dispatcher** (`Dispatcher.dispatch`): הוא יודע הכול על המפל, מקום אחד, קל לבדוק. אפשרות שנייה — **בכל אחת מחמש הפונקציות**, לפני שהיא מדווחת על סיום.

התוכנית בחרה ב-dispatcher: נקודת פליטה אחת — פחות סיכוי לשכוח. ב[פוסט 11](/he/blog/dev/sdd-11-emission-moves-to-functions/) ההחלטה הזאת תתהפך, אבל הבחירה והנימוק רשומים — בעוד חצי שנה רואים למה הקוד בנוי כך.

## חוזה v4.12 ו-`quickstart.md`

לפי עיקרון I, שינוי בהתנהגות חיצונית נרשם קודם בחוזה: נוצר `contracts/function-next-payload.md`, ו-`docs/CONTRACTS.md` עולה ל-**v4.12** — לפני שורת הקוד הראשונה.

```text
### function_next_payload  (added in 4.12)

Example:
  {
    "event": "function_next_payload",
    "next_function": "fetch_jira_issue",
    "next_job_id": "4f1c9a24-...",
    "payload": { "issue_key": "PROJ-1042", "fields": ["summary", "status"] },
    "level": "TRACE"
  }

Additive event: consumers unaware of it ignore it.
```

השדות בדויים בכוונה: בלוגי TRACE אמיתיים מופיעים טוקנים. הארטיפקט האחרון, `quickstart.md`, הוא חמש שורות לאדם: "הדלק TRACE, הרץ את הבקשה, מצא את השורה ב-`journalctl`". בעוד חודש הן יחסכו חצי שעה של חיפושים.

---

[← פוסט 6: פוסט-מורטם על הגל](/he/blog/dev/sdd-06-spec-wave-postmortem/) · [פוסט 8: `/speckit.tasks` →](/he/blog/dev/sdd-08-tasks-and-tdd/)
