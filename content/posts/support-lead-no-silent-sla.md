---
slug: support-lead-no-silent-sla
view: leader
date: 2026-11-21
tags: [sla, process, kpi]
series: support-strategy
part: 7
translations:
  ru:
    title: "Ни одного тихого нарушения SLA: еженедельный контроль очереди"
    excerpt: "Тихое нарушение SLA разрушает доверие быстрее самого нарушения: три фильтра рисков, действие на каждый тикет и предупреждение до истечения срока."
  en:
    title: "Not one silent SLA breach: weekly queue control"
    excerpt: "A silent SLA breach destroys trust faster than the breach itself: three risk filters, one action per ticket, and a warning before the deadline runs out."
  he:
    title: "בלי הפרת SLA שקטה: בקרת תור שבועית"
    excerpt: "הפרת SLA שקטה שוברת אמון מהר יותר מההפרה עצמה: שלושה מסנני סיכון, פעולה לכל פנייה והתראה לפני שהמועד נגמר."
---

<!-- lang:ru -->

## Введение

О первом нарушении {{SLA | Service Level Agreement — соглашение об уровне сервиса с клиентом}} я узнал из письма клиента: «вы обещали ответить вчера». Заявка была в работе, инженер был занят другим, срок истёк незаметно.

Именно это слово — незаметно — и есть проблема. Нарушение срока неприятно, но объяснимо: случилось, разобрали, поправили. Нарушение, о котором первым узнал клиент, ломает веру в то, что сервис видит свою работу. Тихое нарушение — сбой не команды, а контроля: никто не смотрит на очередь, пока ещё можно что-то сделать.

## Почему нарушения находят клиенты

```mermaid
flowchart TD
    A["Срок приближается"]:::neutral --> B{"Кто-то смотрит на этот тикет?"}:::neutral
    B -->|"нет"| C["Срок истёк незаметно"]:::bad
    C --> D["Первым замечает клиент"]:::bad
    D --> E["Доверие падает быстрее, чем шёл срок"]:::bad
    B -->|"да"| F["Предупреждение и новый срок"]:::good
```

- **Трекер показывает статусы, а не риски.** Заявка «в работе» выглядит одинаково и за час до срока, и через неделю после него.
- **Смотрят на отчёт, а не на очередь.** Отчёт за прошлый месяц говорит, что уже случилось, а для предотвращения нужен список того, что случится на этой неделе.
- **Каждый думает, что смотрит кто-то другой.** Инженер считает, что сроки контролирует лид, лид — что ответственный инженер.
- **Срочное вытесняет важное.** Пока в очереди горит один инцидент, все остальные сроки продолжают идти — но внимания на них уже нет.

Парадокс в том, что чем меньше пожаров, тем меньше поводов смотреть в очередь целиком.

<!-- вилка: собственный случай тихого нарушения — как обнаружилось и чем закончилось. -->

## Три фильтра рисков

Контроль, который работает, прост до скуки: раз в неделю выгрузка из трекера прогоняется через три фильтра, и каждый попавший туда тикет получает действие.

| Фильтр | Что ищем | Действие |
| --- | --- | --- |
| Срок истекает | До норматива меньше четверти времени | Связаться с владельцем и выбрать: успеть или пересогласовать срок |
| Нет ответа | Тишина в тикете несколько дней | Вернуть владельцу и назначить срок следующего шага |
| Реопен | Заявка открыта повторно | Разобрать причину возврата, а не только симптом |

Первый фильтр самый важный: только здесь ещё можно успеть без последствий. В реопене счётчик времени обычно обнулён, а обещание клиенту — нет.

Главное правило: **на каждый тикет из фильтра — действие, а не отметка «посмотрели»**. Действий три: успеть, пересогласовать, эскалировать. Четвёртого — «подождать ещё» — не существует: это и есть механизм, которым рождаются тихие нарушения. Прогон занимает полчаса, и его ценность в привычке смотреть очередь целиком.

<!-- вилка: свои пороги фильтров и ритм прогона — когда и кем смотрится очередь. -->

## Предупреждение до нарушения

Если срок не выдержать, следующий шаг — сообщить об этом первым. Это кажется признанием провала, хотя на деле это выполнение обещания сообщать о проблемах раньше, чем их заметит клиент.

Сообщение клиенту состоит из четырёх обязательных частей:

1. **Что происходит.** Заявка в работе, срок сдвигается.
2. **Почему.** Не «сложная ситуация», а «нужно воспроизвести проблему на тестовом окружении».
3. **Новый срок.** Конкретный и реальный. Невыдержанный новый срок — второе нарушение, хуже первого.
4. **Что делает клиент.** Обычно ничего; если что-то нужно, это говорится прямо.

