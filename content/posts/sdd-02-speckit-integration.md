---
slug: sdd-02-speckit-integration
view: dev
date: 2026-04-22
tags: ["spec-driven-dev", "ai-agents"]
series: sdd-live
part: 2
translations:
  ru:
    title: "Вживляем speckit в существующий проект"
    excerpt: "Spec-driven development — не только для новых проектов. Как поставить speckit в живой репозиторий с историей, контрактами и работающим продом."
  en:
    title: "Plugging speckit into an existing project"
    excerpt: "Spec-driven development is not only for greenfield projects. How to put speckit into a live repository with history, contracts and a running production."
  he:
    title: "משתילים את speckit בפרויקט קיים"
    excerpt: "Spec-driven development הוא לא רק לפרויקטים חדשים. איך מכניסים speckit למאגר חי שיש בו history, חוזים ופרודקשן שעובד."
---

<!-- lang:ru -->

## Почему не переписать с нуля

Первая мысль, когда проект начинает разваливаться, — переписать. В моём случае это было бы ошибкой: проект **работает в проде** и приносит пользу каждый день, а каждый странный костыль в нём — ответ на реальный инцидент. К тому же rewrite не чинит процесс: при прежних правилах новый проект через полгода развалится так же.

Spec-driven development — про правила, а не про чистый лист. Поэтому я не переписывал проект, а вживил в него инструмент.

## `specify init` в живой репозиторий

Установка speckit занимает минуту и ничего не ломает: она добавляет в корень каталог `.specify/` с конституцией, шаблонами и скриптами.

Каждая фича живёт в своём каталоге `specs/<NNN>-<slug>/` с одним и тем же набором артефактов — спека, чек-лист, план, research, задачи, контракты. Ничего специфического для зелёного поля: это работает и в проекте, которому четыре года.

## У проекта уже был источник истины

У `uveonbot` уже существовал `docs/CONTRACTS.md` — форматы событий и сообщений между компонентами. Два источника истины через месяц начнут противоречить друг другу, если не назначить главного.

Конституция проекта объявила контракты арбитром внешнего поведения. Спека описывает *что* и *зачем*, контракт — *как это выглядит на проводе*. Чтобы изменить внешнее поведение, сначала меняется контракт.

## Нумерация фич

Номера в `specs/` — не косметика: по ним строятся ссылки и сортировка. `001-control-plane-config` — модуль управления, первый распланированный до задач; `002-next-payload-trace` — та самая «фича со строчкой в лог», на которой построена серия. Номер выдаётся один раз, отменённые каталоги не переиспользуются. Скучно — и поэтому работает.

## Спеки — тоже артефакты

Самая обидная ошибка — считать `specs/` «документацией рядом». Спека меняется вместе с кодом и живёт в git по тем же правилам: отдельный коммит, ревью диффа.

Пока я пишу этот пост, девять каталогов `specs/003…011` лежат в рабочем дереве неотслеживаемыми. Такую спеку нельзя ревьюить, на неё нельзя сослаться из кода, агент не найдёт её в истории. Поэтому в [пост-мортеме серии](/ru/blog/dev/sdd-12-converge-and-series-postmortem/) их коммит — отдельный action item. Spec-driven development ломается не когда плохо пишут спеки, а когда их забывают коммитить.

## Что получилось

| Слой | Отвечает на вопрос |
| --- | --- |
| `.specify/memory/` (конституция) | Как мы вообще работаем? |
| `specs/<NNN>/spec.md` | Что и зачем делаем в этой фиче? |
| `docs/CONTRACTS.md` | Как выглядит внешнее поведение? |
| код и тесты | Как это работает? |

У агента при каждом запросе есть контекст, который не надо пересказывать: конституция и спека лежат в репозитории, а не в моей голове.

---

[← Пост 1: зачем проекту конституция](/ru/blog/dev/sdd-01-constitution-and-specs/) · [Пост 3: `/speckit.constitution` →](/ru/blog/dev/sdd-03-constitution-five-principles/)

<!-- lang:en -->

## Why not rewrite from scratch

The first thought when a project starts falling apart is to rewrite it. In my case that would have been a mistake: the project **runs in production** and delivers value every day, and every strange workaround in it answers a real incident. Besides, a rewrite does not fix the process: with the same rules, the new project falls apart the same way in six months.

Spec-driven development is about rules, not a clean slate. So I did not rewrite the project — I grafted a tool into it.

## `specify init` into a live repository

Installing speckit takes a minute and breaks nothing: it adds a `.specify/` directory with the constitution, templates and scripts.

Every feature lives in its own `specs/<NNN>-<slug>/` directory with the same set of artefacts — spec, checklist, plan, research, tasks, contracts. Nothing greenfield-specific: it works in a four-year-old project.

## The project already had a source of truth

`uveonbot` already had `docs/CONTRACTS.md` — the formats of events and messages between components. Two sources of truth will contradict each other within a month unless one is put in charge.

The project constitution declared contracts the arbiter of external behaviour. The spec describes *what* and *why*, the contract describes *how it looks on the wire*. To change external behaviour, the contract changes first.

## Feature numbering

Numbers in `specs/` are not cosmetic: links and sorting depend on them. `001-control-plane-config` is the control module, the first one planned down to tasks; `002-next-payload-trace` is the "one line in the log" feature the series is built on. A number is assigned once, and cancelled directories are never reused. Boring — and that is why it works.

