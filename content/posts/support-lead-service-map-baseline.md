---
slug: support-lead-service-map-baseline
view: leader
date: 2026-11-15
tags: [process, support-management, kpi]
series: support-strategy
part: 5
translations:
  ru:
    title: "Карта сервиса и Точка А: диагностика первого месяца"
    excerpt: "Прежде чем улучшать сервис, опишите его глазами клиента и замерьте фактическую реакцию: карта сервиса, baseline из трекера и перечень рисков первого месяца."
  en:
    title: "Service map and point A: diagnosing the first month"
    excerpt: "Before improving a service, describe it as the customer sees it and measure the actual response: a service map, a baseline from the tracker, and the risks of month one."
  he:
    title: "מפת השירות ונקודת המוצא: אבחון החודש הראשון"
    excerpt: "לפני שמשפרים שירות, מתארים אותו בעיני הלקוח ומודדים את התגובה בפועל: מפת שירות, בסיס מהמערכת ורשימת סיכונים של החודש הראשון."
---

<!-- lang:ru -->

## Введение

Первый месяц в роли лида поддержки я потратил на регламенты. В регламентах жил аккуратный сервис — заявка приходит в трекер, попадает в правильную очередь, инженер отвечает в срок. В жизни жил другой: половина обращений начиналась в чате с фразы «а можно вопрос», часть запросов не доходила до трекера, а сроки, которые все считали выполненными, считались по определению, которого никто не помнил.

Этот разрыв — не признак плохой команды, а нормальное состояние системы, которую никто не описывал целиком. Проблема начинается, когда лид приходит с планом улучшений, а плана некуда приложить. Эта статья — о шаге, который предшествует [«Baseline раньше целей»](/ru/blog/lead/support-lead-baseline-first/) и [«Году лида по кварталам»](/ru/blog/lead/support-lead-year-roadmap/): как за первые недели получить описание сервиса и его точку А без времени, данных и согласия на большие изменения.

Диагностика первого месяца отвечает на два вопроса: что видит клиент на пути к решению и сколько он на каждом шаге ждёт на самом деле. Первый ответ даёт карта сервиса, второй — замер фактической реакции.

## Пройти путь клиента каждым каналом

Напишите в свою поддержку как клиент — почтой, через портал, по телефону, в чате — и запишите, что происходит. Изнутри этого не видно:

- **Сколько нужно знать, чтобы просто отправить обращение.** Требует ли форма номер договора, который клиент не помнит? Есть ли в списке категорий его случай?
- **Что приходит в ответ на отправку.** Автоответ с номером заявки или тишина. Именно отсутствие автоответа рождает второе письмо и звонок.
- **Видит ли клиент статус.** Если нет, каждый вопрос о статусе превращается в новое обращение и новую единицу нагрузки.
- **Что происходит, когда он молчит.** Клиент не ответил на уточняющий вопрос: заявка ждёт его, инженера или никого? Этот ответ часто объясняет половину «старых» тикетов.
- **Где путь обрывается.** Форма уходит в пустоту, телефон в нерабочие часы просит перезвонить, чат закрывается без ответа.

Всё записанное складывается в одну страницу: каналы входа, шаги клиента, точки ожидания, внутренние передачи, тупики без ответа и точки замера — события, по которым можно посчитать время. Карта без цифр — ещё не диагностика, но на ней уже видно, что «поддержка» — не одна очередь, а несколько маршрутов с разной скоростью. Значит, мерить нужно каждый маршрут отдельно.

Отдельно пройдите путь после решения: закрытие, письмо с итогом, повторное обращение по той же теме. Второй круг того же вопроса — самый честный показатель качества, и он почти никогда не описан в регламенте.

## Замер фактической реакции

Второй шаг — измерить, сколько клиент ждёт на самом деле: по событиям в трекере, а не по нормативу или ощущениям. Три правила, без которых замер превращается в спор о словах.

