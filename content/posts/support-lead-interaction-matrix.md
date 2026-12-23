---
slug: support-lead-interaction-matrix
view: leader
date: 2026-12-21
tags: [process, team-leadership]
series: support-strategy
part: 18
translations:
  ru:
    title: "Матрица взаимодействий: кто решает и по каким вопросам"
    excerpt: "Матрица взаимодействий и правило «проект договорённости»: у каждой договорённости есть срок, владелец и артефакт — иначе её нет."
  en:
    title: "The interaction matrix: who decides, and on which questions"
    excerpt: "An interaction matrix and the agreement-as-a-project rule: every agreement needs a date, an owner and an artifact - otherwise it does not exist."
  he:
    title: "מטריצת אינטראקציות: מי מחליט ובאילו שאלות"
    excerpt: "מטריצת אינטראקציות וכלל ההסכם: לכל הסכמה צריך להיות תוקף, בעלים ומסמך — אחרת היא לא קיימת."
---

<!-- lang:ru -->

## Введение

Больше всего времени у меня уходило не на заявки, а на выяснение отношений с соседними командами. Разработка ждала от поддержки воспроизведения бага, поддержка ждала исправления, продукт ждал от всех оценки сроков, руководство ждало от меня объяснений, почему всё буксует. Каждый был по-своему прав, и никто не был виноват.

Причина — в молчаливом допущении, что смежные команды читают мысли: что всем очевидно, кто решает о переносе релиза, куда идёт заявка без бага, чей ответ ждёт клиент. Ничего из этого не очевидно. Матрица взаимодействий заменяет чтение мыслей: кто решает какие вопросы, через какой канал и какой артефакт остаётся после. Это часть внешнего контура годового плана из статьи [«Год лида по кварталам»](/ru/blog/lead/support-lead-year-roadmap/); здесь — механика.

## Типовые трения

За пару лет я собрал четыре повторяющихся сюжета:

- **Руководство — ожидания против ресурса.** Цена цели в часах обсуждается после обещания, и лид либо объясняет провал, либо тянет героизмом.
- **{{L3 | третья линия поддержки}} и разработка — кто держит мяч.** Заявка ходит туда-обратно: «не воспроизводится», логи, «нужно видео». Она стареет, клиент злится, а формально сроки никто не нарушает — при передаче таймер не идёт.
- **Продукт — язык боли и язык масштаба.** Поддержка приходит с историями клиентов, продукт отвечает приоритетами квартала; у одних нет аргумента, кроме эмоций, у других — картины, сколько таких историй.
- **Тестирование и эксплуатация — граница ответственности за качество.** Кто проверяет обходной путь, кто сообщает о плановых работах — в обычном режиме неважно, в инциденте критично и уже поздно.

<!-- вилка: 2–3 своих примера трений — с кем, из-за чего, чем заканчивалось. -->

Общий элемент один: у вопроса «кто решает» нет ответа, записанного до конфликта.

## Матрица взаимодействий

Строк столько, сколько контуров с регулярным обменом. Для моего сервиса:

| Контур | Вопросы, которые он решает | Владелец решения | Канал и артефакт |
| --- | --- | --- | --- |
| Руководство | Приоритеты года, ресурсы, исключения из правил | Руководитель | Письмо на страницу и решение в нём |
| L3 и разработка | Критичность, причина дефекта, срок исправления | Технический лид контура | Пакет эскалации в трекере |
| Продукт | Приоритет доработки, включение в релиз | Владелец продукта | Карточка проблемы с данными |
| Тестирование | Критерии приёмки, регрессии | Тест-лид | Чек-лист приёмки |
| Эксплуатация | Плановые работы, доступы, окружения | Дежурный эксплуатации | Заявка на изменение |

Ключевое — две вещи, которых обычно нигде нет: **имя владельца** и **артефакт**. Без имени решение «на уровне команды» не принимает никто, и через неделю вопрос возвращается к лиду поддержки как к самому заинтересованному. Канал — где идёт разговор, артефакт — что после него осталось; без артефакта через две недели в трекере будут ссылаться на «мы же обсуждали» без единого следа.

По форме это похоже на {{RACI | матрица ответственности: кто выполняет, кто отвечает, кого консультируют, кого информируют}}, но RACI делит роли внутри проекта, а матрица взаимодействий отвечает, кто держит решение на стыке двух сервисов.

Заполняю её не в одиночку: по каждой строке сажусь с владельцем с той стороны и спрашиваю, какие решения он принимает без меня, что ему нужно от поддержки, чтобы принимать их быстро, и какой артефакт останется после.

