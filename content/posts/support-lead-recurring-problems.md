---
slug: support-lead-recurring-problems
view: leader
date: 2026-12-02
tags: [process, product, knowledge]
series: support-strategy
part: 11
translations:
  ru:
    title: "Повторяющиеся проблемы: от потока тикетов к записям с владельцем"
    excerpt: "Три обращения с одной причиной за месяц — это одна проблема, у которой появляется владелец, обходной путь и путь в продуктовый отчёт."
  en:
    title: "Recurring problems: from the ticket stream to records with an owner"
    excerpt: "Three requests with one cause in a month are not three tickets but one problem: it gets an owner, a workaround and a route into the product."
  he:
    title: "תקלות חוזרות: מזרימת הפניות לרשומות עם בעלים"
    excerpt: "שלוש פניות עם אותה סיבה בחודש הן לא שלוש פניות אלא תקלה אחת, שיש לה בעלים, מעקף ומסלול לדוח המוצר."
---

<!-- lang:ru -->

## Введение

Самый дорогой тикет в поддержке — тот, который команда уже решала: за него каждый раз платит другой инженер, и каждый раз заново.

Одно время я смотрел на отчёт и видел здоровье: поток закрывается, очередь не растёт, просрочек нет. Потом слушал разбор недели и понимал, что три инженера рассказывают об одном и том же разными словами. В отчёте это были три закрытые заявки, в реальности — одна проблема, которую никто не собирался решать.

Заявка — единица работы, у неё есть срок. Проблема — единица причины, у неё есть владелец, обходной путь и путь в продукт. Пока эти два списка не разделены, поддержка обречена решать одно и то же вечно.

## Невидимая стоимость одинаковых тикетов

Каждое повторное обращение выглядит нормально: пришло, разобрали, ответили, закрыли. Метрика «закрыто» растёт, а проблема не двигается. Стоимость при этом в отчёт не попадает:

- **Часы команды.** Каждое повторение — разбор с нуля: тот же поиск, те же проверки.
- **Доверие клиента.** Человек, который пишет третий раз за месяц и слышит «а вы пробовали…», делает вывод не про продукт, а про поддержку.
- **Знание, которое не оседает.** Обход остаётся в голове инженера и в одном закрытом тикете и уходит вместе с инженером в отпуск или в другую команду.

Стандартный отчёт повторы не покажет: он группирует заявки по категориям, а проблема живёт в причине, и две заявки из разных категорий могут иметь один механизм отказа. Искать повторы приходится на разборе недели и в поиске по текстам обращений.

## Правило трёх обращений

Три обращения за месяц с одной причиной — не три тикета, а одна запись о проблеме. Одно обращение — случайность, два — совпадение, три — паттерн. Чтобы правило не стало формальностью, важны три уточнения:

- **Одна причина, а не один текст.** Клиенты описывают одно и то же разными словами, поэтому считать надо по механизму, который установил инженер.
- **Окно — месяц.** За год проблема съест больше, чем стоит её решение; за неделю редкие проблемы не наберут трёх обращений.
- **Замечает любой, а не только лид.** Иначе правило живёт до первой загруженной недели. Повторы называет команда на разборе недели, лид подтверждает.

```mermaid
flowchart TD
    A["Обращения приходят по одному"]:::neutral --> C{"За месяц набралось три с одной причиной?"}:::neutral
    C -->|"нет"| B["Обычный поток, заявка закрывается"]:::neutral
    C -->|"да"| D["Создаётся запись о проблеме"]:::good
    D --> E["У записи есть владелец и обходной путь"]:::good
    E --> F["Следующие обращения закрываются обходом"]:::good
    F --> G{"Продукт исправил причину?"}:::neutral
    G -->|"нет"| E
    G -->|"да"| H["Запись закрыта, обход снят"]:::good
```

Обратная стрелка — главное отличие записи от тикета: пока причина не исправлена, запись живёт и продолжает приносить пользу.

<!-- вилка: как у вас работает правило трёх — кто замечает повторы, где ведётся список, что было до него. -->

## Анатомия записи о проблеме

Запись — короткий документ, который живёт дольше любого обращения и читается теми, кто не участвовал в разборе. В ней шесть блоков: причина, владелец, масштаб, обходной путь, ссылка на статью КБ и путь в продукт. Ломаются обычно на двух.

**Причина.** Механизм, а не симптом: не «проблемы с доступом», а «после смены пароля старые сессии не инвалидируются». Такую причину можно проверить, передать продукту и закрыть.

