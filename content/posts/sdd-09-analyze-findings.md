---
slug: sdd-09-analyze-findings
view: dev
date: 2026-07-13
tags: ["spec-driven-dev", "ai-agents"]
series: sdd-live
part: 9
translations:
  ru:
    title: "/speckit.analyze: когда проверки находят то, чего вы не заметили"
    excerpt: "Кросс-сверка спеки, плана и задач нашла дыру в покрытии требования — до того, как её нашёл прод. Разбор находок и что с ними делать."
  en:
    title: "/speckit.analyze: when the checks find what you missed"
    excerpt: "A cross-check of spec, plan and tasks found a coverage gap before production did. A breakdown of findings and what to do with them."
  he:
    title: "/speckit.analyze: כשהבדיקות מוצאות את מה שפספסתם"
    excerpt: "הצלבת מפרט, תוכנית ומשימות מצאה חור בכיסוי דרישה לפני שהפרודקשן מצא אותו. פירוק הממצאים ומה עושים איתם."
---

<!-- lang:ru -->

## Что делает analyze

`/speckit.analyze` сверяет спеку, план и задачи: ищет несогласованные формулировки, требования без тестов и задачи, которые ни к чему не относятся. Звучит скучно, но это единственный артефакт {{SDD | spec-driven development — разработка от спецификации: сначала требование, потом код}}, который нашёл дефект, невидимый остальным трём.

## Что нашлось

| Уровень | Находка | Действие |
| --- | --- | --- |
| HIGH | FR-014 без теста на ошибку | Добавлен тест |
| MEDIUM | Формулировка «эмитится в момент постановки» | Правка `data-model.md` |
| LOW | Разные названия поля в спеке и плане | Правка спеки |

**HIGH.** FR-014 требует писать событие во всех ветвях: успех, пустой результат, ошибка. В `tasks.md` были тесты на первые две, на ошибку — нет. Дефект не в коде, а в плане проверок, и до прода он дошёл бы незамеченным.

**MEDIUM.** Спека говорила «при каждом выборе следующего задания», `data-model.md` — «в момент постановки задания». На бумаге разница микроскопическая, в коде это два разных места вызова: пиши по плану, проверяй по спеке — и тест упадёт без объяснения.

## Почему это работает

Analyze равнодушен к автору. Он не помнит, как я вчера решил, что «эта ветка и так понятна», — он сверяет список требований со списком задач. Человек находит такое только через месяц и с чистого листа: в собственном документе читаешь то, что собирался написать, а не то, что написал.

## Два правила

**Запускать до реализации.** По готовому коду с зелёными тестами любая находка читается как «да ладно, и так работает». Место analyze — между `tasks.md` и первой задачей реализации.

**HIGH закрывается тестом, а не правкой текста.** Переформулировать требование — самый быстрый путь к зелёному отчёту и к спеке, описывающей уже написанное. Только MEDIUM/LOW закрываются формулировкой. Если HIGH нельзя закрыть тестом, требование непроверяемо — и это другая правка.

## Чего analyze не поймал

Он проверяет документы, а не работу кода. Пустой фильтр Jira и код, корректно работающий с пустым списком, он найти не мог. Поэтому следующий пост начинается с фразы, которая до сих пор меня раздражает: «спека чиста, задачи закрыты, тесты зелёные, а в проде события нет».

---

[← Пост 8: задачи и TDD](/ru/blog/dev/sdd-08-tasks-and-tdd/) · [Пост 10: где мои логи? →](/ru/blog/dev/sdd-10-empty-event-investigation/)

<!-- lang:en -->

## What analyze does

`/speckit.analyze` cross-checks the spec, the plan and the tasks: it looks for inconsistent wording, requirements without tests and tasks unrelated to anything. It sounds boring, but it is the only {{SDD | spec-driven development — requirements first, code second}} artefact that found a defect invisible to the other three.

## What it found

| Level | Finding | Action |
| --- | --- | --- |
| HIGH | FR-014 without an error test | Test added |
| MEDIUM | The "emitted at enqueue time" wording | `data-model.md` edited |
| LOW | Different field names in spec and plan | Spec edited |

**HIGH.** FR-014 requires the event in every branch: success, empty result, error. `tasks.md` had tests for the first two, none for the error. The defect is not in the code but in the test plan, and it would have reached production unnoticed.

**MEDIUM.** The spec said "on every selection of the next job", `data-model.md` said "at the moment the job is enqueued". On paper the difference is microscopic; in code these are two different call sites: write by the plan, check by the spec — and the test fails with no explanation.

