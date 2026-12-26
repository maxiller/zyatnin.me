---
slug: support-lead-blameless-postmortem
view: leader
date: 2027-01-05
tags: [process, team-leadership]
series: support-strategy
part: 10
translations:
  ru:
    title: "Разбор инцидента: хронология без имён"
    excerpt: "Как провести blameless-разбор: что записать, почему роли лучше фамилий, как отличить техническую причину от организационной и не потерять действия."
  en:
    title: "An incident review with a timeline without names"
    excerpt: "How to run a blameless review: what to write down, why roles work better than names, how to tell the technical cause from the organizational one, and how not to lose the actions."
  he:
    title: "ניתוח תקלה: ציר זמן בלי שמות"
    excerpt: "איך עורכים ניתוח תקלה בלי האשמות: מה לרשום, למה תפקידים עדיפים על שמות, איך מבחינים בין סיבה טכנית לארגונית ואיך לא מאבדים את הפעולות."
---

<!-- lang:ru -->

Если разбор начинается с вопроса «кто это сделал», в следующий раз о сбое расскажут позже. Человек, которого назвали виноватым, обычно просто последний в цепочке: он не писал регламент и не настраивал мониторинг, который показывал зелёный статус.

В разборе без обвинений (blameless) обсуждают решения и условия, в которых их принимали.

## Что записать

1. **Влияние.** Кого задело, что не работало и сколько времени.
2. **Хронология.** Время берите из заявок, мониторинга и чата дежурных. Память подгоняет события под известный финал.
3. **Техническая причина.** Что сломалось.
4. **Организационная причина.** Почему это пропустили.
5. **Что сработало.** Это поможет повторить удачное.
6. **Действия.** У каждого имя и дата.

Разбирайте в первые рабочие дни. Ведёт тот, кто не участвовал в восстановлении.

## Роли вместо фамилий

Сравните две записи:

- «Иванов не проверил срок сертификата»;
- «дежурный инженер не получил уведомления, что сертификат истекает».

После первой обсуждают, внимателен ли Иванов. После второй понятно, что настраивать.

Для каждого шага записывайте, что человек знал в тот момент. Тогда решение не будут судить по сведениям, которые появились позже. Если участники помнят по-разному, оставьте обе версии: значит, информация до кого-то не дошла.

Имена нужны только в списке действий.

## Пример

**Влияние.** Письма клиентов не доходят до поддержки, остальные каналы работают.

**Хронология.** На почтовом шлюзе прошло плановое изменение, мониторинг зелёный. За смену пришло несколько похожих жалоб, каждую разбирали отдельно. Инженер второй линии заметил, что все они начались после изменения.

**Техническая причина.** В цепочке остался промежуточный сертификат с истёкшим сроком, и часть почтовых серверов отказывалась соединяться.

**Организационная причина.** После изменения никто не проверял, приходит ли письмо. Мониторинг смотрел только на доступность порта. У первой линии не было правила, когда похожие жалобы считать одним инцидентом.

**Действия.** Эксплуатация добавляет пробное письмо после каждого изменения. Поддержка вносит правило о похожих жалобах в триаж. Инфраструктура добавляет проверку цепочки сертификатов в регламент.

## Чтобы действия не потерялись

Заведите их в общем трекере и ограничьтесь пятью-семью. Следующий разбор начинайте с их статуса. Если срок прошёл, выясните, что помешало: возможно, действию не дали приоритет.

Причины, которые поддержка не может исправить сама, переносите в [карточку проблемы](/ru/blog/lead/support-lead-recurring-problems/).

<!-- lang:en -->

If a review starts with "who did this?", next time you will hear about the failure later. The person named as guilty is usually just the last in the chain: they didn't write the procedure or set up the monitoring that showed green.

A blameless review discusses decisions and the conditions they were made in.

## What to write down

1. **Impact.** Who was affected, what didn't work, and for how long.
2. **Timeline.** Take the times from tickets, monitoring, and the on-call chat. Memory adjusts events to the known ending.
3. **Technical cause.** What broke.
4. **Organizational cause.** Why it was missed.
5. **What worked.** This helps repeat what went well.
6. **Actions.** Each has a name and a date.

Hold the review in the first business days. It is led by someone who didn't take part in the recovery.

## Roles instead of names

Compare two entries:

- "Ivanov didn't check the certificate's expiry date";
- "the on-call engineer received no notification that the certificate was expiring."

After the first, people discuss whether Ivanov is attentive. After the second, it's clear what to set up.

