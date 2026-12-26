---
slug: kpi-system-technical-support
view: leader
date: 2025-08-04
updated: 2026-12-26
tags: [kpi, support-management, process]
translations:
  ru:
    title: "KPI для инженеров третьей линии: SLA с поправкой на сложность"
    excerpt: "Система оценки L3-инженеров из двух блоков: взвешенный SLA с коэффициентами сложности и вклад в команду. Коэффициенты, сбор данных и пилот."
  en:
    title: "KPIs for third-line engineers: SLA adjusted for complexity"
    excerpt: "A two-part system for assessing L3 engineers: a weighted SLA with complexity coefficients, and contribution to the team. Coefficients, data collection, and a pilot."
  he:
    title: "מדדי KPI למהנדסי הקו השלישי: SLA עם תיקון לפי מורכבות"
    excerpt: "מערכת הערכה למהנדסי L3 בשני חלקים: SLA משוקלל עם מקדמי מורכבות ותרומה לצוות. המקדמים, איסוף הנתונים והפיילוט."
---

<!-- lang:ru -->

Если считать {{L3 | третья линия поддержки}}-инженерам закрытые заявки, выиграет тот, кому достались простые. Поэтому в этой системе срок взвешен по приоритету и сложности, а треть оценки относится к работе с командой.

## Блок A, 70 %: SLA с весами

{{SLA | Service Level Agreement — соглашение об уровне сервиса с клиентом}} задаёт срок по приоритету, и у каждого приоритета свой вес:

| Приоритет | Срок по SLA | Вес |
| --- | --- | --- |
| P1, полный сбой | 4 часа | 4,0 |
| P2, серьёзное снижение функций | 8 часов | 2,5 |
| P3, частичная деградация | 24 часа | 1,5 |
| P4, косметика | 72 часа | 1,0 |

Вес умножается на коэффициент, если заявка сложнее обычной:

| Что усложняет | Коэффициент |
| --- | --- |
| Нужна работа с разработкой | 1,3 |
| Astra Linux в режиме ЗПС или МКЦ | 1,5 |
| Затронуто несколько компонентов Termidesk | 1,4 |
| Инженер нашёл проблему раньше клиента | 1,2 |

## Блок B, 30 %: вклад

- **Личный, 40 % блока:** документирование, обучение, соблюдение графика.
- **Командный, 35 %:** помощь коллегам, наставничество, обмен знаниями.
- **Корпоративный, 25 %:** предложения и участие в улучшении процессов.

Данные блока A собираются через Jira API. Блок B оценивают руководитель и коллеги.

## Сначала пилот

Первые два-три месяца собирайте цифры, но на оценку их не пускайте. За это время видно, какие коэффициенты завышены и не стали ли инженеры выбирать выгодные заявки.

Система показывает сроки и нагрузку. Качество решения она не видит, для него нужна [выборка заявок](/ru/blog/lead/support-lead-one-on-one/).

<!-- lang:en -->

If you count closed tickets for {{L3 | the third line of support}} engineers, whoever got the easy ones wins. So in this system deadlines are weighted by priority and complexity, and about a third of the assessment covers work with the team.

## Part A, 70%: SLA with weights

The {{SLA | Service Level Agreement: an agreement with the client on the level of service}} sets the deadline by priority, and each priority has its own weight:

| Priority | Time under the SLA | Weight |
| --- | --- | --- |
| P1, complete outage | 4 hours | 4.0 |
| P2, serious loss of function | 8 hours | 2.5 |
| P3, partial degradation | 24 hours | 1.5 |
| P4, cosmetic | 72 hours | 1.0 |

The weight is multiplied by a coefficient if the ticket is harder than usual:

| What makes it harder | Coefficient |
| --- | --- |
| Work with development is needed | 1.3 |
| Astra Linux with a closed software environment or mandatory integrity control | 1.5 |
| Several Termidesk components are affected | 1.4 |
| The engineer found the problem before the client did | 1.2 |

## Part B, 30%: contribution

- **Personal, 40% of the part:** documentation, training, keeping to the schedule.
- **Team, 35%:** helping colleagues, mentoring, sharing knowledge.
- **Company, 25%:** suggestions and taking part in process improvements.

Data for part A is collected through the Jira API. Part B is assessed by the manager and colleagues.

## Pilot first

For the first two or three months, collect the numbers but don't use them for assessment. That is enough time to see which coefficients are too high and whether engineers have started choosing profitable tickets.

The system shows deadlines and workload. It doesn't see the quality of solutions; for that you need a [sample of tickets](/en/blog/lead/support-lead-one-on-one/).

<!-- lang:he -->

אם סופרים למהנדסי {{L3 | הקו השלישי של התמיכה}} פניות שנסגרו, מנצח מי שקיבל את הקלות. לכן במערכת הזאת הזמן משוקלל לפי עדיפות ומורכבות, וכשליש מההערכה נוגע לעבודה עם הצוות.

## חלק A, 70%: SLA עם משקלים

ה-{{SLA | Service Level Agreement: הסכם עם הלקוח על רמת השירות}} קובע את הזמן לפי העדיפות, ולכל עדיפות יש משקל משלה:

| עדיפות | זמן לפי SLA | משקל |
| --- | --- | --- |
| P1, השבתה מלאה | 4 שעות | 4.0 |
| P2, פגיעה חמורה בתפקוד | 8 שעות | 2.5 |
| P3, פגיעה חלקית | 24 שעות | 1.5 |
| P4, קוסמטי | 72 שעות | 1.0 |

המשקל מוכפל במקדם אם הפנייה מורכבת מהרגיל:

| מה מסבך | מקדם |
| --- | --- |
| נדרשת עבודה עם הפיתוח | 1.3 |
| Astra Linux עם סביבת תוכנה סגורה או בקרת שלמות מחייבת | 1.5 |
| מושפעים כמה רכיבים של Termidesk | 1.4 |
| המהנדס מצא את הבעיה לפני הלקוח | 1.2 |

## חלק B, 30%: תרומה

- **אישית, 40% מהחלק:** תיעוד, לימוד, עמידה בלוח הזמנים.
- **צוותית, 35%:** עזרה לעמיתים, חניכה, שיתוף ידע.
- **חברתית, 25%:** הצעות והשתתפות בשיפור תהליכים.

הנתונים לחלק A נאספים דרך Jira API. את חלק B מעריכים המנהל והעמיתים.

## קודם פיילוט

בחודשיים-שלושה הראשונים אספו את המספרים, אבל אל תכניסו אותם להערכה. בזמן הזה רואים אילו מקדמים גבוהים מדי והאם מהנדסים התחילו לבחור פניות משתלמות.

המערכת מראה זמנים ועומס. את איכות הפתרון היא לא רואה, ולשם כך צריך [מדגם פניות](/he/blog/lead/support-lead-one-on-one/).