<!-- вилка: своя матрица — контуры, владельцы, артефакты; что оказалось сюрпризом при заполнении. -->

## Правило «проект договорённости»

«Мы согласовали, что заявки с такими симптомами идут сразу в разработку». Где, когда, кто, до какого срока? Без ответов через месяц у каждого своя добросовестная версия. Поэтому у договорённости должны быть срок, владелец и артефакт — иначе это проект, а не договорённость.

- **Срок.** Это рабочая гипотеза на период; дата пересмотра снимает страх соглашаться.
- **Владелец.** Человек, а не команда: «критичность подтверждает такой-то инженер, в его отсутствие — заместитель».
- **Артефакт.** Запись в трекере, страница базы знаний, пункт регламента — место, где договорённость живёт без нас.

```mermaid
flowchart TD
    D["Договорённость достигнута"]:::neutral --> C{"Есть срок, владелец и артефакт?"}:::neutral
    C -->|"нет"| N["Это проект, а не договорённость"]:::bad
    N --> X["Через месяц две версии и новый спор"]:::bad
    C -->|"да"| A["Записана и видна обеим сторонам"]:::good
    A --> R["Пересмотр в назначенный срок"]:::neutral
```

<!-- вилка: пример провала без артефакта — что договорились, как рассыпалось, что изменили. -->

На пересмотре три вопроса: работает ли, что изменилось, продолжаем или меняем. Без него договорённости живут годами после того, как перестали быть верными.

## Не обещать за другие команды

Клиент спрашивает: «Когда исправят?» Назвать придуманную дату — через две недели виноватой окажется поддержка. Сказать «это не к нам» — отказаться от ответственности за свой сервис. Хороший ответ — что известно, кто владелец на той стороне, когда следующее обновление: «Дефект подтверждён, исправление у команды X, владелец — такой-то; следующее обновление в среду, даже если новостей не будет». Это обещание про собственную коммуникацию, а не про чужой срок.

Та же формула работает и внутри: когда инженер обещает клиенту «сейчас всё сделаем», а решение зависит от трёх команд, обещание разваливается в тот же день.

С матрицей этот ответ перестаёт быть импровизацией: если в строке записано, что критичность подтверждает конкретный инженер на той стороне, я беру строку и говорю по ней. Без матрицы ответ каждый раз собирается заново и зависит от того, как сложился день.

## Внедрение без ещё одного документа

Главный риск матрицы — стать пятым документом в папке, который никто не открывает. Живой её держат три вещи:

- **Она там, где работа.** Ссылка на строку — в шаблоне эскалации, карточке проблемы, письме руководству.
- **Она короткая и начинается с одной строки** — с контура, где трение дороже всего.
- **Её пересматривают там, где решают.** Раз в квартал десять минут на общем разборе: что устарело, где сменился владелец.

Учить матрице отдельно не нужно — это главный признак, что она живая: инженер видит её поля в шаблоне эскалации и осваивает её за две недели. Если для неё нужен отдельный курс, таблица описывает мир, в котором никто не работает.

Матрица не заменяет доверия и разговоров, но убирает худший разговор — о том, кто вообще должен был решать. И она про распределение решений, а не вины: «владелец — продукт» не значит, что поддержка умывает руки, — за качество ответа клиенту по-прежнему отвечает она. Как только эта разница теряется, матрица становится способом отфутболивать заявки.

<!-- вилка: как матрица живёт у вас — где лежит, как часто пересматривается, что изменилось после внедрения. -->

<!-- lang:en -->

## Introduction

Most of my time went not to tickets but to sorting out relations with neighboring teams. Engineering waited for support to reproduce a bug, support waited for the fix, product waited for everyone to estimate dates, management waited for me to explain why it was all stuck. Each side was right in its own way and nobody was to blame.

The cause is a silent assumption that neighboring teams read minds: that it's obvious who decides on a release delay, where a ticket goes when no bug is found, whose answer the client is waiting for. None of it is obvious. The interaction matrix replaces mind-reading: who decides on which questions, through which channel, and what artifact is left behind. It belongs to the "outside world" part of the annual plan from ["A support lead's year by quarters"](/en/blog/lead/support-lead-year-roadmap/); here it's the mechanics.

## Typical friction

Over a couple of years I collected four recurring stories:

- **Management — expectations against resources.** The cost of a goal in hours gets discussed after the promise, and the lead either explains a failure or carries it on heroism.
- **{{L3 | third-line support}} and engineering — who holds the ball.** A ticket bounces back and forth: "cannot reproduce", logs, "we need a video". It ages, the client gets angry, and formally nobody misses a deadline — the timer doesn't run during a handover.
- **Product — the language of pain and the language of scale.** Support brings client stories, product answers with quarterly priorities; one side has no argument beyond emotion, the other has no picture of how many such stories there are.
- **Testing and operations — the boundary of responsibility for quality.** Who verifies the workaround, who announces maintenance — irrelevant in normal mode, critical in an incident, and too late by then.