**Определение раньше числа.** «Первый ответ» — автоответ, шаблонное подтверждение или ответ по существу? «Решение» — закрытие инженером, подтверждение клиента или истечение срока? Пока определение не записано, каждая сторона будет права.

**Клиент ждёт не среднее.** Если большинство заявок закрывается быстро, а часть висит неделями, среднее останется приличным, а клиенты запомнят недели. Рядом со средним нужен девяностый процентиль — время, за которое закрывается девять заявок из десяти.

**Время в работе и время в ожидании — раздельно.** Заявка, ждущая клиента, и заявка, ждущая свободного инженера, в отчёте выглядят одинаково, а означают противоположное.

На выходе — небольшая таблица по маршрутам: медиана и p90 первого ответа и решения, доля заявок без первого ответа вовсе. Здесь же обычно обнаруживается, что часть потока не имеет заявки: вопросы в общем чате, звонки на личный номер. Они невидимы для метрик, но занимают время команды.

<!-- вилка: цифры фактической реакции по каналам — медиана и p90 первого ответа и решения, доля заявок без первого ответа. -->

## Baseline из трекера

Полный список полей выгрузки — в статье [«Baseline раньше целей»](/ru/blog/lead/support-lead-baseline-first/). В первый месяц достаточно четырёх разрезов:

| Разрез | Вопрос, на который отвечает | Что делать с ответом |
| --- | --- | --- |
| Объём и структура потока | Сколько обращений и какого рода: инциденты, вопросы, запросы на изменение | Понять, какие маршруты вообще нужны |
| Критичность | Как распределены приоритеты и какая доля заявок считается критичной | Найти очередь, которая держит риск |
| Возвраты и реопены | Какая доля заявок открывается повторно | Отделить скорость от качества решения |
| Возраст бэклога | Сколько заявок висит дольше норматива | Увидеть тихие нарушения и накопленный долг |

Они дают масштаб и одну-две гипотезы об узком месте — с ними можно идти к команде с вопросом, а не с обвинением. Все цифры считаются за одно окно из одного источника, определения записаны рядом с таблицей: через квартал вопрос «а как считали тогда» должен иметь ответ в документе, а не в чьей-то памяти.

<!-- вилка: собственные выгрузки первого месяца — какие разрезы взяли, за какой период, где лежит таблица. -->

## Перечень рисков

Не реестр на сто строк, а короткий список того, что сломается первым. Пройдите по карте и задайте каждой точке три вопроса:

- **Что будет, если объём вырастет вдвое?** Какая очередь встанет первой, где ручная операция станет бутылочным горлышком.
- **Что будет, если один человек исчезнет на две недели?** Не только инженер: владелец интеграции, единственный, кто умеет выгружать отчёт.
- **Что будет, если откажет внешняя система?** Трекер, почтовый шлюз, телефония. Часть маршрутов после отказа теряет обращения.

Получается три-пять позиций, у каждой — признак, что риск начал реализовываться, и первое действие. Разделите риски на те, что лечатся внутри поддержки, и те, что требуют решения вовне: первые идут в план команды, вторые — в разговор с руководством. Без этого разделения перечень остаётся списком жалоб.

<!-- вилка: три главных риска из собственного перечня — что сломается первым при росте потока и почему. -->

## Артефакты первого месяца

```mermaid
flowchart TD
    P["Путь клиента пройден каждым каналом"]:::neutral --> M["Карта сервиса на одну страницу"]:::neutral
    M --> T["Замер фактической реакции по маршрутам"]:::neutral
    M --> B["Минимальный baseline из трекера"]:::neutral
    T --> R["Перечень рисков с признаком и действием"]:::neutral
    B --> R
    R --> F["Первый приоритет квартала"]:::good
```

К концу месяца у лида четыре артефакта, и ни один не требует бюджета: карта сервиса на одну страницу, таблица фактической реакции, минимальный baseline и перечень рисков. Они отвечают на вопрос любого руководителя «что происходит в сервисе» не впечатлением, а описанием.

