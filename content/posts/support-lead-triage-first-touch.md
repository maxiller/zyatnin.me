---
slug: support-lead-triage-first-touch
view: leader
date: 2026-11-18
tags: [process, support-management, sla]
series: support-strategy
part: 6
translations:
  ru:
    title: "Триаж при первом касании: категория, критичность, маршрут"
    excerpt: "Триаж — единственный вход в сервис: сначала критичность, потом классификация. Матрица критичности и таймеры реакции экономят часы хаоса."
  en:
    title: "Triage at first touch: category, priority, route"
    excerpt: "Triage is the single entry into the service: priority first, classification second. A priority matrix and response timers save hours of chaos."
  he:
    title: "מיון במגע ראשון: קטגוריה, דחיפות, מסלול"
    excerpt: "מיון הוא הכניסה היחידה לשירות: קודם דחיפות, אחר כך סיווג. מטריצת דחיפות וטיימרים לתגובה חוסכים שעות של כאוס."
---

<!-- lang:ru -->

## Введение

Триаж — это три решения в момент первого касания обращения: насколько это критично, что это за обращение и кому оно идёт. На них уходит несколько минут, и от них зависит вся остальная жизнь заявки.

В первые месяцы на позиции лида я занимался триажем, не называя его так: открывал тикет, думал «это к Саше», перекладывал — а приоритет оставлял тот, что был при создании. То есть никакой. Через месяц очередь жила своей жизнью: тикеты на интеграцию висели рядом с просьбой поменять подпись в письме, а самое критичное всплывало не потому, что оно критичное, а потому, что клиент позвонил.

[«Карта сервиса и Точка А»](/ru/blog/lead/support-lead-service-map-baseline/) показывает маршруты. Триаж превращает их в управляемый поток. Тезис: триаж — единственный вход в сервис, и порядок решений в нём не произвольный. Сначала критичность, потом классификация.

## Что происходит без триажа

Без триажа поток управляется громкостью: кто громче написал, тот в очереди первый, кто умеет звонить напрямую — вне очереди.

- **Всё срочное.** Приоритет ставит автор обращения, и в очереди одни «высокие», которые невозможно различить.
- **Критичное тонет в общем потоке.** Инцидент, затрагивающий всех клиентов, лежит в одной куче с косметическими правками.
- **Третья линия перегружена лишним.** Она получает всё подряд, включая вопросы с ответом в документации: разработка тонет в поддержке, поддержка ждёт разработку.
- **Нет данных.** Нельзя ответить, сколько было инцидентов и где реально болит: категории пустые или «прочее».
- **Лид снова диспетчер** — ровно та роль, от которой мы отказывались в статье [«Границы ответственности»](/ru/blog/lead/support-lead-boundaries/).

<!-- вилка: пример недели без триажа — что именно происходило с очередью и чем это закончилось. -->

Вместе это сервис, в котором нельзя ни планировать, ни обещать.

## Сначала критичность, потом классификация

**Критичность запускает таймер и ставит в очередь.** Время пошло с момента создания обращения. Если через час выясняется, что это авария, а не вопрос, тикет уже час стоит не в той очереди.

**Классификация выбирает маршрут и питает аналитику.** Её можно уточнить: инженер, разобравшийся в проблеме, почти всегда уточняет категорию, и это нормально.

Порядок объясняет цена ошибки. Ошибка в критичности стоит сорванного срока и потерянного клиента; ошибка в категории — строчки в отчёте, которую исправят при закрытии. Первым делается то, что дорого исправлять. К тому же критичность видна из текста обращения — сколько людей затронуто и есть ли обходной путь, — а категория требует понимания причины, которая при первом касании часто неизвестна.

Три правила, которые я держу в голове при каждом первом касании:

1. **Критичность ставится по влиянию, а не по тону.** Спокойное письмо может сообщать о полном отказе сервиса, письмо капсом — просить поменять логотип.
2. **Повысить можно без разбора, понизить — только с объяснением.** Асимметрия защищает от оптимизма.
3. **Пустая критичность — не «средняя по умолчанию».** Если значение не выбрано, триаж не завершён.

## Матрица критичности и таймеры

Основа решения — два измерения: влияние (сколько людей и функций затронуто, есть ли обходной путь) и срочность (растёт ли ущерб со временем). Такой способ назначения приоритета описан в ITIL 4 (набор практик управления ИТ-услугами), и он избавляет от спора о каждом случае заново.