**Владелец.** Имя, а не команда. Владелец не обязан чинить сам: у него есть полномочия решать, что делать с проблемой, и он помнит контекст. Запись без владельца — тот же тикет, только длиннее.

<!-- вилка: пример вашей записи о проблеме — причина, владелец, обходной путь, чем закончилась. -->

## Что даёт владелец

С владельцем у проблемы появляется будущее. В записи хранится проверенный обходной путь с границей «до какого момента он верен», и клиент получает одинаковый ответ от любого инженера. Лиду не приходится заново возвращаться к каждой повторной проблеме: решение принято один раз. А список активных проблем с владельцами и статусами честнее графика закрытых заявок отвечает руководству на вопрос «что происходит в поддержке».

Владельца стоит брать из поддержки, а не из продукта: он знает клиентов и обход, решает в своих границах и держит проблему в поле зрения. У продукта другой ритм, и запись с владельцем оттуда умирает.

<!-- вилка: сколько активных записей у вас одновременно и почему именно столько. -->

## Мост в продукт

Запись живёт в поддержке, а решение лежит в продукте; без моста запись превращается в вечный обходной путь. Мост собирается из того, что уже есть в записи: причина, масштаб, обход. Из этого получается карточка для продукта — о ней в статье [«Карточка проблемы для продукта, которую не закрыть без статуса»](/ru/blog/lead/support-lead-problem-card/).

Ключевое правило: запись не закрывается по факту «мы отправили». Она закрывается, когда у неё есть внешний статус — принято в работу, отклонено с причиной, запланировано на версию. Отсутствие статуса — тоже статус, и его надо называть вслух на разборе.

<!-- вилка: пример пути от тикетов до карточки в продукте — что отправили, что ответили, чем закончилось. -->

Сам список проблем живёт не в голове лида и не в чате, а там, где его видит любой инженер до того, как начнёт разбирать очередное похожее обращение.

<!-- lang:en -->

## Introduction

The most expensive ticket in support is the one the team has already solved: a different engineer pays for it every time, and each time from scratch.

For a while I looked at the report and saw health: the flow was closing, the queue wasn't growing, nothing overdue. Then I listened to the weekly review and understood that three engineers were telling the same story in different words. In the report those were three closed tickets; in reality it was one problem nobody intended to solve.

A request is a unit of work and has a deadline. A problem is a unit of cause and has an owner, a workaround and a route into product. Until those two lists are separated, support is condemned to solve the same thing forever.

## The invisible cost of identical tickets

Each recurring request looks normal: it came in, was worked out, answered, closed. The "closed" metric grows while the problem doesn't move. Meanwhile the cost never reaches the report:

- **Team hours.** Every repetition is analysis from scratch: the same search, the same checks.
- **Client trust.** Someone writing for the third time in a month and hearing "have you tried..." draws a conclusion not about the product but about support.
- **Knowledge that doesn't settle.** The workaround stays in an engineer's head and in one closed ticket, and leaves with the engineer on vacation or to another team.

The standard report won't show the repeats: it groups tickets by category, while a problem lives in a cause, and two tickets from different categories can share one failure mechanizm. Repeats have to be found at the weekly review and in a search across request texts.

## The rule of three requests

Three requests in a month with one cause are not three tickets but one problem record. One request is an accident, two a coincidence, three a pattern. To keep the rule from becoming a formality, three clarifications matter:

- **One cause, not one text.** Clients describe the same thing in different words, so you count by the mechanizm the engineer established.
- **The window is a month.** Over a year the problem eats more than its solution is worth; in a week rare problems won't gather three requests.
- **Anyone notices, not only the lead.** Otherwise the rule lives until the first busy week. The team names the repeats at the weekly review, the lead confirms.

```mermaid
flowchart TD
    A["Requests arrive one by one"]:::neutral --> C{"Three with one cause this month?"}:::neutral
    C -->|"no"| B["Normal flow, ticket is closed"]:::neutral
    C -->|"yes"| D["A problem record is created"]:::good
    D --> E["The record has an owner and a workaround"]:::good
    E --> F["Further requests are closed with the workaround"]:::good
    F --> G{"Has product fixed the cause?"}:::neutral
    G -->|"no"| E
    G -->|"yes"| H["Record closed, workaround lifted"]:::good
```

The backward arrow is what sets a record apart from a ticket: until the cause is fixed, the record lives and keeps paying off.

