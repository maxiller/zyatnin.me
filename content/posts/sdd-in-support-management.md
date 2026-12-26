---
slug: sdd-in-support-management
view: leader
date: 2026-11-19
updated: 2026-12-26
tags: [spec-driven-dev, support-management, process]
translations:
  ru:
    title: "Спека вместо просьбы: SDD в работе лида поддержки"
    excerpt: "Лид поддержки не пишет код, но каждый день ставит задачи. Четыре блока, которые спасают от переделок, и история отчёта, построенного не за тем."
  en:
    title: "A spec instead of a request: SDD in a support lead's work"
    excerpt: "A support lead doesn't write code but sets tasks every day. Four blocks that prevent rework, and the story of a report built for the wrong purpose."
  he:
    title: "מפרט במקום בקשה: SDD בעבודת מנהל תמיכה"
    excerpt: "מנהל תמיכה לא כותב קוד, אבל מגדיר משימות כל יום. ארבעה חלקים שחוסכים עבודה חוזרת, וסיפור על דוח שנבנה למטרה הלא נכונה."
---

<!-- lang:ru -->

Директор попросил отчёт о «болях» клиентов. Я построил инструмент, который собирал обращения, суммировал их за период и показывал динамику тем. На приёмке выяснилось, что нужна была таблица в Mattermost раз в неделю, чтобы обсуждать жалобы на планёрке. Это день работы, а ушло три недели.

Сделано всё было исправно. Я не спросил, зачем нужен отчёт.

С тех пор я пользуюсь в поддержке приёмом из {{SDD | spec-driven development, разработка от спецификации: сначала требование, потом код}}: до начала работы записываю короткую спеку.

## Четыре блока

| Блок | На какой вопрос отвечает | Как было бы с отчётом |
| --- | --- | --- |
| Зачем | Какую проблему решаем и для кого | Команда раз в неделю обсуждает жалобы клиентов |
| Что | Что произойдёт, когда и с какими данными | Обращения за неделю приходят в канал, сгруппированные по темам |
| Критерий приёмки | Как проверить, что готово | Посторонний человек находит нужную жалобу за минуту |
| Что не входит | Чего не делаем сейчас | Дашборд, тренды, автоматическая суммаризация |

Добавьте владельца и дату. Владелец решает, как правильно, если исполнитель и заказчик поняли текст по-разному.

Критерий «должно работать» проверить нельзя. Для уведомлений о зависших заявках годится такой: «заявка второй критичности без ответа 30 минут даёт одно сообщение дежурному, повтор через 15 минут, не больше двух повторов, после ответа ни одного». Без последней части бот быстро завалит канал, и его отключат.

## Сколько писать

| Случай | Объём |
| --- | --- |
| Инцидент | Одна строка после того, как потушили: как поймём, что не повторится |
| Обычная заявка | Полстраницы |
| Квартальная работа | Спека, план и список задач |

Если делать будете сами, хватит критерия приёмки. Спека нужна, чтобы передать работу другому.

## Как этим пользоваться

**До начала** попросите исполнителя пересказать задачу своими словами. Если пересказ разошёлся с текстом, правьте текст.

**На приёмке** идите по критериям. Что не совпало, исправляйте в спеке, чтобы следующий человек не читал устаревшее.

**Раз в квартал** возьмите пару старых регламентов и сверьте с тем, как работают на самом деле.

Полезно это или нет, видно по двум числам: сколько работ вернулось с «сделали не то» и сколько вопросов задали уже после старта. Количество спек считать не нужно.

Тот же подход на коде я разобрал в [серии о SDD](/ru/blog/dev/sdd-01-constitution-and-specs/).

<!-- lang:en -->

The director asked for a report on clients' "pains." I built a tool that collected requests, summarized them for a period, and showed how topics changed. At acceptance it turned out that what was needed was a table in Mattermost once a week, to discuss complaints at the team meeting. That is a day of work, and I had spent three weeks.

Everything was built properly. I just hadn't asked what the report was for.

Since then I have used a technique from {{SDD | spec-driven development: the requirement first, then the code}} in support: I write a short spec before work starts.

## Four blocks

| Block | The question it answers | How it would look for the report |
| --- | --- | --- |
| Why | What problem we are solving and for whom | The team discusses client complaints once a week |
| What | What will happen, when, and with what data | The week's requests arrive in the channel, grouped by topic |
| Acceptance criterion | How to check that it's done | An outsider finds the complaint they need within a minute |
| What's not included | What we're not doing now | A dashboard, trends, automatic summaries |