Следующий шаг — чтобы каждое обращение попадало в свой маршрут с первого касания, а не после двух передач и одного возврата. Об этом — [«Триаж при первом касании: категория, критичность, маршрут»](/ru/blog/lead/support-lead-triage-first-touch/). Хорошая диагностика заканчивается фразой «теперь понятно, что делать первым». Если её нет, вы описали сервис, но не посмотрели на него глазами клиента.

<!-- lang:en -->

## Introduction

I spent my first month as a support lead on processes. The processes described a tidy service — a ticket arrives in the tracker, lands in the right queue, an engineer answers on time. Real life held another: half the requests started in chat with "quick question," some never reached the tracker, and the deadlines everyone considered met were counted by a definition nobody remembered.

This gap isn't a sign of a bad team but the normal state of a system no one ever described as a whole. The trouble starts when the lead arrives with an improvement plan and there's nothing to apply it to. This article is about the step that precedes ["Baseline before goals"](/en/blog/lead/support-lead-baseline-first/) and ["A support lead's year by quarters"](/en/blog/lead/support-lead-year-roadmap/): how to get a description of the service and its point A in the first weeks, with no time, no data and no approval for big changes.

The first month's diagnosis answers two questions: what the customer sees on the way to a solution, and how long they actually wait at each step. The service map answers the first; measuring the actual response answers the second.

## Walking the customer journey through every channel

Write to your own support as a customer — by email, through the portal, by phone, in chat — and record what happens. From the inside you don't see:

- **How much you need to know just to send a request.** Does the form require a contract number the customer doesn't remember? Does the category list include their case?
- **What comes back after sending.** An auto-reply with a ticket number, or silence. The missing auto-reply is what produces the second email and the phone call.
- **Whether the customer sees a status.** If not, every status question becomes a new request and a new unit of load.
- **What happens when they go quiet.** The customer didn't answer a clarifying question: is the ticket waiting for them, the engineer, or nobody? That answer often explains half the "old" tickets.
- **Where the path breaks.** The form goes nowhere, the phone after hours says "call back later," the chat closes without an answer.

Everything you record fits on one page: entry channels, customer steps, waiting points, internal handoffs, dead ends with no answer, and measurement points — events from which time can be counted. A map without numbers isn't a diagnosis yet, but it already shows that "support" isn't one queue but several routes with different speeds. So each route must be measured separately.

Separately, walk the path after resolution: closure, the summary email, a repeat request on the same topic. A second round of the same question is the most honest quality indicator, and it's almost never described in the process.

## Measuring the actual response

The second step is to measure how long the customer actually waits: by events in the tracker, not by the standard or by feel. Three rules keep the measurement from turning into an argument about words.

**Definition before number.** Is "first response" an auto-reply, a template acknowledgement, or a substantive answer? Is "resolution" closure by the engineer, confirmation by the customer, or a timeout? Until the definition is written down, every side will be right.

**Customers don't wait for the average.** If most tickets close quickly and some hang for weeks, the average stays decent while customers remember the weeks. Next to the average you need the 90th percentile — the time within which nine tickets out of ten close.

**Time in work and time waiting — separately.** A ticket waiting for the customer and one waiting for a free engineer look the same in a report and mean opposite things.

The output is a small table per route: median and p90 for first response and resolution, and the share of tickets with no first response at all. This is also where you usually find that part of the flow has no ticket: questions in a shared chat, calls to a personal number. They're invisible to metrics but take the team's time.

<!-- вилка: цифры фактической реакции по каналам — медиана и p90 первого ответа и решения, доля заявок без первого ответа. -->

## Baseline from the tracker

The full field list is in ["Baseline before goals"](/en/blog/lead/support-lead-baseline-first/). In the first month four cuts are enough:

| Cut | The question it answers | What to do with the answer |
| --- | --- | --- |
| Volume and flow structure | How many requests and of what kind: incidents, questions, change requests | Understand which routes are needed at all |
| Priority | How priorities are distributed and what share counts as critical | Find the queue that holds the risk |
| Reopens and returns | What share of tickets gets reopened | Separate speed from solution quality |
| Backlog age | How many tickets sit past the standard | See silent breaches and accumulated debt |

They give the scale and one or two hypotheses about the bottleneck — enough to go to the team with a question rather than an accusation. All numbers are counted over one window from one source, with definitions written next to the table: a quarter later, "how did we count back then" must be answered by a document, not someone's memory.

<!-- вилка: собственные выгрузки первого месяца — какие разрезы взяли, за какой период, где лежит таблица. -->

## The risk list

Not a hundred-line register but a short list of what breaks first. Walk the map and ask each point three questions:

- **What if volume doubles?** Which queue stalls first, where a manual operation becomes the bottleneck.
- **What if one person disappears for two weeks?** Not only an engineer: the integration owner, the only one who can export the report.
- **What if an external system fails?** The tracker, the mail gateway, telephony. Some routes lose requests after a failure.

You get three to five items, each with a signal that the risk has started to materialize and a first action. Split the risks into those fixed inside support and those that need decisions outside it: the first go into the team's plan, the second into the conversation with management. Without that split the list stays a list of complaints.

<!-- вилка: три главных риска из собственного перечня — что сломается первым при росте потока и почему. -->

## Artifacts of the first month

```mermaid
flowchart TD
    P["Customer journey walked through every channel"]:::neutral --> M["Service map on one page"]:::neutral
    M --> T["Actual response measured per route"]:::neutral
    M --> B["Minimal baseline from the tracker"]:::neutral
    T --> R["Risk list with signal and action"]:::neutral
    B --> R
    R --> F["First priority of the quarter"]:::good
```

By the end of the month the lead has four artifacts, none of which needs a budget: a one-page service map, an actual-response table, a minimal baseline and a risk list. They answer any manager's question "what is going on in the service" with a description rather than an impression.

The next step is for every request to land on its route at the first touch, not after two handoffs and a return. That's ["Triage at first touch: category, priority, route"](/en/blog/lead/support-lead-triage-first-touch/). A good diagnosis ends with "now it's clear what to do first." If it doesn't, you've described the service but haven't looked at it through the customer's eyes.

<!-- lang:he -->

## מבוא

את החודש הראשון בתפקיד מנהל תמיכה ביליתי על נהלים. בנהלים חי שירות מסודר — פנייה מגיעה למערכת, נופלת לתור הנכון, מוקדן עונה בזמן. במציאות חי שירות אחר: חצי מהפניות התחילו בצ'אט במשפט "אפשר שאלה", חלק מהבקשות לא הגיעו למערכת, והמועדים שכולם חשבו שנענו נספרו לפי הגדרה שאיש לא זכר.

הפער הזה אינו סימן לצוות גרוע, אלא מצב תקין של מערכת שאיש לא תיאר בשלמותה. הבעיה מתחילה כשמנהל התמיכה מגיע עם תוכנית שיפור ואין להיכן להחיל אותה. המאמר הזה עוסק בצעד שקודם ל־["בסיס לפני מטרות"](/he/blog/lead/support-lead-baseline-first/) ול־["שנה של מנהל תמיכה לפי רבעונים"](/he/blog/lead/support-lead-year-roadmap/): איך להשיג בשבועות הראשונים תיאור של השירות ואת נקודת המוצא שלו, בלי זמן, בלי נתונים ובלי אישור לשינויים גדולים.

אבחון החודש הראשון עונה על שתי שאלות: מה הלקוח רואה בדרך לפתרון, וכמה הוא באמת ממתין בכל שלב. על הראשונה עונה מפת השירות, ועל השנייה — מדידת התגובה בפועל.

## לעבור את מסלול הלקוח בכל ערוץ