Внутреннее сообщение отличается одним: в нём есть действие. Не «информирую о риске», а «ускоряем внутри или переносим срок с согласия клиента; если второе, нужен ваш ответ до такого-то времени». Оно требует от руководителя не сочувствия, а решения.

<!-- вилка: пример письма клиенту и короткого внутреннего сообщения о риске. -->

## Сигнал системной проблемы

Один тикет в фильтре — рабочая ситуация. Два похожих риска в одной категории за неделю — гипотеза о системе. Я проверяю, где именно повторяется (категория, продукт, линия, клиент) и что уже пытались сделать: если после первого случая ничего не изменилось, второй — подтверждение.

Ответ обычно указывает на одну из двух причин: триаж поставил неверную критичность — тогда правятся матрица и обучение, — или мощности не хватает на поток. Второе лечится только разговором о ресурсе с цифрами, и это уже [расчёт потребности](/ru/blog/lead/support-lead-capacity-planning/). Смешивать эти разговоры нельзя: пока причина не названа, любое решение выглядит как «поработать интенсивнее».

## Урок из нарушения

Нарушения будут и с фильтрами. Вопрос в том, что остаётся после. В разборе я фиксирую четыре вещи, и ни одна не про имена:

- **Хронология.** Когда обращение пришло, получило критичность, попало к владельцу, когда срок стал под угрозой и истёк.
- **Что не сработало.** Без «забыл» и «прошляпил»: система, в которой можно забыть, — дефект системы.
- **Что сделано после.** Предупреждение, перенос, компенсация.
- **Одно изменение.** Одно правило, после которого этот случай станет невозможен или заметен раньше.

<!-- вилка: свой разбор нарушения — что было изменено в процессе после него. -->

Смысл контроля — не ноль нарушений: ноль бывает только там, где нечего обещать. Смысл в том, чтобы ни одно нарушение не стало для клиента новостью. В статье [«Пять результатов работы лида поддержки»](/ru/blog/lead/support-lead-five-results/) первым результатом названа предсказуемость, и регулярный контроль очереди — самый дешёвый способ её добиться.

<!-- lang:en -->

## Introduction

I learned about the first {{SLA | Service Level Agreement — the service commitment made to a customer}} breach from a customer's email: "you promised to reply yesterday". The ticket was in progress, the engineer was busy with something else, and the deadline had quietly passed.

That word — quietly — is the actual problem. A missed deadline is unpleasant but explainable: it happened, we reviewed it, we fixed it. A breach the customer notices first breaks the belief that the service can see its own work. A silent breach isn't a team failure but a control failure: nobody looks at the queue while something could still be done.

## Why customers find the breaches

```mermaid
flowchart TD
    A["The deadline approaches"]:::neutral --> B{"Is anyone watching this ticket?"}:::neutral
    B -->|"no"| C["The deadline passes unnoticed"]:::bad
    C --> D["The customer notices first"]:::bad
    D --> E["Trust drops faster than the deadline was running"]:::bad
    B -->|"yes"| F["A warning and a new deadline"]:::good
```

- **The tracker shows statuses, not risks.** A ticket "in progress" looks identical an hour before the deadline and a week after it.
- **People look at the report, not the queue.** Last month's report says what already happened; prevention needs the list of what will happen this week.
- **Everyone assumes someone else is watching.** The engineer thinks the lead owns the deadlines, the lead thinks the assigned engineer does.
- **The urgent crowds out the important.** While one incident burns in the queue, every other deadline keeps running — but gets no attention.

The paradox is that the fewer fires there are, the fewer reasons to look at the queue as a whole.

<!-- вилка: собственный случай тихого нарушения — как обнаружилось и чем закончилось. -->

## Three risk filters

Control that works is boringly simple: once a week the tracker export goes through three filters, and every ticket that lands in one gets an action.

| Filter | What we look for | Action |
| --- | --- | --- |
| Deadline close | Less than a quarter of the time left | Contact the owner and choose: make it or renegotiate the deadline |
| No reply | Silence in the ticket for several days | Return it to the owner with a deadline for the next step |
| Reopen | The ticket was opened again | Work out why it came back, not just the symptom |

The first filter matters most: it's the only place where you can still make it without consequences. On a reopen the clock has usually been reset, while the promise to the customer has not.

Main rule: **every ticket from a filter gets an action, not a "looked at it" note**. There are three actions: make it, renegotiate, escalate. The fourth — "wait a bit longer" — doesn't exist: that's exactly the mechanizm that produces silent breaches. The run takes half an hour, and its value is the habit of looking at the whole queue.

<!-- вилка: свои пороги фильтров и ритм прогона — когда и кем смотрится очередь. -->

## A warning before the breach

