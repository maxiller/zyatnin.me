---
slug: sdd-06-spec-wave-postmortem
view: dev
date: 2026-06-05
tags: ["spec-driven-dev", "ai-agents"]
series: sdd-live
part: 6
translations:
  ru:
    title: "Пост-мортем по волне спек: что я узнал задним числом"
    excerpt: "Девять спек за сессию: что задумано, что вышло и какие дефекты процесса проявились только когда всё легло в одну папку."
  en:
    title: "Post-mortem on the spec wave: what I learned in hindsight"
    excerpt: "Nine specs in one session: what was planned, what came out, and which process defects only showed up once everything sat in one folder."
  he:
    title: "פוסט-מורטם על גל המפרטים: מה למדתי בדיעבד"
    excerpt: "תשעה מפרטים בסשן אחד: מה תוכנן, מה יצא, ואילו פגמי תהליך התגלו רק כשהכל שכב בתיקייה אחת."
---

<!-- lang:ru -->

## Что было задумано и как делал

Разложить систему на спеки так, чтобы не противоречить `docs/SRS/`, не дублировать схемы из `docs/CONTRACTS.md` и получить артефакт, по которому можно брать в работу любой модуль. Порядок: перечитал `001` и `002` как эталон стиля, прочитал весь корпус SRS, `ARCHITECTURE.md` и конституцию, дал каждой спеке раздел «Контекст и источники» со ссылками на **конкретные** разделы и прогнал программную проверку ссылок.

Итог: девять спек и девять чек-листов, **83 относительные ссылки — 0 битых файлов, 0 битых анкоров**.

## Что не сработало

**Линтер, который нельзя запустить локально, — иллюзия качества.** `markdownlint` в проекте не установлен, есть только конфиг, а проверка живёт в CI. Мелкие нарушения вокруг заголовков и лишние пустые строки всплывают уже после коммита, когда работу считаешь готовой.

**Указатель на «текущую» фичу потерял фокус.** `.specify/feature.json` до сих пор указывает на `002`: при пакетном создании спек текущей фичи нет, и агент молча считает текущей старую. Из-за этого команды смотрели не туда.

**Унаследованный дефект `002` остался.** В его спеке нет раздела `## Out of Scope`. Я записал это в долг, но не тронул: правка старого документа в волне из девяти новых — расширение скоупа.

**Версия контракта дрейфует.** Спеки волны цитируют **v4.11**, а `002` позже поднял контракт до **v4.12**. Каждая спека была верна на момент написания; дефект — в отсутствии привычки сверять версию перед публикацией и планированием.

| Что задумано | Что вышло | Что делаем иначе |
| --- | --- | --- |
| Не противоречить SRS | Ссылки на конкретные разделы, 83 проверки | Запускать проверку ссылок в каждом PR |
| Не дублировать контракты | Ссылки на арбитра вместо копий схем | Держать правило в конституции явно |
| Можно брать модуль в работу | Только `spec.md` + чек-лист, планов нет | Планировать поштучно, а не пачкой |
| Линт по проекту | CI-only, локально не запускается | Поставить lint в devDependencies |
| Один источник фокуса | `feature.json` застрял на `002` | Обновлять указатель при каждой фиче |

## Вывод

Пост-мортем по документам нужен так же, как по инциденту. Самый дорогой дефект волны — не битая ссылка (её нашёл скрипт), а незамеченное противоречие между спеками: его не находит ни один линтер, только чтение.

---

[← Пост 5: девять модульных спек](/ru/blog/dev/sdd-05-nine-module-specs/) · [Пост 7: `/speckit.plan` →](/ru/blog/dev/sdd-07-plan-research-contract/)

<!-- lang:en -->

## What was planned and how

Split the system into specs so that they do not contradict `docs/SRS/`, do not duplicate schemas from `docs/CONTRACTS.md`, and give an artefact you can start any module from. The sequence: re-read `001` and `002` as the style reference, read the whole SRS corpus, `ARCHITECTURE.md` and the constitution, gave every spec a "Context and sources" section linking to **specific** sections, and ran a programmatic link check.

Result: nine specs and nine checklists, **83 relative links — 0 broken files, 0 broken anchors**.

## What did not work

**A linter you cannot run locally is an illusion of quality.** `markdownlint` is not installed in the project; only the config exists, and the check lives in CI. Small issues around headings and stray blank lines surface after the commit, when you consider the work done.

**The "current feature" pointer lost focus.** `.specify/feature.json` still points at `002`: with batch spec creation there is no current feature, and the agent silently treats the old one as current. Because of that, commands looked the wrong way.

**An inherited defect in `002` stayed.** Its spec has no `## Out of Scope` section. I recorded it as debt but did not touch it: editing an old document in a wave of nine new ones is scope creep.

