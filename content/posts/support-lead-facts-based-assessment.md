---
slug: support-lead-facts-based-assessment
view: leader
date: 2026-12-13
tags: [team-leadership, kpi, hiring]
series: support-strategy
part: 15
translations:
  ru:
    title: "Оценка по наблюдаемым фактам: QA-выборка и шесть критериев"
    excerpt: "Оценка инженера — по наблюдаемым фактам из QA-выборки, а не по количеству закрытий: чек-лист 0/1/2 и отметка «недостаточно наблюдений»."
  en:
    title: "Assessment by observable facts: QA sampling and six criteria"
    excerpt: "An engineer is assessed by observable facts from a QA sample, not by the number of tickets closed: a 0/1/2 checklist, plus the right to admit there were too few observations."
  he:
    title: "הערכה לפי עובדות נצפות: דגימת QA ושישה קריטריונים"
    excerpt: "הערכת מוקדן נעשית לפי עובדות נצפות מדגימת QA ולא לפי מספר הפניות שנסגרו: רשימה של 0/1/2 ואפשרות כנה לומר שאין מספיק תצפיות."
---

<!-- lang:ru -->

## Введение

Первые оценки в роли лида я ставил по впечатлению и стеснялся этого. Формально я читал заявки, но факты выбирала память, а не выборка, и об этом знал каждый в команде.

Теперь я считаю обязательным: инженера оценивают по наблюдаемым фактам из QA-выборки, а не по количеству закрытий и не по общему ощущению. Выборка делает разговор о качестве повторяемым: одни и те же критерии, один порядок и возможность оспорить вывод конкретной заявкой.

## Почему «на глаз» и по закрытиям не работает

Количество закрытий выглядит как метрика, потому что оно всегда свежее в трекере. Но оно измеряет поток, а не человека.

- **Поток распределён неравномерно.** Кто-то брал быстрые типовые заявки, кто-то — тяжёлые, с воспроизведением и перепиской. При одинаковом качестве цифры будут разными, и не в пользу второго.
- **Счётчик создаёт стимул.** Тикет можно закрыть формальным ответом, и люди начинают выбирать заявки полегче — ровно то, за что потом извиняются перед клиентами.
- **Впечатление невоспроизводимо.** Через месяц никто не восстановит, почему вывод был именно таким, и разговор слышится как «мне так кажется».

## QA-выборка

Выборка — несколько закрытых заявок за период, прочитанных целиком: переписка, внутренние комментарии, история статусов, итоговое решение. Именно история, а не только ответ клиенту: в ней видны остановки, лишние итерации и то, был ли назван следующий шаг.

Правила, без которых выборка превращается в охоту на ведьм:

- **Случайность с покрытием.** Заявки берутся по сетке — разные инженеры, категории, уровни критичности, — иначе в выборку попадают только ссоры с клиентами.
- **Пачкой и по одним критериям.** Ни один вывод не делается по одной заявке, а критерии не меняются под случай.
- **Читает не только лид.** Второй оценщик — самая дешёвая гарантия, что оценка не отражает ваши отношения с инженером. Вывод формулируется до встречи, а не в ходе неё.

<!-- вилка: свой размер выборки и правила отбора — сколько заявок, откуда, кто ещё читает. -->

## Чек-лист шести критериев

Каждая заявка оценивается по шести критериям по шкале 0/1/2: 0 — не сделано или пришлось бы переделывать, 1 — сделано с оговорками, 2 — можно показывать как пример. Шкала сознательно грубая: десятибалльная создаёт иллюзию точности и спор о единицах, а не о работе.

| Критерий | Что наблюдается в заявке | Что значит «2» |
| --- | --- | --- |
| Понимание проблемы | Воспроизведение, уточнения, формулировка сути | Клиент подтвердил, что проблему поняли верно |
| Полнота решения | Устранена причина, а не только симптом | Заявка не вернулась и возвращаться не должна |
| Коммуникация | Ясность, следующий шаг, ожидания по времени | Клиенту не нужен повторный вопрос «что дальше» |
| Соблюдение процесса | Категория, критичность, сроки, маршрут | Процесс помог, а не мешал |
| Работа со знаниями | Ссылка на статью, вклад в базу знаний | Решение зафиксировано, им сможет воспользоваться другой |
| Передача и эскалация | Пакет контекста, владелец, что уже проверено | Следующий не переспрашивал ничего |

Работа со знаниями — не количество написанных статей. {{KCS | Knowledge-Centered Service — подход, в котором статья пишется в момент решения задачи, а не после}} в выборке виден иначе: осталась ли в заявке ссылка, по которой следующий решит ту же проблему быстрее.

Шесть, а не двадцать, потому что каждый критерий должен быть виден в заявке глазами. Двадцать требований никто не держит в голове, и оценка всё равно сводится к двум-трём, которые кажутся важными в этом месяце.