If the deadline won't hold, the next step is to say so first. It feels like admitting failure, though it's really keeping the promise to report problems before the customer finds them.

The message to the customer has four mandatory parts:

1. **What's happening.** The ticket is in progress, the deadline is moving.
2. **Why.** Not "a complex situation" but "we need to reproduce the problem in the test environment".
3. **The new deadline.** Concrete and realistic. A new deadline you then miss is a second breach, worse than the first.
4. **What the customer does.** Usually nothing; if something is needed, it's said plainly.

The internal message differs in one thing: it carries an action. Not "flagging the risk" but "we speed it up internally or move the deadline with the customer's consent; if the latter, I need your answer by such a time". It asks management for a decision, not for sympathy.

<!-- вилка: пример письма клиенту и короткого внутреннего сообщения о риске. -->

## The signal of a systemic problem

One ticket in a filter is business as usual. Two similar risks in one category within a week is a hypothesis about the system. I check where exactly it repeats (category, product, line, customer) and what has already been tried: if nothing changed after the first case, the second is confirmation.

The answer usually points to one of two causes: triage set the wrong priority — then the matrix and training get fixed — or capacity can't carry the flow. The second is solved only by a conversation about resources backed by numbers, and that's already [a capacity calculation](/en/blog/lead/support-lead-capacity-planning/). The two conversations must not be mixed: until the cause is named, every solution looks like "work harder".

## The lesson from a breach

Breaches will happen even with filters. The question is what remains afterwards. I record four things in the review, and none of them is about names:

- **The timeline.** When the request arrived, got a priority, reached the owner, when the deadline came under threat and expired.
- **What failed.** No "forgot" or "dropped the ball": a system where forgetting is possible is a defective system.
- **What was done after.** The warning, the moved deadline, the compensation.
- **One change.** One rule that makes this case impossible or visible earlier.

<!-- вилка: свой разбор нарушения — что было изменено в процессе после него. -->

The point of control isn't zero breaches: zero only happens where there's nothing to promise. The point is that no breach becomes news to the customer. In ["The five results of a support lead's work"](/en/blog/lead/support-lead-five-results/) predictability is named the first result, and regular queue control is the cheapest way to get there.

<!-- lang:he -->

## מבוא

על הפרת ה-{{SLA | Service Level Agreement — הסכם רמת השירות עם הלקוח}} הראשונה שלי נודע לי ממכתב של הלקוח: "הבטחתם לענות אתמול". הפנייה הייתה בעבודה, המוקדן היה עסוק בדבר אחר, והמועד חלף בשקט.

דווקא המילה הזאת — בשקט — היא הבעיה. הפרת מועד לא נעימה אבל מובנת: קרתה, ניתחנו, תיקנו. הפרה שהלקוח מגלה ראשון שוברת את האמון שהשירות רואה את העבודה של עצמו. הפרה שקטה אינה כשל של הצוות אלא של הבקרה: אף אחד לא מסתכל בתור כל עוד אפשר לעשות משהו.

## למה הלקוחות מוצאים את ההפרות

```mermaid
flowchart TD
    A["המועד מתקרב"]:::neutral --> B{"מישהו מסתכל על הפנייה?"}:::neutral
    B -->|"לא"| C["המועד חלף בלי ששמו לב"]:::bad
    C --> D["הלקוח מבחין ראשון"]:::bad
    D --> E["האמון נופל מהר מהמועד שהיה רץ"]:::bad
    B -->|"כן"| F["התראה ומועד חדש"]:::good
```

- **המערכת מציגה סטטוסים ולא סיכונים.** פנייה "בעבודה" נראית אותו דבר שעה לפני המועד ושבוע אחריו.
- **מסתכלים על הדוח ולא על התור.** הדוח של החודש שעבר מספר מה כבר קרה, ולמניעה צריך רשימה של מה יקרה השבוע.
- **כל אחד חושב שמישהו אחר מסתכל.** המוקדן חושב שהמועדים באחריות מנהל התמיכה, והמנהל חושב שהם באחריות המוקדן.
- **הדחוף דוחק את החשוב.** כל עוד בעיה אחת בוערת בתור, כל שאר המועדים ממשיכים לרוץ — אבל אין להם תשומת לב.

הפרדוקס הוא שככל שפחות שריפות, כך פחות סיבות להסתכל בתור כולו.

<!-- вилка: собственный случай тихого нарушения — как обнаружилось и чем закончилось. -->

## שלושה מסנני סיכון

בקרה שעובדת פשוטה עד שיעמום: פעם בשבוע הייצוא מהמערכת עובר שלושה מסננים, וכל פנייה שנופלת לאחד מהם מקבלת פעולה.

