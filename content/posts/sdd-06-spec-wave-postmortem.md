---
slug: sdd-06-spec-wave-postmortem
view: dev
date: 2026-06-05
updated: 2026-12-26
tags: ["spec-driven-dev", "ai-agents"]
series: sdd-live
part: 4
translations:
  ru:
    title: "Девять спек за одну сессию: что не сработало"
    excerpt: "Я описал спеками все модули проекта за раз: 241 требование. Что это дало, какие ошибки остались незамеченными и чем закончилась серия о SDD."
  en:
    title: "Nine specs in one session: what didn't work"
    excerpt: "I wrote specs for every module of the project at once: 241 requirements. What that gave me, which mistakes went unnoticed, and how the SDD series ended."
  he:
    title: "תשעה מפרטים בסשן אחד: מה לא עבד"
    excerpt: "כתבתי בבת אחת מפרטים לכל המודולים של הפרויקט: 241 דרישות. מה זה נתן, אילו טעויות לא נראו ואיך הסתיימה הסדרה על SDD."
---

<!-- lang:ru -->

У проекта давно лежал набор документов `docs/SRS/`, по одному на модуль. Он описывал систему так, как она задумывалась, и за год разошёлся с кодом в мелочах. После удачной [спеки на одну строчку](/ru/blog/dev/sdd-04-spec-for-one-log-line/) я решил описать все модули сразу.

За одну сессию вышло девять спек и 241 требование: инфраструктура пода, конфигурация, брокер заданий, воркер, функции, адаптеры провайдеров, планировщик, наблюдаемость, документация.

## Что получилось

Каждая спека ссылается на один раздел SRS, а форматы сообщений не пересказывает и отсылает к `docs/CONTRACTS.md`. Скрипт проверил 83 ссылки, битых не нашлось.

Когда все модули описаны одинаково, видны нестыковки. Два из них описывали одну и ту же проверку входящих сообщений. Ещё два по-разному отвечали, кто знает про инстанс.

Планов и задач для этих модулей я не делал. План устареет раньше, чем до модуля дойдёт работа.

## Что не сработало

- **Линтер жил только в CI.** Локально `markdownlint` не стоял, и мелкие ошибки всплывали после коммита.
- **Указатель застрял.** `.specify/feature.json` продолжал показывать на старую фичу, и команды смотрели не туда.
- **Версия контракта уехала.** Спеки ссылались на 4.11, а параллельная фича подняла контракт до 4.12.
- **Спеки не попали в git.** Девять каталогов остались неотслеживаемыми. Их нельзя ревьюить, и агент не увидит их в истории.

Битые ссылки находит скрипт. Противоречие между двумя спеками я нашёл, только когда прочитал их подряд.

## Чем закончилась серия

`/speckit.converge` в конце сверил код фичи со спекой и расхождений не нашёл. Архитектуру за это время пришлось поменять один раз, когда вызов [переехал из диспетчера в функции](/ru/blog/dev/sdd-10-empty-event-investigation/).

Второй раз я сделал бы по-другому две вещи. Описывал бы модуль перед тем, как за него взяться, а не девять сразу. И проверял бы данные в проде раньше, чем код.

<!-- lang:en -->

The project had long had a set of documents in `docs/SRS/`, one per module. They described the system as it was meant to be, and in a year they had drifted from the code in small ways. After the successful [spec for one line](/en/blog/dev/sdd-04-spec-for-one-log-line/), I decided to describe all modules at once.

One session produced nine specs and 241 requirements: pod infrastructure, configuration, the job broker, the worker, functions, provider adapters, the scheduler, observability, documentation.

## What worked

Each spec refers to one SRS section. It doesn't retell message formats but points to `docs/CONTRACTS.md`. A script checked 83 links and found none broken.

When all modules are described the same way, mismatches become visible. Two of them described the same validation of incoming messages. Two others gave different answers about who knows the instance.

I didn't make plans or tasks for these modules. A plan goes out of date before work on the module starts.

## What didn't work

- **The linter lived only in CI.** `markdownlint` wasn't installed locally, and small mistakes surfaced after the commit.
- **The pointer got stuck.** `.specify/feature.json` still pointed to an old feature, and commands looked in the wrong place.
- **The contract version moved on.** The specs referred to 4.11, while a parallel feature raised the contract to 4.12.
- **The specs didn't get into git.** Nine directories stayed untracked. They can't be reviewed, and the agent won't see them in the history.

A script finds broken links. I found the contradiction between two specs only by reading them one after the other.

## How the series ended

At the end, `/speckit.converge` compared the feature's code with the spec and found no differences. The architecture had to change once along the way, when the call [moved from the dispatcher to the functions](/en/blog/dev/sdd-10-empty-event-investigation/).

I would do two things differently next time. I would describe a module right before working on it, not nine at once. And I would check production data before checking the code.

<!-- lang:he -->

לפרויקט היה מזמן אוסף מסמכים ב-`docs/SRS/`, אחד לכל מודול. הם תיארו את המערכת כפי שתוכננה, ותוך שנה התרחקו מהקוד בפרטים קטנים. אחרי [מפרט מוצלח לשורה אחת](/he/blog/dev/sdd-04-spec-for-one-log-line/) החלטתי לתאר את כל המודולים בבת אחת.

בסשן אחד יצאו תשעה מפרטים ו-241 דרישות: תשתית הפוד, קונפיגורציה, ברוקר משימות, וורקר, פונקציות, מתאמי ספקים, מתזמן, ניטור, תיעוד.

## מה הצליח

כל מפרט מפנה לסעיף אחד ב-SRS, ולא מספר מחדש את פורמט ההודעות אלא מפנה ל-`docs/CONTRACTS.md`. סקריפט בדק 83 קישורים ולא מצא שבורים.

כשכל המודולים מתוארים באותה צורה, רואים אי-התאמות. שניים מהם תיארו את אותה בדיקה של הודעות נכנסות. שניים אחרים ענו אחרת על השאלה מי יודע על המופע.

תוכניות ומשימות למודולים האלה לא הכנתי. תוכנית מתיישנת לפני שמגיעים לעבוד על המודול.

## מה לא עבד

- **הלינטר חי רק ב-CI.** `markdownlint` לא היה מותקן מקומית, וטעויות קטנות צפו אחרי הקומיט.
- **המצביע נתקע.** `.specify/feature.json` המשיך להצביע על פיצ'ר ישן, והפקודות הסתכלו במקום הלא נכון.
- **גרסת החוזה התקדמה.** המפרטים הפנו ל-4.11, ופיצ'ר מקביל העלה את החוזה ל-4.12.
- **המפרטים לא נכנסו ל-git.** תשע תיקיות נשארו מחוץ למעקב. אי אפשר לעשות להן review, והסוכן לא יראה אותן בהיסטוריה.

קישורים שבורים מוצא סקריפט. את הסתירה בין שני מפרטים מצאתי רק כשקראתי אותם זה אחר זה.

## איך הסתיימה הסדרה

בסוף `/speckit.converge` השווה את קוד הפיצ'ר למפרט ולא מצא הבדלים. את הארכיטקטורה היה צריך לשנות בדרך פעם אחת, כשהקריאה [עברה מה-dispatcher לפונקציות](/he/blog/dev/sdd-10-empty-event-investigation/).

בפעם הבאה הייתי עושה שני דברים אחרת. הייתי מתאר מודול רגע לפני שעובדים עליו, ולא תשעה בבת אחת. והייתי בודק את הנתונים בפרודקשן לפני הקוד.
