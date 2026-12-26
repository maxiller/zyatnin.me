---
slug: email-only-response-sla
view: leader
date: 2026-02-07
updated: 2026-12-26
tags: [sla, support-management]
translations:
  ru:
    title: "SLA на реакцию, имея только почту"
    excerpt: "Как измерить время первой реакции инженера без тикет-системы: цепочки писем Exchange, расчёт FRT в Power BI и эскалации через PagerDuty."
  en:
    title: "Response-time SLA when all you have is email"
    excerpt: "How to measure first-response time without a ticketing system: Exchange email threads, FRT calculated in Power BI, and escalations through PagerDuty."
  he:
    title: "SLA לזמן תגובה כשיש רק אימייל"
    excerpt: "איך למדוד זמן תגובה ראשונה בלי מערכת טיקטים: שרשורי אימייל ב-Exchange, חישוב FRT ב-Power BI והסלמות דרך PagerDuty."
---

<!-- lang:ru -->

Обращения приходят в общий ящик, инженеры отвечают из Outlook, а в договоре стоит {{SLA | Service Level Agreement — соглашение об уровне сервиса с клиентом}} на время реакции. Тикет-системы нет, но измерить реакцию можно: всё нужное уже есть в письмах.

## Что считать реакцией

Метрика называется first response time (FRT): время от письма клиента до первого содержательного ответа инженера. Автоответ «ваше письмо получено» не считается. Согласуйте это с клиентом заранее, вместе с рабочими часами: «два часа» могут означать и календарные, и рабочие.

## Как посчитать по письмам

В Exchange у писем есть `ConversationId`, который связывает цепочку, отправитель, получатели и время.

1. Сгруппируйте письма по `ConversationId`.
2. Отметьте входящие с домена клиента и исходящие от инженеров.
3. Вычтите время первого письма клиента из времени первого ответа инженера.

Опирайтесь на заголовки. В тексте мешают подписи и цитаты. Автоответы часто можно узнать по заголовкам вроде `Auto-Submitted`, внутренние письма отсекаются по домену.

## Отчёт в Power BI

Power Query забирает письма через коннектор Exchange или Graph API и раскладывает их в две таблицы: сообщения и цепочки. Дальше на DAX считаются медиана и девяностый процентиль FRT, доля цепочек, уложившихся в SLA, и разбивка по дням недели.

## Ночью нужен PagerDuty

Почта дежурного не разбудит. Письмо в критический ящик создаёт событие в PagerDuty, и дальше работает его график эскалаций. Заодно появляется вторая метрика: через сколько дежурный подтвердил событие.

## Где считать сложно

- **Группа рассылки.** Ответившим считается тот, кто написал клиенту.
- **Пересылка во внешнюю систему.** Цепочка рвётся, отмечайте такие отдельно.
- **Праздники.** Одно письмо, пролежавшее выходные, портит среднее. Смотрите медиану и процентиль.

Такой связки хватает, чтобы увидеть, где узкое место, какой день перегружен и нужна ли вторая линия. С этими цифрами проще обосновать и покупку тикет-системы.

<!-- lang:en -->

Requests arrive in a shared mailbox, engineers reply from Outlook, and the contract contains a response-time {{SLA | Service Level Agreement: an agreement with the client on the level of service}}. There is no ticketing system, but you can still measure response time: everything you need is already in the emails.

## What counts as a response

The metric is called first response time (FRT): the time from the client's email to the engineer's first meaningful answer. The auto-reply "we have received your email" doesn't count. Agree on this with the client in advance, along with business hours: "two hours" can mean calendar hours or working hours.

## How to calculate it from emails

Emails in Exchange have a `ConversationId` that links a thread, a sender, recipients, and a time.

1. Group emails by `ConversationId`.
2. Mark incoming ones from the client's domain and outgoing ones from engineers.
3. Subtract the time of the client's first email from the time of the engineer's first reply.

Rely on the headers. In the text, signatures and quotes get in the way. Auto-replies can often be recognized by headers such as `Auto-Submitted`, and internal emails are filtered out by domain.

## A report in Power BI

Power Query retrieves the emails through the Exchange connector or the Graph API and puts them in two tables: messages and threads. DAX then calculates the median and 90th percentile of FRT, the share of threads within the SLA, and a breakdown by day of the week.

## At night you need PagerDuty

Email won't wake the person on duty. An email to the critical mailbox creates an event in PagerDuty, and its escalation schedule takes over. You also get a second metric: how long it took to acknowledge the event.

## Where counting gets hard

- **Distribution groups.** The responder is whoever wrote to the client.
- **Forwarding to an external system.** The thread breaks; mark these separately.
- **Holidays.** One email left over a long weekend distorts the average. Look at the median and the percentile.

This setup is enough to see where the bottleneck is, which day is overloaded, and whether you need a second line. These numbers also make it easier to justify buying a ticketing system.

<!-- lang:he -->

הפניות מגיעות לתיבה משותפת, המהנדסים עונים מ-Outlook, ובחוזה כתוב {{SLA | Service Level Agreement: הסכם עם הלקוח על רמת השירות}} לזמן תגובה. אין מערכת טיקטים, אבל אפשר למדוד את התגובה: כל מה שצריך כבר נמצא במיילים.

## מה נחשב תגובה

המדד נקרא first response time (FRT): הזמן מהמייל של הלקוח ועד התשובה העניינית הראשונה של המהנדס. המענה האוטומטי «המייל שלך התקבל» לא נחשב. סכמו על כך עם הלקוח מראש, יחד עם שעות העבודה: «שעתיים» יכולות להיות שעות קלנדריות או שעות עבודה.

## איך מחשבים מהמיילים

ב-Exchange לכל מייל יש `ConversationId` שמקשר את השרשור, שולח, נמענים וזמן.

1. קבצו את המיילים לפי `ConversationId`.
2. סמנו נכנסים מהדומיין של הלקוח ויוצאים מהמהנדסים.
3. חסרו את זמן המייל הראשון של הלקוח מזמן התשובה הראשונה של המהנדס.

הסתמכו על הכותרות. בטקסט מפריעות חתימות וציטוטים. מענה אוטומטי אפשר לרוב לזהות לפי כותרות כמו `Auto-Submitted`, ומיילים פנימיים מסננים לפי דומיין.

## דוח ב-Power BI

Power Query מושך את המיילים דרך מחבר Exchange או Graph API ומסדר אותם בשתי טבלאות: הודעות ושרשורים. משם מחשבים ב-DAX את החציון והאחוזון התשעים של FRT, את חלק השרשורים שעמדו ב-SLA ופילוח לפי ימי השבוע.

## בלילה צריך PagerDuty

מייל לא יעיר את התורן. מייל לתיבה הקריטית יוצר אירוע ב-PagerDuty, ומשם פועל לוח ההסלמות שלו. כך מתקבל גם מדד שני: תוך כמה זמן התורן אישר את האירוע.

## איפה קשה לספור

- **קבוצת תפוצה.** העונה הוא מי שכתב ללקוח.
- **העברה למערכת חיצונית.** השרשור נקטע, סמנו אותו בנפרד.
- **חגים.** מייל אחד שחיכה סוף שבוע ארוך מעוות את הממוצע. הסתכלו על החציון ועל האחוזון.

זה מספיק כדי לראות איפה צוואר הבקבוק, איזה יום עמוס מדי והאם צריך קו שני. עם המספרים האלה קל יותר גם להצדיק רכישה של מערכת טיקטים.