```mermaid
flowchart TD
    I["Обращение на входе"]:::neutral --> A{"Влияние высокое?"}:::neutral
    A -->|"да"| U{"Есть обходной путь?"}:::neutral
    A -->|"нет"| G{"Ущерб растёт со временем?"}:::neutral
    U -->|"нет"| C["Критический: свой таймер и очередь"]:::neutral
    U -->|"да"| H["Высокий: обходной путь есть"]:::neutral
    G -->|"да"| M["Средний"]:::neutral
    G -->|"нет"| L["Низкий"]:::neutral
    C --> R["Маршрут и владелец назначены"]:::good
    H --> R
    M --> R
    L --> R
```

Каждая ячейка получает таймеры:

| Уровень | Что означает | Что фиксирует таймер |
| --- | --- | --- |
| Критический | Сервис не работает для многих, обходного пути нет | Первый ответ и момент эскалации в L3 |
| Высокий | Затронуто много людей, но обходной путь существует | Первый ответ и срок решения |
| Средний | Затронут один клиент или одна функция, ущерб умеренный | Первый ответ в рабочие часы |
| Низкий | Вопрос или косметика, работа идёт по плану | Ответ в порядке очереди |

Цифры в таймерах — предмет договорённости, а не творчества лида. «Первый ответ за 30 минут» на критическом уровне означает, что кто-то в это время обязан быть на месте, а {{L3 | третья линия поддержки}} обязана ответить по своей части за сопоставимое время. Таймер, который держится только на первой линии, — обещание, которое она не выполнит в одиночку.

<!-- вилка: своя матрица и таймеры по уровням, согласованные с L3. -->

## Маршрутизация тикета

После критичности и категории у обращения появляется владелец. Маршрут — это зона (линия, продукт, система), компетенция (у кого есть право и знание решить), ожидание (что и когда увидит клиент) и следующий шаг при срыве.

Маршрут фиксируется одной строкой в тикете: «зона — интеграция с порталом, что проверили — логи и доступы, ждём — ответ разработки, срок — по таймеру высокого уровня». Минута на входе снимает половину повторных вопросов внутри команды.

Триаж не решает, кто прав, он решает, кто первый. Если первая линия может закрыть тикет — закрывает; если нет — передаёт с пакетом, а не с текстом «посмотри». Без пакета тикет вернётся с вопросами.

## Где триаж ломается

- **Пустая критичность.** Лечится запретом: тикет без критичности не считается принятым в работу.
- **Возвраты между линиями.** Тикет сходил во вторую линию, вернулся, ушёл в третью — признак плохого маршрута или пустого пакета.
- **Триажит самый свободный.** Обычно новичок, который не знает признаков аварии. А ошибка здесь стоит дороже всего.
- **Триаж на одном человеке.** Пока решения принимает один инженер или тем более лид, поток останавливается вместе с его отпуском.

Триаж не делает сервис быстрым сам по себе — он делает его предсказуемым: у каждого обращения есть приоритет, владелец и срок. Следующий вопрос — кто следит, чтобы сроки не истекали тихо. Об этом — [«Ни одного тихого нарушения SLA: еженедельный контроль очереди»](/ru/blog/lead/support-lead-no-silent-sla/).

<!-- lang:en -->

## Introduction

Triage is three decisions made at the first touch of a request: how critical it is, what kind of request it is, and who it goes to. They take a few minutes, and the rest of the ticket's life depends on them.

In my first months as a lead I did triage without calling it that: open a ticket, think "this is for Sasha," pass it on — and leave the priority as it was at creation. That is, none. A month later the queue lived its own life: integration tickets sat next to a request to change an email signature, and the most critical thing surfaced not because it was critical but because the customer called.

["Service map and point A"](/en/blog/lead/support-lead-service-map-baseline/) shows the routes. Triage turns them into a managed flow. The thesis: triage is the single entry into the service, and the order of decisions inside it isn't arbitrary. Priority first, classification second.

## What happens without triage

Without triage the flow is managed by loudness: whoever wrote loudest is first in the queue, whoever can call directly is outside it.

