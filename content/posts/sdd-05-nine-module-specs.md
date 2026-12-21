---
slug: sdd-05-nine-module-specs
view: dev
date: 2026-05-26
tags: ["spec-driven-dev", "ai-agents"]
series: sdd-live
part: 5
translations:
  ru:
    title: "Спека как единица работы: раскладываем систему на 9 модульных спек"
    excerpt: "Одна сессия — девять спек и 241 новое требование. Зачем описывать весь проект модуль за модулем и что это даёт на практике."
  en:
    title: "A spec as a unit of work: splitting the system into 9 module specs"
    excerpt: "One session — nine specs and 241 new requirements. Why describe the whole project module by module, and what that buys in practice."
  he:
    title: "מפרט כיחידת עבודה: מפרקים את המערכת ל-9 מפרטי מודול"
    excerpt: "סשן אחד — תשעה מפרטים ו-241 דרישות חדשות. למה לתאר את כל הפרויקט מודול אחרי מודול ומה זה נותן בפועל."
---

<!-- lang:ru -->

## Триггер: SRS есть, а толку нет

В проекте давно лежал корпус `docs/SRS/` — `SRS-00`…`SRS-09`, по документу на модуль. Он описывает систему так, как она **задумывалась**, и никто не обновлял его вместе с кодом. Через год он расходится с реальностью в мелочах.

Гипотеза после спеки на одну строчку: если каждая спека модуля ссылается на свой SRS-раздел и на контракты, SRS становится источником требований, а спека — его проверяемым уточнением.

## Что получилось за одну сессию

| Модуль | SRS | FR | Артефакты |
| --- | --- | --- | --- |
| `003-pod-infrastructure` | SRS-01 | 26 | spec + чек-лист |
| `004-instance-config` | SRS-02 | 24 | spec + чек-лист |
| `005-job-broker` | SRS-03 | 21 | spec + чек-лист |
| `006-worker-runtime` | SRS-04 | 25 | spec + чек-лист |
| `007-agent-functions` | SRS-05 | 32 | spec + чек-лист |
| `008-provider-adapters` | SRS-06 | 32 | spec + чек-лист |
| `009-cron-scheduler` | SRS-07 | 23 | spec + чек-лист |
| `010-observability-testbed` | SRS-08 | 27 | spec + чек-лист |
| `011-docs-standard` | SRS-09 | 31 | spec + чек-лист |

Девять модулей — **241 требование**. Вместе с `001` (46 FR) и `002` (18 FR) — **305 функциональных требований в 11 спеках**.

## Принципы нарезки

**По модулям SRS, а не по слоям.** Слои (база, API, DAO) меняются от задачи к задаче, а модуль с собственными обязанностями стабилен годами: брокер заданий не знает про провайдеров, провайдеры — про cron.

**Один SRS на модуль.** Спека ссылается на конкретный SRS-раздел, а не на весь корпус: в документе целиком агент не найдёт нужную строчку и начнёт выдумывать.

**Контракты — арбитр.** Форматы сообщений и событий в спеке не пересказываются — только ссылка на `docs/CONTRACTS.md`.

## Честный статус

У всех девяти модулей есть только `spec.md` и `checklists/requirements.md` со `Status: Draft`. Ни плана, ни research, ни задач. Это осознанная остановка: волна нужна была, чтобы получить карту требований целиком. План модуля, над которым ещё не начал работать, устареет раньше, чем понадобится.

## Что даёт корпус

1. **Любой порядок работы.** Можно начать с `006-worker-runtime` — границы уже есть.
2. **Видимые дубли.** Два модуля описывают одну и ту же валидацию входящего сообщения — корпус заставляет решить, общий это модуль или два разных контракта.
3. **Видимые противоречия.** `004-instance-config` и `006-worker-runtime` по-разному отвечали, «кто знает про инстанс».

---

[← Пост 4: спека на одну строчку](/ru/blog/dev/sdd-04-spec-for-one-log-line/) · [Пост 6: пост-мортем по волне →](/ru/blog/dev/sdd-06-spec-wave-postmortem/)

<!-- lang:en -->

## The trigger: SRS exists, but it does not help

The project had long had a `docs/SRS/` corpus — `SRS-00`…`SRS-09`, one document per module. It describes the system the way it was **designed to be**, and nobody kept it in sync with the code. A year later it diverges from reality in details.

The hypothesis after the one-line spec: if every module spec references its SRS section and the contracts, SRS becomes the source of requirements and the spec its verifiable refinement.

## What came out of one session

| Module | SRS | FR | Artefacts |
| --- | --- | --- | --- |
| `003-pod-infrastructure` | SRS-01 | 26 | spec + checklist |
| `004-instance-config` | SRS-02 | 24 | spec + checklist |
| `005-job-broker` | SRS-03 | 21 | spec + checklist |
| `006-worker-runtime` | SRS-04 | 25 | spec + checklist |
| `007-agent-functions` | SRS-05 | 32 | spec + checklist |
| `008-provider-adapters` | SRS-06 | 32 | spec + checklist |
| `009-cron-scheduler` | SRS-07 | 23 | spec + checklist |
| `010-observability-testbed` | SRS-08 | 27 | spec + checklist |
| `011-docs-standard` | SRS-09 | 31 | spec + checklist |