## Specs are artefacts too

The most annoying mistake is treating `specs/` as "documentation on the side". A spec changes together with the code and lives in git by the same rules: its own commit, a reviewed diff.

As I write this post, nine `specs/003…011` directories sit untracked in my working tree. Such a spec cannot be reviewed or referenced from code, and the agent will not find it in history. That is why committing them is a separate action item in the [series post-mortem](/en/blog/dev/sdd-12-converge-and-series-postmortem/). Spec-driven development breaks not when specs are written badly, but when they are forgotten in the working tree.

## What came out of it

| Layer | Answers the question |
| --- | --- |
| `.specify/memory/` (constitution) | How do we work at all? |
| `specs/<NNN>/spec.md` | What and why are we doing in this feature? |
| `docs/CONTRACTS.md` | What does external behaviour look like? |
| code and tests | How does it actually work? |

On every request the agent has context that needs no re-explaining: the constitution and the spec live in the repository, not in my head.

---

[← Post 1: why a project needs a constitution](/en/blog/dev/sdd-01-constitution-and-specs/) · [Post 3: `/speckit.constitution` →](/en/blog/dev/sdd-03-constitution-five-principles/)

<!-- lang:he -->

## למה לא לכתוב מאפס

המחשבה הראשונה כשפרויקט מתחיל להתפרק היא לשכתב אותו. אצלי זו הייתה טעות: הפרויקט **עובד בפרודקשן** ומביא תועלת כל יום, וכל workaround מוזר בו הוא תשובה לאירוע אמיתי. חוץ מזה, שכתוב לא מתקן את התהליך: עם אותם כללים, הפרויקט החדש יתפרק באותה צורה בעוד חצי שנה.

Spec-driven development עוסק בכללים, לא בדף חלק. לכן לא שכתבתי את הפרויקט — השתלתי בו כלי.

## `specify init` במאגר חי

התקנת speckit לוקחת דקה ולא שוברת כלום: היא מוסיפה תיקיית `.specify/` עם החוקה, תבניות וסקריפטים.

כל פיצ'ר חי בתיקייה משלו `specs/<NNN>-<slug>/` עם אותה קבוצת ארטיפקטים — מפרט, צ'ק-ליסט, תוכנית, research, משימות, חוזים. אין כאן שום דבר ייחודי לפרויקט חדש: זה עובד גם בפרויקט בן ארבע שנים.

## כבר היה מקור אמת

ל-`uveonbot` כבר היה `docs/CONTRACTS.md` — הפורמטים של אירועים והודעות בין רכיבים. שני מקורות אמת יסתרו זה את זה תוך חודש, אם לא קובעים מי מהם הראשי.

חוקת הפרויקט קבעה שהחוזים הם הבורר בכל הנוגע להתנהגות חיצונית. המפרט מתאר *מה* ו*למה*, החוזה — *איך זה נראה על החוט*. כדי לשנות התנהגות חיצונית, קודם משנים את החוזה.

## מספור פיצ'רים

המספרים ב-`specs/` הם לא קוסמטיקה: עליהם נשענים קישורים ומיון. `001-control-plane-config` הוא מודול הבקרה, הראשון שתוכנן עד רמת המשימות; `002-next-payload-trace` הוא פיצ'ר "שורה אחת בלוג" שעליו בנויה הסדרה. מספר מוקצה פעם אחת, ותיקיות של פיצ'רים מבוטלים לא ממוחזרות. משעמם — ולכן זה עובד.

## מפרטים הם גם ארטיפקטים

הטעות המעצבנת ביותר היא להתייחס ל-`specs/` כ"דוקומנטציה בצד". מפרט משתנה יחד עם הקוד וחי ב-git לפי אותם כללים: commit משלו, diff שעובר review.

בזמן שאני כותב את הפוסט, תשע תיקיות `specs/003…011` יושבות בעץ העבודה בלי מעקב. מפרט כזה אי אפשר לבדוק ב-review או לקשר אליו מהקוד, והסוכן לא ימצא אותו בהיסטוריה. לכן ה-commit שלהן הוא סעיף פעולה נפרד ב[פוסט-מורטם של הסדרה](/he/blog/dev/sdd-12-converge-and-series-postmortem/). Spec-driven development נשבר לא כשכותבים מפרטים גרועים, אלא כששוכחים אותם בעץ העבודה.

## מה יצא מזה

| שכבה | עונה על השאלה |
| --- | --- |
| `.specify/memory/` (חוקה) | איך אנחנו בכלל עובדים? |
| `specs/<NNN>/spec.md` | מה ולמה אנחנו עושים בפיצ'ר הזה? |
| `docs/CONTRACTS.md` | איך נראית ההתנהגות החיצונית? |
| קוד וטסטים | איך זה באמת עובד? |

בכל בקשה יש לסוכן הקשר שלא צריך להסביר מחדש: החוקה והמפרט נמצאים במאגר, לא בראש שלי.

---

[← פוסט 1: למה פרויקט צריך חוקה](/he/blog/dev/sdd-01-constitution-and-specs/) · [פוסט 3: `/speckit.constitution` →](/he/blog/dev/sdd-03-constitution-five-principles/)