<!-- вилка: сверьте формулировки шести критериев со §6.2 годового плана — здесь они даны в рабочем виде. -->

Баллы не суммируются в одну цифру «качества»: сумма скрывает профиль. Инженер с отличной коммуникацией и слабым решением не «средний» — с его сильными и слабыми сторонами надо работать по-разному.

## Отметка «недостаточно наблюдений»

Самая полезная часть конструкции — возможность не делать вывод. Человек был в отпуске, вышел недавно, весь период провёл на дежурстве с однотипными заявками — вывести оценку из такого материала значит выдумать её. Это штатный результат процесса:

```mermaid
flowchart TD
    D["Прочитана выборка заявок"]:::neutral --> N{"Наблюдений достаточно для вывода?"}:::neutral
    N -->|"да"| A["Оценка по шести критериям"]:::good
    A --> F["Разговор с примерами и следующим шагом"]:::good
    N -->|"нет"| M["Отметка «недостаточно наблюдений»"]:::neutral
    M --> G["Обратная связь по конкретным заявкам остаётся"]:::neutral
    G --> N
```

Если отметка висит на одном человеке третью выборку подряд, дело не в выборке, а в распределении потока. И подменять отсутствие наблюдений цифрой закрытий из трекера нельзя никогда — это ровно то, от чего мы уходили.

## Разговор об оценке

Оценка нужна, чтобы после неё что-то изменилось. Порядок, который у меня работает:

1. **Самооценка по тем же шести критериям** — человек читает свои заявки и ставит баллы.
2. **Сверка расхождений** — обсуждаются не баллы, а случаи, где оценки сильно разошлись.
3. **Одна-две заявки как пример, не как приговор.**
4. **Один следующий шаг** — одно изменение в работе до следующей выборки, а не список из семи пунктов.

<!-- вилка: обезличенный пример разговора — что было в выборке, что разошлось и чем закончилось. -->

Оценка по наблюдаемым фактам — не аттестация, а инструмент развития. Если инженер впервые слышит о своих слабых местах, когда от него ждут цифру для пересмотра зарплаты, виновата не выборка, а то, что ею не пользовались весь год.

<!-- lang:en -->

## Introduction

My first assessments as a lead were based on impressions, and I was embarrassed by it. Formally I was reading tickets, but memory picked the facts, not a sample, and everyone on the team knew it.

Now I consider it mandatory: an engineer is assessed by observable facts from a QA sample, not by closure counts and not by a general feeling. The sample makes the quality conversation repeatable: the same criteria, the same order, and a way to challenge a conclusion with a specific ticket.

## Why eyeballing and closure counts don't work

The closure count looks like a metric because it's always fresh in the tracker. But it measures the flow, not the person.

- **The flow isn't distributed evenly.** Someone took quick routine tickets, someone took the heavy ones with reproduction and back-and-forth. At equal quality their numbers will differ — and not in the second person's favor.
- **The counter creates an incentive.** A ticket can be closed with a formal answer, and people start picking easier tickets — exactly what later requires apologies to clients.
- **An impression can't be reproduced.** A month later nobody can reconstruct why the conclusion was what it was, and the conversation sounds like "it seems to me".

## QA sampling

A sample is a few closed tickets from the period, read end to end: the correspondence, internal comments, status history, the final resolution. The history, not just the reply to the client: it shows the stalls, the extra iterations, and whether a next step was named.

Rules without which sampling turns into a witch hunt:

- **Random with coverage.** Tickets are picked by a grid — different engineers, categories, severities — otherwise the sample fills up with arguments with clients.
- **In batches, on the same criteria.** No conclusion is drawn from a single ticket, and the criteria don't shift to fit the case.
- **Not only the lead reads.** A second reader is the cheapest guarantee that the assessment doesn't reflect your relationship with the engineer. The conclusion is formulated before the meeting, not during it.

<!-- вилка: свой размер выборки и правила отбора — сколько заявок, откуда, кто ещё читает. -->

## The six-criteria checklist

Each ticket is scored on six criteria on a 0/1/2 scale: 0 — not done or would have to be redone, 1 — done with caveats, 2 — could be shown as an example. The scale is deliberately coarse: a ten-point one creates an illusion of precision and an argument about units instead of work.

| Criterion | What is observed in the ticket | What "2" means |
| --- | --- | --- |
| Understanding the problem | Reproduction, clarifications, a statement of the essence | The client confirmed the problem was understood correctly |
| Completeness of the solution | The cause was removed, not just the symptom | The ticket didn't come back and shouldn't |
| Communication | Clarity, the next step, time expectations | The client needed no follow-up "what now" |
| Following the process | Category, severity, deadlines, routing | The process helped rather than got in the way |
| Working with knowledge | A link to an article, a contribution to the knowledge base | The solution is recorded so someone else can reuse it |
| Handover and escalation | A context package, an owner, what's already checked | The next person had nothing to re-ask |