**The contract version drifts.** Specs in the wave quote **v4.11**, while `002` later bumped the contract to **v4.12**. Each spec was correct when written; the defect is the missing habit of re-checking the version before publication and planning.

| What was planned | What came out | What we do differently |
| --- | --- | --- |
| Not contradict SRS | Links to concrete sections, 83 checks | Run the link check in every PR |
| Not duplicate contracts | References to the arbiter instead of copied schemas | Keep the rule in the constitution explicitly |
| Any module can be started | Only `spec.md` + checklist, no plans | Plan one at a time, not in batches |
| Lint across the project | CI-only, not runnable locally | Add lint to devDependencies |
| A single focus source | `feature.json` stuck at `002` | Update the pointer with every feature |

## Conclusion

A post-mortem on documents is as necessary as one on an incident. The most expensive defect of the wave was not a broken link (a script found those) but an unnoticed contradiction between specs: no linter finds that, only reading.

---

[← Post 5: nine module specs](/en/blog/dev/sdd-05-nine-module-specs/) · [Post 7: `/speckit.plan` →](/en/blog/dev/sdd-07-plan-research-contract/)

<!-- lang:he -->

## מה תוכנן ואיך

לפרק את המערכת למפרטים כך שלא יסתרו את `docs/SRS/`, לא יכפילו סכמות מ-`docs/CONTRACTS.md`, וייתנו ארטיפקט שאפשר להתחיל ממנו כל מודול. הסדר: קראתי מחדש את `001` ו-`002` כסטנדרט סגנון, קראתי את כל קורפוס ה-SRS, את `ARCHITECTURE.md` ואת החוקה, נתתי לכל מפרט סעיף "הקשר ומקורות" עם הפניות ל**סעיפים ספציפיים**, והרצתי בדיקת קישורים אוטומטית.

התוצאה: תשעה מפרטים ותשעה צ'ק-ליסטים, **83 קישורים יחסיים — 0 קבצים שבורים, 0 עוגנים שבורים**.

## מה לא עבד

**לינטר שאי אפשר להריץ מקומית הוא אשליית איכות.** `markdownlint` לא מותקן בפרויקט, יש רק קונפיג, והבדיקה חיה ב-CI. ליקויים קטנים סביב כותרות ושורות ריקות מיותרות צצים אחרי ה-commit, כשכבר נראה שהעבודה גמורה.

**מצביע "הפיצ'ר הנוכחי" איבד פוקוס.** `.specify/feature.json` עדיין מצביע על `002`: ביצירת מפרטים בכמות אין פיצ'ר נוכחי, והסוכן בשקט ממשיך להתייחס לישן כנוכחי. בגלל זה פקודות הסתכלו לכיוון הלא נכון.

**פגם שעבר בירושה ב-`002` נשאר.** במפרט שלו אין סעיף `## Out of Scope`. רשמתי את זה כחוב ולא נגעתי: עריכת מסמך ישן בתוך גל של תשעה חדשים היא הרחבת סקופ.

**גרסת החוזה נסחפת.** המפרטים בגל מצטטים **v4.11**, ואילו `002` העלה אחר כך את החוזה ל-**v4.12**. כל מפרט היה נכון בזמן הכתיבה; הפגם הוא בהיעדר הרגל לבדוק את הגרסה לפני פרסום ותכנון.

| מה תוכנן | מה יצא | מה עושים אחרת |
| --- | --- | --- |
| לא לסתור את SRS | הפניות לסעיפים קונקרטיים, 83 בדיקות | להריץ בדיקת קישורים בכל PR |
| לא להכפיל חוזים | הפניות לבורר במקום סכמות מועתקות | לקבוע את הכלל בחוקה במפורש |
| אפשר להתחיל מכל מודול | רק `spec.md` + צ'ק-ליסט, אין תוכניות | לתכנן אחד-אחד, לא בכמות |
| לינט בכל הפרויקט | רק ב-CI, לא ניתן להרצה מקומית | להוסיף lint ל-devDependencies |
| מקור פוקוס אחד | `feature.json` תקוע על `002` | לעדכן את המצביע בכל פיצ'ר |

## מסקנה

פוסט-מורטם על מסמכים נחוץ בדיוק כמו על תקלה. הפגם היקר ביותר בגל הוא לא קישור שבור (אותו מצא סקריפט) אלא סתירה בין מפרטים שאיש לא הבחין בה: אותה לא מוצא שום לינטר, רק קריאה.

---

[← פוסט 5: תשעה מפרטי מודול](/he/blog/dev/sdd-05-nine-module-specs/) · [פוסט 7: `/speckit.plan` →](/he/blog/dev/sdd-07-plan-research-contract/)