Nine modules — **241 requirements**. Together with `001` (46 FR) and `002` (18 FR) — **305 functional requirements across 11 specs**.

## Slicing principles

**By SRS module, not by layer.** Layers (database, API, DAO) change from task to task, while a module with its own responsibilities stays stable for years: the job broker knows nothing about providers, providers know nothing about cron.

**One SRS per module.** A spec references a concrete SRS section, not the whole corpus: in a whole document the agent will not find the right line and will start inventing.

**Contracts are the arbiter.** Message and event formats are not retold in the spec — only referenced via `docs/CONTRACTS.md`.

## The honest status

All nine modules have only `spec.md` and `checklists/requirements.md` with `Status: Draft`. No plan, no research, no tasks. That is a deliberate stop: the wave was meant to produce the full requirements map. A plan for a module you have not started on goes stale before you need it.

## What the corpus buys

1. **Any order of work.** You can start with `006-worker-runtime` — boundaries are already there.
2. **Visible duplicates.** Two modules describe the same incoming message validation — the corpus forces a decision: a shared module or two different contracts.
3. **Visible contradictions.** `004-instance-config` and `006-worker-runtime` answered "who knows about the instance" differently.

---

[← Post 4: a spec for one line](/en/blog/dev/sdd-04-spec-for-one-log-line/) · [Post 6: post-mortem on the wave →](/en/blog/dev/sdd-06-spec-wave-postmortem/)

<!-- lang:he -->

## הטריגר: SRS קיים, אבל לא עוזר

בפרויקט ישב מזמן קורפוס `docs/SRS/` — `SRS-00`…`SRS-09`, מסמך לכל מודול. הוא מתאר את המערכת כמו שהיא **תוכננה להיות**, ואף אחד לא עדכן אותו יחד עם הקוד. אחרי שנה הוא סותר את המציאות בפרטים קטנים.

ההשערה אחרי המפרט לשורה אחת: אם כל מפרט מודול מפנה לסעיף ה-SRS שלו ולחוזים, ה-SRS הופך למקור הדרישות והמפרט — לדיוק שלו שאפשר לבדוק.

## מה יצא מסשן אחד

| מודול | SRS | FR | ארטיפקטים |
| --- | --- | --- | --- |
| `003-pod-infrastructure` | SRS-01 | 26 | spec + צ'ק-ליסט |
| `004-instance-config` | SRS-02 | 24 | spec + צ'ק-ליסט |
| `005-job-broker` | SRS-03 | 21 | spec + צ'ק-ליסט |
| `006-worker-runtime` | SRS-04 | 25 | spec + צ'ק-ליסט |
| `007-agent-functions` | SRS-05 | 32 | spec + צ'ק-ליסט |
| `008-provider-adapters` | SRS-06 | 32 | spec + צ'ק-ליסט |
| `009-cron-scheduler` | SRS-07 | 23 | spec + צ'ק-ליסט |
| `010-observability-testbed` | SRS-08 | 27 | spec + צ'ק-ליסט |
| `011-docs-standard` | SRS-09 | 31 | spec + צ'ק-ליסט |

תשעה מודולים — **241 דרישות**. יחד עם `001` (46 FR) ו-`002` (18 FR) — **305 דרישות פונקציונליות ב-11 מפרטים**.

## עקרונות החיתוך

**לפי מודול SRS, לא לפי שכבה.** שכבות (מסד נתונים, API, DAO) משתנות ממשימה למשימה, ומודול עם אחריות משלו יציב לשנים: ה-job broker לא יודע על ספקים, והספקים לא יודעים על cron.

**SRS אחד לכל מודול.** מפרט מפנה לסעיף SRS מסוים, לא לכל הקורפוס: במסמך שלם הסוכן לא ימצא את השורה הנכונה ויתחיל להמציא.

**חוזים הם הבורר.** פורמטים של הודעות ואירועים לא מתוארים שוב במפרט — רק הפניה ל-`docs/CONTRACTS.md`.

## הסטטוס האמיתי

לכל תשעת המודולים יש רק `spec.md` ו-`checklists/requirements.md` עם `Status: Draft`. אין תוכנית, אין research, אין משימות. זו עצירה מכוונת: הגל נועד לתת מפת דרישות מלאה. תוכנית למודול שעוד לא התחלתי לעבוד עליו תתיישן לפני שתידרש.

## מה הקורפוס נותן

1. **כל סדר עבודה.** אפשר להתחיל מ-`006-worker-runtime` — הגבולות כבר שם.
2. **כפילויות גלויות.** שני מודולים מתארים את אותה ולידציה של הודעה נכנסת — הקורפוס מכריח להחליט: מודול משותף או שני חוזים שונים.
3. **סתירות גלויות.** `004-instance-config` ו-`006-worker-runtime` ענו אחרת על "מי יודע על ה-instance".

---

[← פוסט 4: מפרט לשורה אחת](/he/blog/dev/sdd-04-spec-for-one-log-line/) · [פוסט 6: פוסט-מורטם על הגל →](/he/blog/dev/sdd-06-spec-wave-postmortem/)