## Why it works

Analyze is indifferent to the author. It does not remember that yesterday I decided "that branch is obvious anyway" — it compares the list of requirements with the list of tasks. A human finds this only a month later with a blank sheet: in your own document you read what you meant to write, not what you wrote.

## Two rules

**Run it before implementation.** Over finished code with green tests any finding reads as "come on, it works". Analyze belongs between `tasks.md` and the first implementation task.

**A HIGH is closed by a test, not by rewording.** Rewording the requirement is the fastest path to a green report and to a spec that describes what is already written. Only MEDIUM/LOW are closed by wording. If a HIGH cannot be closed by a test, the requirement is not verifiable — and that is a different fix.

## What analyze did not catch

It checks documents, not how code behaves. An empty Jira filter and code working correctly with an empty list were out of its reach. That is why the next post starts with a line that still annoys me: "the spec is clean, the tasks are closed, the tests are green, and production has no event".

---

[← Post 8: tasks and TDD](/en/blog/dev/sdd-08-tasks-and-tdd/) · [Post 10: where are my logs? →](/en/blog/dev/sdd-10-empty-event-investigation/)

<!-- lang:he -->

## מה analyze עושה

`/speckit.analyze` מצליב את המפרט, התוכנית והמשימות: מחפש ניסוחים לא עקביים, דרישות בלי טסטים ומשימות שלא שייכות לשום דבר. נשמע משעמם, אבל זה הארטיפקט היחיד ב-{{SDD | פיתוח מונחה מפרט — קודם דרישה, אחר כך קוד}} שמצא פגם שלושת האחרים לא ראו.

## מה נמצא

| רמה | ממצא | פעולה |
| --- | --- | --- |
| HIGH | FR-014 בלי טסט לשגיאה | נוסף טסט |
| MEDIUM | הניסוח "נפלט ברגע ההצבה" | עריכת `data-model.md` |
| LOW | שמות שדות שונים במפרט ובתוכנית | עריכת המפרט |

**HIGH.** FR-014 דורש לכתוב את האירוע בכל הענפים: הצלחה, תוצאה ריקה, שגיאה. ב-`tasks.md` היו טסטים לשני הראשונים, ולשגיאה — לא. הפגם לא בקוד אלא בתוכנית הבדיקות, והוא היה מגיע לפרודקשן בלי שאיש ישים לב.

**MEDIUM.** המפרט אמר "בכל בחירה של המשימה הבאה", ו-`data-model.md` אמר "ברגע ההצבה בתור". על הנייר ההבדל זעיר, בקוד אלה שתי נקודות קריאה שונות: כותבים לפי התוכנית, בודקים לפי המפרט — והטסט נופל בלי הסבר.

## למה זה עובד

ל-analyze לא אכפת מי הכותב. הוא לא זוכר שאתמול החלטתי ש"הענף הזה ממילא ברור" — הוא משווה את רשימת הדרישות לרשימת המשימות. אדם ימצא את זה רק אחרי חודש ובעיניים רעננות: במסמך שלך אתה קורא את מה שהתכוונת לכתוב, לא את מה שכתבת.

## שני כללים

**להריץ לפני המימוש.** על קוד גמור עם טסטים ירוקים כל ממצא נקרא כמו "נו, זה עובד". המקום של analyze הוא בין `tasks.md` למשימת המימוש הראשונה.

**HIGH נסגר בטסט, לא בניסוח מחדש.** לנסח מחדש את הדרישה זו הדרך המהירה לדוח ירוק ולמפרט שמתאר את מה שכבר נכתב. רק MEDIUM/LOW נסגרים בניסוח. ואם אי אפשר לסגור HIGH בטסט, הדרישה לא ניתנת לבדיקה — וזה כבר תיקון אחר.

## מה analyze לא תפס

הוא בודק מסמכים, לא את התנהגות הקוד. פילטר Jira ריק וקוד שעובד נכון עם רשימה ריקה היו מחוץ להישג ידו. לכן הפוסט הבא נפתח במשפט שעד היום מעצבן אותי: "המפרט נקי, המשימות סגורות, הטסטים ירוקים, ובפרודקשן אין אירוע".

---

[← פוסט 8: משימות ו-TDD](/he/blog/dev/sdd-08-tasks-and-tdd/) · [פוסט 10: איפה הלוגים שלי? →](/he/blog/dev/sdd-10-empty-event-investigation/)