- **Everything is urgent.** The requester sets the priority, and the queue holds only "highs" that can't be told apart.
- **The critical drowns in the general flow.** An incident affecting all customers sits in the same pile as cosmetic fixes.
- **The third line is flooded with noise.** It gets everything, including questions answered in the documentation: development drowns in support, support waits for development.
- **No data.** You can't say how many incidents there were or where it really hurts: categories are empty or "other."
- **The lead is a dispatcher again** — exactly the role we walked away from in ["Ownership boundaries"](/en/blog/lead/support-lead-boundaries/).

<!-- вилка: пример недели без триажа — что именно происходило с очередью и чем это закончилось. -->

Together that's a service where you can neither plan nor promise.

## Priority first, classification second

**Priority starts the timer and places the ticket in a queue.** The clock runs from the moment the request is created. If an hour later it turns out to be an outage, not a question, the ticket has already sat in the wrong queue for an hour.

**Classification picks the route and feeds the analytics.** It can be refined: an engineer who has understood the problem almost always refines the category, and that's fine.

The cost of error explains the order. A priority mistake costs a missed deadline and a lost customer; a category mistake costs a line in a report, fixed at closure. What's expensive to fix comes first. Besides, priority is visible from the request text — how many people are affected and whether there's a workaround — while the category needs an understanding of the cause, often unknown at first touch.

Three rules I keep in mind at every first touch:

1. **Priority is set by impact, not tone.** A calm message may report a full outage; one in caps may ask to change a logo.
2. **Raise freely, lower only with an explanation.** The asymmetry protects against optimizm.
3. **Empty priority isn't "medium by default."** If no value is chosen, triage isn't finished.

## The priority matrix and timers