<!-- вилка: 2–3 своих примера трений — с кем, из-за чего, чем заканчивалось. -->

The common element is one: the question "who decides" has no answer written down before the conflict.

## The interaction matrix

There are as many rows as counterparts we regularly deal with. For my service:

| Counterpart | Questions it decides | Decision owner | Channel and artifact |
| --- | --- | --- | --- |
| Management | Priorities for the year, resources, exceptions to the rules | The manager | A one-page letter and the decision in it |
| L3 and engineering | Severity, the cause of a defect, the fix date | The technical lead on that side | Escalation package in the tracker |
| Product | Priority of a change, inclusion in a release | The product owner | A problem card with data |
| Testing | Acceptance criteria, regressions | The test lead | An acceptance checklist |
| Operations | Planned maintenance, access, environments | The operations duty engineer | A change request |

What matters are two things usually missing everywhere: **the owner's name** and **the artifact**. Without a name, "the team level" decides nothing, and within a week the question is back with the support lead as the most interested party. The channel is where the conversation happens, the artifact is what remains; without one, two weeks later the tracker refers to "we discussed it" with no trace.

In shape it resembles {{RACI | a responsibility matrix: who performs, who is accountable, who is consulted, who is informed}}, but RACI allocates roles inside a project, while the interaction matrix says who holds the decision at the seam between two services.

I don't fill it in alone: for each row I sit down with the owner on the other side and ask which decisions they make without me, what they need from support to make them fast, and what artifact will be left behind.

<!-- вилка: своя матрица — контуры, владельцы, артефакты; что оказалось сюрпризом при заполнении. -->

## The agreement-as-a-project rule

"We agreed that tickets with these symptoms go straight to engineering." Where, when, who, until when? Without answers, in a month everyone has their own good-faith version. So an agreement needs a date, an owner and an artifact — otherwise it's a project, not an agreement.

- **A date.** It's a working hypothesis for a period; a review date removes the fear of agreeing.
- **An owner.** A person, not a team: "this engineer confirms severity; in their absence, their deputy".
- **An artifact.** A tracker record, a knowledge base page, a process clause — the place where the agreement lives without us.

```mermaid
flowchart TD
    D["An agreement is reached"]:::neutral --> C{"Date, owner and artifact in place?"}:::neutral
    C -->|"no"| N["It is a project, not an agreement"]:::bad
    N --> X["In a month: two versions and a new dispute"]:::bad
    C -->|"yes"| A["Recorded and visible to both sides"]:::good
    A --> R["Reviewed on the agreed date"]:::neutral
```

<!-- вилка: пример провала без артефакта — что договорились, как рассыпалось, что изменили. -->

The review has three questions: is it working, what has changed, do we continue or change it. Without it, agreements live for years after they stopped being true.

## Don't promise on behalf of other teams

The client asks: "When will it be fixed?" Name an invented date, and two weeks later support is to blame. Say "that's not us", and you disown your own service. The good answer is what's known, who owns it on the other side, and when the next update comes: "The defect is confirmed, the fix is with team X, the owner is such-and-such; the next update is on Wednesday, even if there's no news." It's a promise about your own communication, not about someone else's deadline.

The same formula works internally: when an engineer promises the client "we'll have it done" while the decision depends on three teams, the promise collapses the same day.

With the matrix, that answer stops being improvisation: if the row says a specific engineer on the other side confirms severity, I take the row and speak from it. Without the matrix the answer gets assembled afresh each time and depends on how the day goes.

## Rolling it out without one more document

The main risk is that the matrix becomes the fifth document in a folder nobody opens. Three things keep it alive:

- **It sits where the work is.** A link to a row goes into the escalation template, the problem card, the letter to management.
- **It's short and starts with one row** — the counterpart where friction costs most.
- **It's revised where decisions are made.** Ten minutes at the quarterly general review: what's outdated, where the owner changed.

Nobody needs to be taught the matrix separately — that's the main sign it's alive: an engineer sees its fields in the escalation template and learns it in two weeks. If it needs its own course, the table describes a world where nobody works.

The matrix won't replace trust or conversations, but it removes the worst conversation — about who was even supposed to decide. And it distributes decisions, not blame: "owner: product" doesn't mean support washes its hands — it still answers for the quality of the reply to the client. Once that distinction is lost, the matrix becomes a way to bounce tickets.