Add an owner and a date. The owner decides what is right if the person doing the work and the person who asked read the text differently.

You can't verify a criterion like "it should work." For notifications about stuck tickets, this one is good: "a severity-two ticket with no reply for 30 minutes sends one message to the person on duty, repeats after 15 minutes, no more than two repeats, none after a reply." Without the last part, the bot will quickly flood the channel and be turned off.

## How much to write

| Case | Length |
| --- | --- |
| Incident | One line after the fire is out: how we'll know it won't happen again |
| Regular ticket | Half a page |
| Quarterly work | A spec, a plan, and a task list |

If you will do the work yourself, an acceptance criterion is enough. You need a spec to hand the work to someone else.

## How to use it

**Before the start,** ask the person doing the work to retell the task in their own words. If the retelling differs from the text, fix the text.

**At acceptance,** go through the criteria. Correct whatever didn't match in the spec, so that the next person doesn't read something outdated.

**Once a quarter,** take a couple of old procedures and compare them with how people actually work.

Two numbers show whether this helps: how many pieces of work came back as "that's not what we needed," and how many questions were asked after the start. There is no need to count specs.

I covered the same approach applied to code in the [SDD series](/en/blog/dev/sdd-01-constitution-and-specs/).

<!-- lang:he -->

המנהל ביקש דוח על ה«כאבים» של הלקוחות. בניתי כלי שאסף פניות, סיכם אותן לפי תקופה והראה איך הנושאים משתנים. בקבלה התברר שהיה צריך טבלה ב-Mattermost פעם בשבוע, כדי לדבר על התלונות בישיבת הצוות. זה יום עבודה, והשקעתי שלושה שבועות.

הכול נבנה כמו שצריך. פשוט לא שאלתי בשביל מה הדוח.

מאז אני משתמש בתמיכה בשיטה מתוך {{SDD | spec-driven development, פיתוח מונחה מפרט: קודם הדרישה, אחר כך הקוד}}: לפני תחילת העבודה אני כותב מפרט קצר.

## ארבעה חלקים

| חלק | על איזו שאלה הוא עונה | איך זה היה נראה בדוח |
| --- | --- | --- |
| למה | איזו בעיה פותרים ובשביל מי | הצוות מדבר פעם בשבוע על תלונות הלקוחות |
| מה | מה יקרה, מתי ועם אילו נתונים | הפניות של השבוע מגיעות לערוץ, מקובצות לפי נושא |
| קריטריון קבלה | איך בודקים שזה מוכן | אדם מבחוץ מוצא את התלונה הדרושה תוך דקה |
| מה לא כלול | מה לא עושים עכשיו | דשבורד, מגמות, סיכום אוטומטי |

הוסיפו אחראי ותאריך. האחראי מחליט מה נכון אם המבצע והמזמין הבינו את הטקסט אחרת.

את הקריטריון «צריך לעבוד» אי אפשר לבדוק. להתראות על פניות תקועות מתאים קריטריון כזה: «פנייה בחומרה שתיים בלי תשובה 30 דקות שולחת הודעה אחת לתורן, חזרה אחרי 15 דקות, לא יותר משתי חזרות, ואף הודעה אחרי תשובה». בלי החלק האחרון הבוט יציף מהר את הערוץ ויכבו אותו.

## כמה לכתוב

| מקרה | היקף |
| --- | --- |
| תקלה | שורה אחת אחרי הכיבוי: איך נדע שזה לא יחזור |
| פנייה רגילה | חצי עמוד |
| עבודה רבעונית | מפרט, תוכנית ורשימת משימות |

אם אתם עושים את העבודה בעצמכם, מספיק קריטריון קבלה. מפרט נחוץ כדי להעביר את העבודה לאחר.

## איך משתמשים בזה

**לפני ההתחלה** בקשו מהמבצע לספר את המשימה במילים שלו. אם הסיפור שונה מהטקסט, תקנו את הטקסט.

**בקבלה** עברו על הקריטריונים. מה שלא התאים, תקנו במפרט, כדי שהאדם הבא לא יקרא משהו מיושן.

**פעם ברבעון** קחו שניים-שלושה נהלים ישנים והשוו אותם לאופן שבו עובדים בפועל.

שני מספרים מראים אם זה מועיל: כמה עבודות חזרו עם «לא לזה התכוונו» וכמה שאלות נשאלו אחרי ההתחלה. אין צורך לספור מפרטים.

אותה גישה על קוד תיארתי ב[סדרה על SDD](/he/blog/dev/sdd-01-constitution-and-specs/).