The decision rests on two dimensions: impact (how many people and functions are affected, whether there's a workaround) and urgency (whether damage grows with time). This way of assigning priority is described in ITIL 4 (a set of IT service management practices), and it spares you arguing each case anew.

```mermaid
flowchart TD
    I["Request at entry"]:::neutral --> A{"Impact high?"}:::neutral
    A -->|"yes"| U{"Is there a workaround?"}:::neutral
    A -->|"no"| G{"Does damage grow with time?"}:::neutral
    U -->|"no"| C["Critical: its own timer and queue"]:::neutral
    U -->|"yes"| H["High: workaround exists"]:::neutral
    G -->|"yes"| M["Medium"]:::neutral
    G -->|"no"| L["Low"]:::neutral
    C --> R["Route and owner assigned"]:::good
    H --> R
    M --> R
    L --> R
```

Each cell gets timers:

| Level | What it means | What the timer fixes |
| --- | --- | --- |
| Critical | The service is down for many, with no workaround | First reply and the moment of escalation to L3 |
| High | Many people affected, but a workaround exists | First reply and resolution deadline |
| Medium | One customer or one function affected, moderate damage | First reply within business hours |
| Low | A question or cosmetics, work proceeds as planned | Reply in queue order |

The numbers in the timers are a matter of agreement, not the lead's imagination. "First reply within 30 minutes" at the critical level means someone must be at their desk during that time, and {{L3 | third-line support}} must answer its part within a comparable window. A timer resting on the first line alone is a promise it can't keep by itself.

<!-- вилка: своя матрица и таймеры по уровням, согласованные с L3. -->

## Routing the ticket

After priority and category the request gets an owner. A route is a zone (line, product, system), a competence (who has the right and the knowledge to solve it), an expectation (what the customer sees and when) and the next step if the deadline slips.

The route is recorded as one line in the ticket: "zone — portal integration, checked — logs and access, waiting for — the developers' answer, deadline — per the high-level timer." A minute at entry removes half the repeat questions inside the team.

Triage doesn't decide who's right; it decides who's first. If the first line can close the ticket, it does; if not, it hands it over with a package, not a "take a look." Without a package the ticket comes back with questions.

## Where triage breaks

- **Empty priority.** Cured by a ban: a ticket without priority doesn't count as accepted.
- **Returns between lines.** The ticket went to the second line, came back, went to the third — a sign of a bad route or an empty package.
- **Whoever is free does triage.** Usually a newcomer who doesn't know the signs of an outage. Yet a mistake here costs the most.
- **Triage rests on one person.** While one engineer — let alone the lead — makes the calls, the flow stops when they go on vacation.

Triage doesn't make a service fast by itself — it makes it predictable: every request has a priority, an owner and a deadline. The next question is who watches that deadlines don't expire quietly. That's ["Not one silent SLA breach: weekly queue control"](/en/blog/lead/support-lead-no-silent-sla/).

<!-- lang:he -->

## מבוא

מיון הוא שלוש החלטות ברגע המגע הראשון עם הפנייה: כמה זה דחוף, איזו פנייה זאת ולמי היא הולכת. הן לוקחות כמה דקות, וכל שאר חיי הפנייה תלויים בהן.

בחודשים הראשונים בתפקיד מנהל תמיכה עסקתי במיון בלי לקרוא לזה כך: פתחתי פנייה, חשבתי "זה של סשה", העברתי — והשארתי את הדחיפות כפי שהייתה ביצירה. כלומר, אין. כעבור חודש התור חי חיים משל עצמו: פניות אינטגרציה תלו ליד בקשה להחליף חתימה במכתב, והדבר הקריטי צף לא מפני שהוא קריטי אלא מפני שהלקוח התקשר.

["מפת השירות ונקודת המוצא"](/he/blog/lead/support-lead-service-map-baseline/) מראה את המסלולים. המיון הופך אותם לזרימה מנוהלת. הטענה: מיון הוא הכניסה היחידה לשירות, וסדר ההחלטות בתוכו אינו מקרי. קודם דחיפות, אחר כך סיווג.

## מה קורה בלי מיון

בלי מיון הזרימה מנוהלת ברמת הקול: מי שכתב בקול רם יותר ראשון בתור, מי שיודע להתקשר ישירות — מחוץ לתור.

- **הכל דחוף.** את הדחיפות קובע מחבר הפנייה, ובתור יש רק פניות "גבוהות" שאי אפשר להבדיל ביניהן.
- **הקריטי שוקע בזרימה הכללית.** תקלה שנוגעת בכל הלקוחות שוכבת באותה ערימה עם תיקוני קוסמטיקה.
- **הקו השלישי מוצף בדברים מיותרים.** הוא מקבל הכל, כולל שאלות שהתשובה עליהן בתיעוד: הפיתוח טובע בתמיכה, והתמיכה ממתינה לפיתוח.
- **אין נתונים.** אי אפשר לומר כמה תקלות היו ואיפה באמת כואב: הקטגוריות ריקות או "אחר".
- **מנהל התמיכה שוב מנתב** — בדיוק התפקיד שממנו פרשנו במאמר ["גבולות אחריות"](/he/blog/lead/support-lead-boundaries/).

<!-- вилка: пример недели без триажа — что именно происходило с очередью и чем это закончилось. -->

יחד זה שירות שאי אפשר לתכנן בו ואי אפשר להבטיח בו.

## קודם דחיפות, אחר כך סיווג

**הדחיפות מפעילה את הטיימר וקובעת תור.** הזמן רץ מרגע יצירת הפנייה. אם אחרי שעה מתברר שזו תקלה ולא שאלה, הפנייה כבר שעה בתור הלא נכון.

**הסיווג בוחר מסלול ומזין את האנליטיקה.** אפשר לדייק אותו: מוקדן שהבין את הבעיה כמעט תמיד מדייק את הקטגוריה, וזה בסדר.

את הסדר מסביר מחיר הטעות. טעות בדחיפות עולה במועד שהוחמץ ובלקוח שאבד; טעות בקטגוריה — בשורה בדוח שמתקנים בסגירה. קודם עושים את מה שיקר לתקן. חוץ מזה, הדחיפות נראית מטקסט הפנייה — כמה אנשים נפגעו והאם יש מעקף — ואילו הקטגוריה דורשת להבין את הסיבה, שבמגע הראשון לרוב לא ידועה.

שלושה כללים שאני זוכר בכל מגע ראשון:

1. **דחיפות נקבעת לפי השפעה, לא לפי טון.** הודעה רגועה יכולה לדווח על השבתה מלאה, והודעה באותיות צועקות — לבקש להחליף לוגו.
2. **להעלות אפשר בלי בירור, להוריד — רק עם הסבר.** האסימטריה מגינה מאופטימיות.
3. **דחיפות ריקה אינה "בינונית כברירת מחדל".** אם לא נבחר ערך, המיון לא הסתיים.

## מטריצת הדחיפות והטיימרים

ההחלטה נשענת על שני ממדים: השפעה (כמה אנשים ופונקציות נפגעו, האם יש מעקף) ודחיפות (האם הנזק גדל עם הזמן). השיטה הזאת לקביעת עדיפות מתוארת ב-ITIL 4 (אוסף פרקטיקות לניהול שירותי IT), והיא חוסכת ויכוח על כל מקרה מחדש.

```mermaid
flowchart TD
    I["פנייה בכניסה"]:::neutral --> A{"ההשפעה גבוהה?"}:::neutral
    A -->|"כן"| U{"יש מעקף?"}:::neutral
    A -->|"לא"| G{"הנזק גדל עם הזמן?"}:::neutral
    U -->|"לא"| C["קריטי: טיימר ותור משל עצמו"]:::neutral
    U -->|"כן"| H["גבוה: יש מעקף"]:::neutral
    G -->|"כן"| M["בינוני"]:::neutral
    G -->|"לא"| L["נמוך"]:::neutral
    C --> R["המסלול והבעלים נקבעו"]:::good
    H --> R
    M --> R
    L --> R
```

כל תא מקבל טיימרים:

| רמה | מה היא אומרת | מה הטיימר קובע |
| --- | --- | --- |
| קריטי | השירות לא עובד לרבים, אין מעקף | תגובה ראשונה ורגע ההסלמה ל-L3 |
| גבוה | נפגעו רבים, אבל קיים מעקף | תגובה ראשונה ומועד פתרון |
| בינוני | נפגע לקוח אחד או פונקציה אחת, נזק מתון | תגובה ראשונה בשעות העבודה |
| נמוך | שאלה או קוסמטיקה, העבודה לפי התוכנית | תגובה לפי סדר התור |

המספרים בטיימרים הם עניין של הסכמה, לא של יצירתיות של מנהל התמיכה. "תגובה ראשונה בתוך 30 דקות" ברמה קריטית אומר שמישהו חייב להיות במקום בזמן הזה, ו-{{L3 | קו תמיכה שלישי}} חייב לענות על חלקו בזמן דומה. טיימר שנשען רק על הקו הראשון הוא הבטחה שהקו הראשון לא יקיים לבדו.

<!-- вилка: своя матрица и таймеры по уровням, согласованные с L3. -->

## ניתוב הפנייה

אחרי הדחיפות והקטגוריה לפנייה יש בעלים. מסלול הוא אזור (קו, מוצר, מערכת), יכולת (למי יש סמכות וידע לפתור), ציפייה (מה הלקוח יראה ומתי) והצעד הבא אם המועד מוחמץ.

המסלול נרשם בשורה אחת בפנייה: "אזור — אינטגרציה עם הפורטל, מה נבדק — לוגים והרשאות, ממתינים ל — תשובת הפיתוח, מועד — לפי טיימר של רמה גבוהה". דקה בכניסה חוסכת חצי מהשאלות החוזרות בתוך הצוות.

המיון לא מכריע מי צודק, הוא מכריע מי ראשון. אם הקו הראשון יכול לסגור את הפנייה — הוא סוגר; אם לא — מעביר עם חבילה, לא עם "תסתכל". בלי חבילה הפנייה תחזור עם שאלות.

## איפה המיון נשבר

- **דחיפות ריקה.** מטפלים באיסור: פנייה בלי דחיפות לא נחשבת כהתקבלה לעבודה.
- **חזרות בין קווים.** הפנייה הלכה לקו השני, חזרה, הלכה לשלישי — סימן למסלול גרוע או לחבילה ריקה.
- **ממיין מי שפנוי.** בדרך כלל עובד חדש שלא מכיר סימני תקלה. ודווקא כאן טעות עולה הכי ביוקר.
- **המיון תלוי באדם אחד.** כל עוד מוקדן אחד, ובוודאי מנהל התמיכה, מקבל את ההחלטות, הזרימה נעצרת יחד עם החופשה שלו.

המיון לא עושה את השירות למהיר בעצמו — הוא עושה אותו לצפוי: לכל פנייה יש עדיפות, בעלים ומועד. השאלה הבאה היא מי עוקב שהמועדים לא יפוגו בשקט. על כך במאמר ["בלי הפרת SLA שקטה: בקרת תור שבועית"](/he/blog/lead/support-lead-no-silent-sla/).