<!-- вилка: как матрица живёт у вас — где лежит, как часто пересматривается, что изменилось после внедрения. -->

<!-- lang:he -->

## מבוא

רוב הזמן שלי הלך לא לפניות, אלא לבירורים עם צוותים שכנים. הפיתוח חיכה שהתמיכה תשחזר באג, התמיכה חיכתה לתיקון, המוצר חיכה שכולם יעריכו מועדים, וההנהלה חיכתה שאסביר למה הכל תקוע. כל אחד צדק בדרכו, ואף אחד לא היה אשם.

הסיבה היא הנחה שקטה שצוותים שכנים קוראים מחשבות: שברור מי מחליט על דחיית גרסה, לאן הולכת פנייה שלא נמצא בה באג, ולתשובה של מי הלקוח מחכה. שום דבר מזה לא ברור. מטריצת אינטראקציות מחליפה את קריאת המחשבות: מי מחליט באילו שאלות, באיזה ערוץ, ואיזה תוצר נשאר אחרי. היא חלק מהמעגל החיצוני של התוכנית השנתית מהמאמר ["שנה של מנהל תמיכה לפי רבעונים"](/he/blog/lead/support-lead-year-roadmap/); כאן — המכניקה.

## חיכוכים שגרתיים

במשך שנתיים אספתי ארבעה תרחישים שחוזרים על עצמם:

- **הנהלה — ציפיות מול משאבים.** המחיר של היעד בשעות עולה לדיון רק אחרי שכבר הובטח, ומנהל התמיכה או מסביר כישלון או סוחב בכוח.
- **{{L3 | קו תמיכה שלישי}} ופיתוח — אצל מי הכדור.** פנייה עוברת הלוך ושוב: "לא משתחזר", לוגים, "צריך סרטון". היא מזדקנת, הלקוח כועס, ורשמית אף אחד לא מפר SLA — בזמן ההעברה השעון לא רץ.
- **מוצר — שפת הכאב מול שפת ההיקף.** התמיכה מביאה סיפורים של לקוחות, המוצר עונה בעדיפויות הרבעון; לצד אחד אין טיעון מלבד רגש, ולשני אין תמונה של כמה סיפורים כאלה יש.
- **בדיקות ותפעול — גבול האחריות לאיכות.** מי בודק את המעקף, מי מודיע על עבודות מתוכננות — בשגרה זה לא משנה, בתקלה זה קריטי, וכבר מאוחר מדי.

<!-- вилка: 2–3 своих примера трений — с кем, из-за чего, чем заканчивалось. -->

המכנה המשותף אחד: לשאלה "מי מחליט" אין תשובה כתובה מלפני הקונפליקט.

## מטריצת האינטראקציות

יש בה שורה לכל מעגל שאיתו יש קשר קבוע. אצלי:

| מעגל | השאלות שהוא מחליט | בעל ההחלטה | ערוץ ומסמך |
| --- | --- | --- | --- |
| הנהלה | עדיפויות השנה, משאבים, חריגות מהכללים | המנהל | מכתב בעמוד אחד וההחלטה בו |
| L3 ופיתוח | דחיפות, סיבת התקלה, מועד התיקון | המוביל הטכני של המעגל | חבילת הסלמה במערכת |
| מוצר | עדיפות השדרוג, הכנסה לגרסה | בעל המוצר | כרטיס בעיה עם נתונים |
| בדיקות | קריטריוני קבלה, רגרסיות | מוביל הבדיקות | רשימת בדיקה לקבלה |
| תפעול | עבודות מתוכננות, הרשאות, סביבות | התורן בתפעול | בקשת שינוי |

העיקר הוא שני דברים שבדרך כלל חסרים: **שם הבעלים** ו**התוצר**. בלי שם, "ברמת הצוות" אף אחד לא מחליט, ותוך שבוע השאלה חוזרת למנהל התמיכה, כי הוא הכי מעוניין. הערוץ הוא המקום שבו מתנהלת השיחה, התוצר הוא מה שנשאר ממנה; בלי תוצר, בעוד שבועיים יכתבו במערכת "הרי דיברנו על זה" בלי שום עקבות.

בצורה היא מזכירה {{RACI | מטריצת אחריות: מי מבצע, מי אחראי, עם מי מתייעצים ואת מי מעדכנים}}, אבל RACI מחלקת תפקידים בתוך פרויקט, ומטריצת האינטראקציות קובעת מי מחזיק בהחלטה בתפר בין שני שירותים.

אני לא ממלא אותה לבד: על כל שורה אני יושב עם הבעלים מהצד השני ושואל אילו החלטות הוא מקבל בלעדיי, מה הוא צריך מהתמיכה כדי להחליט מהר, ואיזה תוצר יישאר אחרי.