Working with knowledge isn't the number of articles written. {{KCS | Knowledge-Centered Service — an approach where the article is written while the problem is being solved, not afterwards}} shows up in a sample differently: is there a link in the ticket that lets the next person solve the same problem faster.

Six rather than twenty, because each criterion has to be visible in the ticket by eye. Nobody holds twenty requirements in their head, and the assessment shrinks to the two or three that feel important this month anyway.

<!-- вилка: сверьте формулировки шести критериев со §6.2 годового плана — здесь они даны в рабочем виде. -->

The scores aren't summed into a single "quality" number: a sum hides the profile. An engineer with excellent communication and a weak solution isn't "average" — their strengths and weaknesses need different work.

## The "not enough observations" verdict

The most useful part of the construction is the option not to conclude. The person was on vacation, joined recently, spent the period on duty with uniform tickets — deriving an assessment from that material means inventing it. It's a regular outcome of the process:

```mermaid
flowchart TD
    D["A sample of tickets has been read"]:::neutral --> N{"Enough observations for a conclusion?"}:::neutral
    N -->|"yes"| A["Scored on the six criteria"]:::good
    A --> F["A conversation with examples and a next step"]:::good
    N -->|"no"| M["The verdict: not enough observations"]:::neutral
    M --> G["Feedback on specific tickets still happens"]:::neutral
    G --> N
```

If the verdict hangs over the same person for a third sample in a row, the problem isn't the sample but how the flow is distributed. And absent observations are never replaced by a closure count from the tracker — that is exactly what we were escaping.

## The conversation about the assessment

An assessment exists so that something changes after it. The order that works for me:

1. **Self-assessment on the same six criteria** — the person reads their own tickets and scores them.
2. **Reconciling the gaps** — what gets discussed isn't the scores but the cases where they diverged sharply.
3. **One or two tickets as an example, not a verdict.**
4. **One next step** — one change in the work before the next sample, not a list of seven items.

<!-- вилка: обезличенный пример разговора — что было в выборке, что разошлось и чем закончилось. -->

Assessment by observable facts isn't an appraisal; it's a development tool. If an engineer first hears about their weak spots when a number is expected for the salary review, the fault isn't the sample's but the fact that it wasn't used all year.

<!-- lang:he -->

## מבוא

את ההערכות הראשונות שלי כמנהל תמיכה נתתי לפי רשמים והתביישתי בזה. פורמלית קראתי פניות, אבל את העובדות בחר הזיכרון ולא דגימה, וכל אחד בצוות ידע את זה.

היום אני מחשיב את זה כמחייב: מוקדן מוערך לפי עובדות נצפות מדגימת QA, ולא לפי מספר הסגירות ולא לפי תחושה כללית. הדגימה הופכת את השיחה על איכות לחזרתית: אותם קריטריונים, אותו סדר, ואפשרות לערער על המסקנה בעזרת פנייה מסוימת.

## למה "בעין" ולפי מספר סגירות לא עובד

מספר הסגירות נראה כמו מדד כי הוא תמיד טרי במערכת. אבל הוא מודד את הזרימה ולא את האדם.

- **הזרימה אינה מתחלקת באופן אחיד.** מישהו לקח פניות מהירות ושגרתיות, מישהו — את הכבדות, עם שחזור והתכתבות. באותה איכות המספרים יהיו שונים, ולא לטובת השני.
- **המונה יוצר תמריץ.** אפשר לסגור פנייה בתשובה פורמלית, ואנשים מתחילים לבחור פניות קלות — בדיוק מה שאחר כך מחייב התנצלויות בפני לקוחות.
- **רשם אינו ניתן לשחזור.** כעבור חודש איש לא ישחזר למה המסקנה הייתה כך, והשיחה נשמעת כמו "כך נדמה לי".

## דגימת QA

הדגימה היא כמה פניות סגורות מהתקופה, שנקראו מתחילתן ועד סופן: ההתכתבות, ההערות הפנימיות, היסטוריית הסטטוסים והפתרון הסופי. דווקא ההיסטוריה ולא רק התשובה ללקוח: בה רואים עצירות, סבבים מיותרים ואם צוין צעד הבא.

כללים שבלעדיהם הדגימה הופכת למצוד מכשפות:

- **מקריות עם כיסוי.** הפניות נלקחות לפי רשת — מוקדנים, קטגוריות ורמות דחיפות שונים — אחרת לדגימה נכנסות רק מריבות עם לקוחות.
- **בקבוצה ולפי אותם קריטריונים.** אף מסקנה לא נשענת על פנייה אחת, והקריטריונים לא משתנים לפי המקרה.
- **לא רק מנהל התמיכה קורא.** קורא שני הוא ההבטחה הזולה ביותר שההערכה לא משקפת את היחסים שלכם עם המוקדן. המסקנה מנוסחת לפני הפגישה ולא תוך כדי.