כתבו לתמיכה שלכם כלקוח — בדואר, דרך הפורטל, בטלפון, בצ'אט — ורשמו מה קורה. מבפנים לא רואים:

- **כמה צריך לדעת רק כדי לשלוח פנייה.** האם הטופס דורש מספר חוזה שהלקוח לא זוכר? האם ברשימת הקטגוריות יש את המקרה שלו?
- **מה חוזר אחרי השליחה.** מענה אוטומטי עם מספר פנייה, או שתיקה. דווקא היעדר המענה האוטומטי יוצר את המכתב השני ואת שיחת הטלפון.
- **האם הלקוח רואה סטטוס.** אם לא, כל שאלה על סטטוס הופכת לפנייה חדשה וליחידת עומס חדשה.
- **מה קורה כשהוא שותק.** הלקוח לא ענה על שאלת הבהרה: הפנייה ממתינה לו, למוקדן או לאיש? התשובה מסבירה לעתים קרובות חצי מהפניות ה"ישנות".
- **איפה המסלול נשבר.** הטופס נשלח לשום מקום, הטלפון מחוץ לשעות העבודה אומר "התקשרו מאוחר יותר", הצ'אט נסגר בלי תשובה.

כל מה שרשמתם נכנס לעמוד אחד: ערוצי כניסה, צעדי הלקוח, נקודות המתנה, העברות פנימיות, מבואות סתומים ונקודות מדידה — אירועים שלפיהם אפשר למדוד זמן. מפה בלי מספרים אינה אבחון עדיין, אבל כבר רואים עליה ש"תמיכה" אינה תור אחד אלא כמה מסלולים במהירויות שונות. לכן צריך למדוד כל מסלול בנפרד.

עברו גם את המסלול שאחרי הפתרון: סגירה, מכתב סיכום, פנייה חוזרת באותו נושא. סבב שני של אותה שאלה הוא המדד הכי כן לאיכות, והוא כמעט אף פעם לא מתואר בנוהל.

## מדידת התגובה בפועל

הצעד השני הוא למדוד כמה הלקוח באמת ממתין: לפי אירועים במערכת, לא לפי הנוהל ולא לפי תחושה. שלושה כללים מונעים מהמדידה להפוך לוויכוח על מילים.

**הגדרה לפני מספר.** "תגובה ראשונה" — מענה אוטומטי, אישור תבניתי או תשובה לגוף העניין? "פתרון" — סגירה בידי המוקדן, אישור הלקוח או תום המועד? כל עוד ההגדרה לא כתובה, כל צד יהיה צודק.

**הלקוח לא ממתין לממוצע.** אם רוב הפניות נסגרות מהר וחלקן תלוי שבועות, הממוצע נשאר סביר והלקוחות זוכרים את השבועות. לצד הממוצע צריך אחוזון תשעים — הזמן שבתוכו נסגרות תשע פניות מעשר.

**זמן בעבודה וזמן המתנה — בנפרד.** פנייה שממתינה ללקוח ופנייה שממתינה למוקדן פנוי נראות בדוח אותו דבר ומשמען הפוך.

התוצאה: טבלה קטנה לפי מסלולים — חציון ואחוזון 90 לתגובה ראשונה ולפתרון, וחלק הפניות שלא קיבלו תגובה ראשונה בכלל. כאן גם מתברר בדרך כלל שלחלק מהזרימה אין פנייה: שאלות בצ'אט משותף, שיחות למספר אישי. הן שקופות למדדים, אבל גוזלות את זמן הצוות.

<!-- вилка: цифры фактической реакции по каналам — медиана и p90 первого ответа и решения, доля заявок без первого ответа. -->

## בסיס מהמערכת

רשימת השדות המלאה נמצאת במאמר ["בסיס לפני מטרות"](/he/blog/lead/support-lead-baseline-first/). בחודש הראשון מספיקים ארבעה חתכים:

| חתך | השאלה שהוא עונה עליה | מה עושים עם התשובה |
| --- | --- | --- |
| היקף ומבנה הזרימה | כמה פניות ומאיזה סוג: תקלות, שאלות, בקשות שינוי | להבין אילו מסלולים בכלל דרושים |
| דחיפות | איך מתפלגות העדיפויות ואיזה חלק נחשב קריטי | למצוא את התור שמחזיק את הסיכון |
| פתיחות חוזרות | איזה חלק מהפניות נפתח שוב | להפריד בין מהירות לאיכות הפתרון |
| גיל תור הפניות | כמה פניות ממתינות מעבר לנוהל | לראות הפרות שקטות וחוב שהצטבר |

הם נותנים קנה מידה והשערה אחת או שתיים לגבי צוואר הבקבוק — מספיק כדי לבוא לצוות עם שאלה ולא עם האשמה. כל המספרים נספרים על אותו חלון מאותו מקור, וההגדרות כתובות ליד הטבלה: בעוד רבעון לשאלה "איך ספרנו אז" צריכה להיות תשובה במסמך, לא בזיכרון של מישהו.

<!-- вилка: собственные выгрузки первого месяца — какие разрезы взяли, за какой период, где лежит таблица. -->

## רשימת הסיכונים

לא מרשם של מאה שורות, אלא רשימה קצרה של מה שיישבר ראשון. עברו על המפה ושאלו כל נקודה שלוש שאלות:

- **מה יקרה אם ההיקף יוכפל?** איזה תור ייעצר ראשון, איפה פעולה ידנית תהפוך לצוואר בקבוק.
- **מה יקרה אם אדם אחד ייעלם לשבועיים?** לא רק מוקדן: בעל האינטגרציה, היחיד שיודע להפיק את הדוח.
- **מה יקרה אם מערכת חיצונית תיפול?** המערכת, שער הדואר, הטלפוניה. חלק מהמסלולים מאבדים פניות אחרי נפילה.

יוצאות שלוש עד חמש שורות, ולכל אחת סימן שהסיכון התחיל להתממש ופעולה ראשונה. הפרידו בין סיכונים שמטופלים בתוך התמיכה לבין כאלה שדורשים החלטה מבחוץ: הראשונים נכנסים לתוכנית הצוות, האחרונים — לשיחה עם ההנהלה. בלי ההפרדה הזאת הרשימה נשארת רשימת תלונות.

<!-- вилка: три главных риска из собственного перечня — что сломается первым при росте потока и почему. -->

## תוצרי החודש הראשון

```mermaid
flowchart TD
    P["מסלול הלקוח עבר בכל ערוץ"]:::neutral --> M["מפת שירות בעמוד אחד"]:::neutral
    M --> T["מדידת תגובה בפועל לפי מסלולים"]:::neutral
    M --> B["בסיס מינימלי מהמערכת"]:::neutral
    T --> R["רשימת סיכונים עם סימן ופעולה"]:::neutral
    B --> R
    R --> F["העדיפות הראשונה של הרבעון"]:::good
```

בסוף החודש יש למנהל התמיכה ארבעה תוצרים, ואף אחד מהם לא דורש תקציב: מפת שירות בעמוד אחד, טבלת תגובה בפועל, בסיס מינימלי ורשימת סיכונים. הם עונים על השאלה של כל ממונה "מה קורה בשירות" בתיאור ולא ברושם.

הצעד הבא — שכל פנייה תיפול למסלול שלה כבר במגע הראשון, ולא אחרי שתי העברות וחזרה אחת. על כך במאמר ["מיון במגע ראשון: קטגוריה, דחיפות, מסלול"](/he/blog/lead/support-lead-triage-first-touch/). אבחון טוב נגמר במשפט "עכשיו ברור מה עושים קודם". אם המשפט הזה חסר, תיארתם את השירות אבל לא הסתכלתם עליו בעיני הלקוח.