<!-- вилка: как у вас работает правило трёх — кто замечает повторы, где ведётся список, что было до него. -->

## The anatomy of a problem record

A record is a short document that outlives any single request and is read by people who took no part in the analysis. It has six blocks: cause, owner, scale, workaround, a link to the KB article, and the route to product. Records usually break on two of them.

**Cause.** A mechanizm, not a symptom: not "access issues" but "after a password change, old sessions are not invalidated". Such a cause can be checked, handed to product and closed.

**Owner.** A name, not a team. The owner doesn't have to fix things personally: they have the authority to decide what happens to the problem, and they remember the context. A record without an owner is the same ticket, only longer.

<!-- вилка: пример вашей записи о проблеме — причина, владелец, обходной путь, чем закончилась. -->

## What an owner gives you

With an owner the problem acquires a future. The record holds a verified workaround with the boundary "until when it holds", and the client gets the same answer from any engineer. The lead doesn't have to return to each recurring problem anew: the decision is made once. And a list of active problems with owners and statuses answers management's "what is happening in support" more honestly than a chart of closed tickets.

The owner is better taken from support than from product: they know the clients and the workaround, decide within their own boundaries and keep the problem in sight. Product has a different rhythm, and a record owned from there dies.

<!-- вилка: сколько активных записей у вас одновременно и почему именно столько. -->

## A bridge into product

The record lives in support while the solution lives in product; without a bridge the record turns into a permanent workaround. The bridge is built from what the record already holds: cause, scale, workaround. That becomes a card for product — covered in ["A problem card for product that won't close without a status"](/en/blog/lead/support-lead-problem-card/).

The key rule: a record doesn't close on "we sent it". It closes when it has an external status — accepted for work, rejected with a reason, scheduled for a version. No status is also a status, and it has to be said out loud at the review.

<!-- вилка: пример пути от тикетов до карточки в продукте — что отправили, что ответили, чем закончилось. -->

The list of problems itself lives not in the lead's head or a chat but where any engineer sees it before starting on the next similar request.

<!-- lang:he -->

## מבוא

הפנייה היקרה ביותר בתמיכה היא זו שהצוות כבר פתר: בכל פעם משלם עליה מוקדן אחר, ובכל פעם מאפס.

במשך תקופה הסתכלתי על הדוח וראיתי בריאות: הזרימה נסגרת, התור לא גדל, אין איחורים. אחר כך הקשבתי לניתוח השבועי והבנתי ששלושה מוקדנים מספרים את אותו סיפור במילים אחרות. בדוח אלה היו שלוש פניות סגורות; במציאות זאת הייתה תקלה אחת שאף אחד לא התכוון לפתור.

פנייה היא יחידת עבודה, ויש לה מועד. תקלה היא יחידת סיבה, ויש לה בעלים, מעקף ומסלול למוצר. כל עוד שתי הרשימות לא מופרדות, התמיכה נידונה לפתור את אותו דבר לנצח.

## המחיר הבלתי נראה של פניות זהות

כל פנייה חוזרת נראית רגילה: הגיעה, פורקה, נענתה, נסגרה. מדד "נסגרו" גדל והתקלה לא זזה. בינתיים העלות לא מגיעה לדוח:

- **שעות של הצוות.** כל חזרה היא פירוק מאפס: אותו חיפוש, אותן בדיקות.
- **אמון הלקוח.** מי שכותב בפעם השלישית בחודש ושומע "האם ניסית..." מסיק מסקנה לא על המוצר אלא על התמיכה.
- **ידע שלא שוקע.** המעקף נשאר בראש של המוקדן ובפנייה סגורה אחת, ויוצא איתו לחופשה או לצוות אחר.

הדוח הסטנדרטי לא יראה את החזרות: הוא מקבץ פניות לפי קטגוריות, והתקלה חיה בסיבה, ושתי פניות מקטגוריות שונות יכולות לחלוק מנגנון כשל אחד. מחפשים חזרות בניתוח השבועי ובחיפוש בטקסטי הפניות.

## כלל שלוש הפניות

שלוש פניות בחודש עם אותה סיבה הן לא שלוש פניות אלא רשומת תקלה אחת. פנייה אחת היא מקרה, שתיים צירוף מקרים, שלוש כבר דפוס. כדי שהכלל לא יהפוך לפורמליות, חשובים שלושה דיוקים:

- **סיבה אחת ולא נוסח אחד.** לקוחות מתארים את אותו דבר במילים שונות, ולכן סופרים לפי המנגנון שהמוקדן זיהה.
- **החלון — חודש.** בשנה התקלה תאכל יותר ממה ששווה הפתרון שלה; בשבוע תקלות נדירות לא יאספו שלוש פניות.
- **מבחין כל אחד, לא רק מנהל התמיכה.** אחרת הכלל חי עד השבוע העמוס הראשון. הצוות מציין את החזרות בניתוח השבועי, והמנהל מאשר.

```mermaid
flowchart TD
    A["פניות מגיעות אחת אחת"]:::neutral --> C{"נאספו שלוש עם אותה סיבה בחודש?"}:::neutral
    C -->|"לא"| B["זרימה רגילה, הפנייה נסגרת"]:::neutral
    C -->|"כן"| D["נוצרת רשומת תקלה"]:::good
    D --> E["לרשומה יש בעלים ומעקף"]:::good
    E --> F["הפניות הבאות נסגרות עם המעקף"]:::good
    F --> G{"המוצר תיקן את הסיבה?"}:::neutral
    G -->|"לא"| E
    G -->|"כן"| H["הרשומה נסגרת, המעקף מוסר"]:::good
```

החץ האחורי הוא מה שמבדיל רשומה מפנייה: כל עוד הסיבה לא תוקנה, הרשומה חיה וממשיכה להועיל.

<!-- вилка: как у вас работает правило трёх — кто замечает повторы, где ведётся список, что было до него. -->

## אנטומיה של רשומת תקלה

רשומה היא מסמך קצר שחי יותר מכל פנייה ונקרא על ידי אנשים שלא השתתפו בפירוק. יש בה שישה בלוקים: סיבה, בעלים, היקף, מעקף, קישור למאמר בבסיס הידע ומסלול למוצר. רשומות נשברות בדרך כלל על שניים מהם.

**סיבה.** מנגנון ולא תסמין: לא "בעיות גישה" אלא "אחרי החלפת סיסמה הסשנים הישנים לא מתבטלים". סיבה כזאת אפשר לבדוק, למסור למוצר ולסגור.

**בעלים.** שם ולא צוות. הבעלים לא חייב לתקן בעצמו: יש לו סמכות להחליט מה קורה עם התקלה, והוא זוכר את ההקשר. רשומה בלי בעלים היא אותה פנייה, רק ארוכה יותר.

<!-- вилка: пример вашей записи о проблеме — причина, владелец, обходной путь, чем закончилась. -->

## מה נותן הבעלים

עם בעלים יש לתקלה עתיד. ברשומה נשמר מעקף שנבדק, עם גבול "עד מתי הוא תקף", והלקוח מקבל אותה תשובה מכל מוקדן. מנהל התמיכה לא צריך לחזור מחדש לכל תקלה חוזרת: ההחלטה מתקבלת פעם אחת. ורשימת תקלות פעילות עם בעלים וסטטוסים עונה לשאלת ההנהלה "מה קורה בתמיכה" ביושר רב יותר מגרף הפניות הסגורות.

עדיף לקחת את הבעלים מהתמיכה ולא מהמוצר: הוא מכיר את הלקוחות ואת המעקף, מחליט בגבולות שלו ומחזיק את התקלה בשדה הראייה. למוצר קצב אחר, ורשומה שהבעלים שלה משם — מתה.

<!-- вилка: сколько активных записей у вас одновременно и почему именно столько. -->

## גשר למוצר

הרשומה חיה בתמיכה והפתרון נמצא במוצר; בלי גשר הרשומה הופכת למעקף נצחי. הגשר נבנה ממה שכבר יש ברשומה: סיבה, היקף, מעקף. מזה נוצר כרטיס למוצר — עליו במאמר ["כרטיס בעיה למוצר שאי אפשר לסגור בלי סטטוס"](/he/blog/lead/support-lead-problem-card/).

הכלל המרכזי: רשומה לא נסגרת על "שלחנו". היא נסגרת כשיש לה סטטוס חיצוני — התקבל לעבודה, נדחה עם סיבה, תוכנן לגרסה. גם היעדר סטטוס הוא סטטוס, וצריך לומר אותו בקול בניתוח.

<!-- вилка: пример пути от тикетов до карточки в продукте — что отправили, что ответили, чем закончилось. -->

רשימת התקלות עצמה לא חיה בראש של מנהל התמיכה ולא בצ'אט, אלא במקום שבו כל מוקדן רואה אותה לפני שהוא מתחיל לפרק פנייה דומה.