For each step, write what the person knew at that moment. Then the decision won't be judged by information that appeared later. If participants remember it differently, keep both versions: it means the information didn't reach someone.

Names are needed only in the list of actions.

## An example

**Impact.** Client emails don't reach support; the other channels work.

**Timeline.** A planned change was made on the mail gateway, and monitoring is green. Several similar complaints came in during the shift, and each was handled separately. A second-line engineer noticed that all of them started after the change.

**Technical cause.** An expired intermediate certificate was left in the chain, and some mail servers refused to connect.

**Organizational cause.** Nobody checked after the change whether an email arrives. Monitoring looked only at port availability. The first line had no rule for when to treat similar complaints as one incident.

**Actions.** Operations adds a test email after every change. Support adds a rule about similar complaints to triage. Infrastructure adds a certificate chain check to the procedure.

## Keeping the actions from getting lost

Create them in the shared tracker and stop at five to seven. Start the next review with their status. If a date has passed, find out what got in the way: perhaps the action was never given priority.

Causes that support can't fix itself go into a [problem card](/en/blog/lead/support-lead-recurring-problems/).

<!-- lang:he -->

אם ניתוח מתחיל בשאלה «מי עשה את זה», בפעם הבאה יספרו לכם על התקלה מאוחר יותר. מי שסומן כאשם הוא בדרך כלל רק האחרון בשרשרת: הוא לא כתב את הנוהל ולא הגדיר את הניטור שהראה ירוק.

בניתוח בלי האשמות (blameless) מדברים על ההחלטות ועל התנאים שבהם התקבלו.

## מה לרשום

1. **השפעה.** מי נפגע, מה לא עבד וכמה זמן.
2. **ציר זמן.** קחו את הזמנים מהפניות, מהניטור ומצ'אט התורנים. הזיכרון מתאים את האירועים לסוף הידוע.
3. **סיבה טכנית.** מה התקלקל.
4. **סיבה ארגונית.** למה פספסו את זה.
5. **מה עבד.** זה עוזר לחזור על מה שהצליח.
6. **פעולות.** לכל אחת שם ותאריך.

ערכו את הניתוח בימי העבודה הראשונים. מוביל אותו מי שלא השתתף בשחזור.

## תפקידים במקום שמות

השוו בין שני רישומים:

- «איוונוב לא בדק את תוקף האישור»;
- «המהנדס התורן לא קיבל התראה שתוקף האישור עומד לפוג».

אחרי הראשון מדברים על השאלה אם איוונוב קשוב. אחרי השני ברור מה להגדיר.

לכל צעד כתבו מה האדם ידע באותו רגע. כך לא ישפטו את ההחלטה לפי מידע שהופיע אחר כך. אם המשתתפים זוכרים אחרת, השאירו את שתי הגרסאות: פירוש הדבר שהמידע לא הגיע למישהו.

שמות נחוצים רק ברשימת הפעולות.

## דוגמה

**השפעה.** מיילים של לקוחות לא מגיעים לתמיכה, שאר הערוצים עובדים.

**ציר זמן.** בשער הדואר בוצע שינוי מתוכנן, הניטור ירוק. במשמרת הגיעו כמה תלונות דומות, וכל אחת טופלה בנפרד. מהנדס מהקו השני שם לב שכולן התחילו אחרי השינוי.

**סיבה טכנית.** בשרשרת נשאר אישור ביניים שפג תוקפו, וחלק משרתי הדואר סירבו להתחבר.

**סיבה ארגונית.** אחרי השינוי אף אחד לא בדק אם מייל מגיע. הניטור בדק רק שהפורט זמין. לקו הראשון לא היה כלל מתי להתייחס לתלונות דומות כאל תקלה אחת.

**פעולות.** התפעול מוסיף מייל ניסיון אחרי כל שינוי. התמיכה מוסיפה למיון כלל על תלונות דומות. התשתיות מוסיפות לנוהל בדיקה של שרשרת האישורים.

## כדי שהפעולות לא ילכו לאיבוד

פתחו אותן במערכת המשותפת והסתפקו בחמש עד שבע. את הניתוח הבא התחילו בסטטוס שלהן. אם המועד עבר, בררו מה הפריע: אולי הפעולה לא קיבלה עדיפות.

סיבות שהתמיכה לא יכולה לתקן בעצמה מעבירים ל[כרטיס בעיה](/he/blog/lead/support-lead-recurring-problems/).