<!-- вилка: свой размер выборки и правила отбора — сколько заявок, откуда, кто ещё читает. -->

## רשימת שישה קריטריונים

כל פנייה מוערכת לפי שישה קריטריונים בסולם 0/1/2: 0 — לא נעשה או שהיה צריך לעשות מחדש, 1 — נעשה עם הסתייגויות, 2 — אפשר להראות כדוגמה. הסולם גס במכוון: סולם של עשר יוצר אשליה של דיוק וויכוח על יחידות במקום על עבודה.

| קריטריון | מה נצפה בפנייה | מה משמעות "2" |
| --- | --- | --- |
| הבנת הבעיה | שחזור, הבהרות, ניסוח התמצית | הלקוח אישר שהבעיה הובנה נכון |
| שלמות הפתרון | הוסרה הסיבה ולא רק הסימפטום | הפנייה לא חזרה ולא אמורה לחזור |
| תקשורת | בהירות, צעד הבא, ציפיות לזמן | ללקוח לא נדרשה שאלת המשך "מה הלאה" |
| עמידה בתהליך | קטגוריה, דחיפות, מועדים, מסלול | התהליך עזר ולא הפריע |
| עבודה עם ידע | הפניה למאמר, תרומה לבסיס הידע | הפתרון נרשם כך שאדם אחר יוכל להשתמש בו |
| העברה והסלמה | חבילת הקשר, בעלים, מה כבר נבדק | לאדם הבא לא נשארו שאלות |

עבודה עם ידע אינה מספר המאמרים שנכתבו. {{KCS | Knowledge-Centered Service — גישה שבה המאמר נכתב בזמן פתרון הבעיה ולא אחריו}} נראה בדגימה אחרת: האם נשארה בפנייה הפניה שתאפשר לבא אחריך לפתור את אותה בעיה מהר יותר.

שישה ולא עשרים, כי כל קריטריון חייב להיות נראה בפנייה בעין. איש לא מחזיק עשרים דרישות בראש, וההערכה ממילא מצטמצמת לשניים־שלושה שנראים חשובים החודש.

<!-- вилка: сверьте формулировки шести критериев со §6.2 годового плана — здесь они даны в рабочем виде. -->

הציונים לא מתחברים למספר "איכות" אחד: הסכום מסתיר את הפרופיל. מוקדן עם תקשורת מצוינת ופתרון חלש אינו "בינוני" — עם החוזקות והחולשות שלו צריך לעבוד אחרת.

## הסימון "אין מספיק תצפיות"

החלק המועיל ביותר במבנה הוא האפשרות לא להסיק. האדם היה בחופשה, הצטרף לאחרונה, העביר את התקופה בתורנות עם פניות אחידות — לגזור הערכה מחומר כזה פירושו להמציא אותה. זו תוצאה רגילה של התהליך:

```mermaid
flowchart TD
    D["נקראה דגימה של פניות"]:::neutral --> N{"יש מספיק תצפיות למסקנה?"}:::neutral
    N -->|"כן"| A["הערכה לפי שישה קריטריונים"]:::good
    A --> F["שיחה עם דוגמאות וצעד הבא"]:::good
    N -->|"לא"| M["הסימון: אין מספיק תצפיות"]:::neutral
    M --> G["משוב על פניות מסוימות נשאר"]:::neutral
    G --> N
```

אם הסימון תלוי על אותו אדם בדגימה שלישית ברצף, הבעיה אינה בדגימה אלא בחלוקת הזרימה. ולעולם אין להחליף היעדר תצפיות במספר סגירות מהמערכת — בדיוק מזה ברחנו.

## השיחה על ההערכה

ההערכה קיימת כדי שמשהו ישתנה אחריה. הסדר שעובד אצלי:

1. **הערכה עצמית לפי אותם שישה קריטריונים** — האדם קורא את הפניות שלו ונותן ציונים.
2. **סגירת פערים** — דנים לא בציונים אלא במקרים שבהם הפער ביניהם גדול.
3. **פנייה אחת או שתיים כדוגמה, לא כפסק דין.**
4. **צעד הבא אחד** — שינוי אחד בעבודה עד הדגימה הבאה, לא רשימה של שבעה סעיפים.

<!-- вилка: обезличенный пример разговора — что было в выборке, что разошлось и чем закончилось. -->

הערכה לפי עובדות נצפות אינה הערכת ביצועים אלא כלי פיתוח. אם מוקדן שומע לראשונה על נקודות החולשה שלו כשמצפים ממנו למספר לקראת בחינת השכר, האשמה אינה בדגימה אלא בכך שלא השתמשו בה כל השנה.