| מסנן | מה מחפשים | פעולה |
| --- | --- | --- |
| מועד עומד לפוג | נשאר פחות מרבע מהזמן | ליצור קשר עם הבעלים ולבחור: להספיק או לתאם מחדש |
| אין מענה | שתיקה בפנייה כמה ימים | להחזיר לבעלים ולקבוע מועד לצעד הבא |
| פתיחה חוזרת | הפנייה נפתחה שוב | לברר את סיבת החזרה, ולא רק את הסימפטום |

המסנן הראשון הוא החשוב ביותר: רק בו עוד אפשר להספיק בלי השלכות. בפתיחה חוזרת ספירת הזמן מתאפסת בדרך כלל, אבל ההבטחה ללקוח לא.

הכלל המרכזי: **לכל פנייה מהמסנן — פעולה, ולא סימון "הסתכלנו"**. יש שלוש פעולות: להספיק, לתאם מחדש, להסלים. הרביעית — "לחכות עוד קצת" — לא קיימת: זה בדיוק המנגנון שמייצר הפרות שקטות. ההרצה לוקחת חצי שעה, והערך שלה בהרגל לסקור את התור כולו.

<!-- вилка: свои пороги фильтров и ритм прогона — когда и кем смотрится очередь. -->

## התראה לפני ההפרה

אם המועד לא יחזיק, הצעד הבא הוא להודיע על כך ראשון. זה נראה כהודאה בכישלון, אבל בפועל זה קיום ההבטחה לדווח על בעיות לפני שהלקוח מבחין בהן.

ההודעה ללקוח בנויה מארבעה חלקים, כולם חובה:

1. **מה קורה.** הפנייה בעבודה, המועד זז.
2. **למה.** לא "מצב מורכב" אלא "צריך לשחזר את הבעיה בסביבת בדיקות".
3. **המועד החדש.** קונקרטי ומציאותי. מועד חדש שלא עומדים בו הוא הפרה שנייה, גרועה מהראשונה.
4. **מה עושה הלקוח.** בדרך כלל כלום; אם נדרש ממנו משהו, אומרים זאת ישירות.

ההודעה הפנימית נבדלת בדבר אחד: יש בה פעולה. לא "מעדכן על סיכון" אלא "מאיצים בפנים או מזיזים את המועד בהסכמת הלקוח; אם השנייה, נדרשת תשובתכם עד שעה כזאת". היא מבקשת מהממונה החלטה, לא אמפתיה.

<!-- вилка: пример письма клиенту и короткого внутреннего сообщения о риске. -->

## הסימן לבעיה שיטתית

פנייה בודדת במסנן — מצב עבודה רגיל. שני סיכונים דומים באותה קטגוריה בתוך שבוע — השערה על המערכת. אני בודק איפה בדיוק זה חוזר (קטגוריה, מוצר, קו, לקוח) ומה כבר ניסו: אם אחרי המקרה הראשון לא השתנה כלום, השני הוא אישור.

התשובה מצביעה בדרך כלל על אחת משתי סיבות: המיון קבע דחיפות שגויה — ואז מתקנים את המטריצה ואת ההדרכה — או שאין כושר נשיאה לזרימה. את השנייה פותרים רק בשיחה על משאבים עם מספרים, וזה כבר [חישוב צרכים](/he/blog/lead/support-lead-capacity-planning/). אסור לערבב את שתי השיחות: כל עוד הסיבה לא נקראת בשמה, כל פתרון נראה כמו "לעבוד יותר קשה".

## השיעור מההפרה

הפרות יהיו גם עם מסננים. השאלה היא מה נשאר אחריהן. בניתוח אני רושם ארבעה דברים, ואף אחד מהם לא עוסק בשמות:

- **הכרונולוגיה.** מתי הפנייה הגיעה, קיבלה דחיפות, הגיעה לבעלים, מתי המועד עמד בסכנה ומתי חלף.
- **מה לא עבד.** בלי "שכח" ו"החמיץ": מערכת שבה אפשר לשכוח היא מערכת פגומה.
- **מה נעשה אחר כך.** ההתראה, דחיית המועד, הפיצוי.
- **שינוי אחד.** כלל אחד שבזכותו המקרה הזה לא יתאפשר או ייראה מראש.

<!-- вилка: свой разбор нарушения — что было изменено в процессе после него. -->

מטרת הבקרה אינה אפס הפרות: אפס קיים רק במקום שאין מה להבטיח. המטרה היא שאף הפרה לא תהיה חדשות ללקוח. במאמר ["חמש התוצאות של מנהל התמיכה"](/he/blog/lead/support-lead-five-results/) התוצאה הראשונה נקראת צפיות, ובקרת תור קבועה היא הדרך הזולה ביותר להגיע אליה.