<!-- вилка: своя матрица — контуры, владельцы, артефакты; что оказалось сюрпризом при заполнении. -->

## כלל "הסכם כפרויקט"

"סיכמנו שפניות עם תסמינים כאלה עוברות ישר לפיתוח." איפה, מתי, מי, ועד מתי? בלי תשובות, בעוד חודש לכל אחד תהיה גרסה משלו, בתום לב. לכן להסכמה צריכים להיות תוקף, בעלים ותוצר — אחרת זה פרויקט ולא הסכם.

- **תוקף.** זו השערת עבודה לתקופה; תאריך בחינה מוריד את החשש להסכים.
- **בעלים.** אדם, לא צוות: "את הדחיפות מאשר מהנדס מסוים, ובהיעדרו — הממלא מקום שלו".
- **תוצר.** רשומה במערכת, עמוד בבסיס הידע, סעיף בנוהל — המקום שבו ההסכמה חיה גם בלעדינו.

```mermaid
flowchart TD
    D["הושגה הסכמה"]:::neutral --> C{"יש תוקף, בעלים ותוצר?"}:::neutral
    C -->|"לא"| N["זה פרויקט ולא הסכם"]:::bad
    N --> X["בעוד חודש שתי גרסאות וויכוח חדש"]:::bad
    C -->|"כן"| A["רשום וגלוי לשני הצדדים"]:::good
    A --> R["בחינה מחדש במועד שנקבע"]:::neutral
```

<!-- вилка: пример провала без артефакта — что договорились, как рассыпалось, что изменили. -->

בבחינה מחדש שואלים שלוש שאלות: האם זה עובד, מה השתנה, ממשיכים או משנים. בלעדיה הסכמות ממשיכות לחיות שנים אחרי שהפסיקו להיות נכונות.

## לא להבטיח בשם צוותים אחרים

הלקוח שואל: "מתי יתקנו?" תנקוב בתאריך שהמצאת — ובעוד שבועיים התמיכה תהיה האשמה. תגיד "זה לא אצלנו" — והתנערת מהשירות שלך. תשובה טובה אומרת מה ידוע, מי הבעלים בצד השני ומתי העדכון הבא: "התקלה אושרה, התיקון אצל צוות X, הבעלים — פלוני; העדכון הבא ביום רביעי, גם אם לא יהיו חדשות". זו הבטחה על התקשורת שלך, לא על לוח הזמנים של מישהו אחר.

אותה נוסחה עובדת גם בפנים: כשנציג מבטיח ללקוח "עוד רגע זה מטופל" וההחלטה תלויה בשלושה צוותים, ההבטחה מתפרקת באותו יום.

עם המטריצה התשובה הזאת מפסיקה להיות אלתור: אם בשורה כתוב שמהנדס מסוים בצד השני מאשר דחיפות, אני לוקח את השורה ומדבר לפיה. בלי מטריצה התשובה נבנית מחדש בכל פעם ותלויה באיך שהיום התגלגל.

## הטמעה בלי עוד מסמך

הסיכון העיקרי הוא שהמטריצה תהפוך למסמך החמישי בתיקייה שאף אחד לא פותח. שלושה דברים שומרים עליה חיה:

- **היא נמצאת איפה שהעבודה.** קישור לשורה מופיע בתבנית ההסלמה, בכרטיס הבעיה, במכתב להנהלה.
- **היא קצרה ומתחילה משורה אחת** — המעגל שבו החיכוך הכי יקר.
- **בוחנים אותה איפה שמחליטים.** עשר דקות בסיכום הרבעוני: מה התיישן, איפה התחלף הבעלים.

אין צורך ללמד את המטריצה בנפרד — וזה הסימן העיקרי שהיא חיה: נציג רואה את השדות שלה בתבנית ההסלמה ולומד אותה תוך שבועיים. אם צריך בשבילה קורס נפרד, הטבלה מתארת עולם שאף אחד לא עובד בו.

המטריצה לא מחליפה אמון ושיחות, אבל היא חוסכת את השיחה הגרועה מכולן — על מי בכלל היה אמור להחליט. והיא מחלקת החלטות, לא אשמה: "בעלים — מוצר" לא אומר שהתמיכה רוחצת בניקיון כפיה — היא עדיין אחראית לאיכות התשובה ללקוח. ברגע שההבחנה הזאת הולכת לאיבוד, המטריצה הופכת לדרך לגלגל פניות הלאה.

<!-- вилка: как матрица живёт у вас — где лежит, как часто пересматривается, что изменилось после внедрения. -->
