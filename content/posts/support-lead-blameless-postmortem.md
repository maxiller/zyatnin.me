---
slug: support-lead-blameless-postmortem
view: leader
date: 2026-12-29
tags: [process, team-leadership]
series: support-strategy
part: 21
translations:
  ru:
    title: "Blameless-разбор инцидента: хронология без имён"
    excerpt: "Разбор инцидента ищет организационную причину, а не виноватого: хронология без имён, действия с владельцами и сроками."
  en:
    title: "A blameless postmortem: a timeline without names"
    excerpt: "An incident review looks for the organizational cause rather than a culprit: a timeline without names, actions with owners and dates."
  he:
    title: "ניתוח תקלה blameless: כרונולוגיה בלי שמות"
    excerpt: "ניתוח תקלה מחפש סיבה ארגונית ולא אשם: כרונולוגיה בלי שמות, ופעולות עם בעלים ומועדים במקום חיפוש אשמים."
---

<!-- lang:ru -->

## Введение

Разбор инцидента, который начинается с вопроса «кто это сделал», даёт предсказуемый результат: в следующий раз о проблеме узнают позже, когда её уже нельзя скрыть.

Поэтому я держусь правила: на разборе обсуждают решения и условия, в которых они принимались, а не людей. Такой разбор называют blameless — разбор без обвинений. Его цель — организационная причина: отсутствующий регламент, неоднозначный признак в мониторинге, нехватка прав, пропущенная проверка перед изменением. «Без имён» относится к прошлому, а не к будущему: у каждого действия после разбора есть владелец и срок.

В [«Годе лида по кварталам»](/ru/blog/lead/support-lead-year-roadmap/) разборы стоят в четвёртом квартале — как способ замкнуть цикл, а не как ритуал отчётности.

## Почему поиск виноватого не предотвращает повтор

Виноватый находится почти всегда, и почти всегда это не тот, кто задал условия: дежурный инженер не создавал мониторинг с зелёным статусом и не писал регламент. Он оказался последним в цепочке, где решение выглядело правильным.

- **«Человеческий фактор» ничего не объясняет.** Это не причина, а место, где причина проявилась. Содержательный вопрос: почему решение выглядело правильным и почему система не поймала его до клиента.
- **Система остаётся прежней.** Действие «провести беседу» не меняет ни признак в мониторинге, ни порядок в очереди. Через месяц то же случается с другим дежурным.
- **Люди начинают молчать.** Участник не упоминает предупреждение в чате, потому что это звучит как признание вины, а команда учится, что о сбое выгодно молчать до последнего.

```mermaid
flowchart TD
    I["Инцидент случился"]:::neutral --> Q{"С чего начинается разбор?"}:::neutral
    Q -->|"с поиска виноватого"| P["Назван человек"]:::bad
    P --> H["Человеческий фактор как причина"]:::bad
    H --> S["Система осталась прежней"]:::bad
    S --> R["Тот же сбой повторяется с другим человеком"]:::bad
    R --> I
    Q -->|"с восстановления хронологии"| C["Видны решения и условия"]:::neutral
    C --> O["Названа организационная причина"]:::neutral
    O --> A["Действие с владельцем и сроком"]:::good
    A --> L["Повтор менее вероятен или дешевле"]:::good
```

Левая ветка приятнее: у неё есть финал и виновник. Правая медленнее — нужно признать, что часть вины лежит на процессах, которые вы же и построили. Зато только она меняет то, от чего зависит повтор.

## Структура разбора

Без структуры обсуждается самое интересное — техническая причина, — а влияние и организационные условия остаются за кадром. Минимальный состав:

- **Влияние.** Кого задело, какие каналы, что было недоступно и сколько. Поле идёт первым, иначе разбор превращается в семинар о редкой причине.
- **Хронология.** События и решения по часам систем: заявки, мониторинг, чат дежурства, история изменений. Не по памяти — она подгоняет картину под известный финал.
- **Техническая и организационная причины.** Первая отвечает «как сломалось», вторая — почему система допустила изменение без проверки или первая линия не увидела массовость. Действия задаёт вторая.
- **Что сработало хорошо.** Обязательное поле, иначе разбор становится наказанием.
- **Действия** — с владельцами и датами.

Разбор проводится в первые рабочие дни, пока хронология собирается по логам, а не по легендам. Ведёт его человек, не участвовавший в восстановлении.

## Хронология без имён

Главная техника — роли вместо фамилий. Вместо «инженер не проверил срок действия сертификата» — «дежурный инженер не получил уведомления об истечении сертификата». Фамилия приклеивает к событию оценку, и участники обсуждают, внимателен ли человек. Роль оставляет место для вопроса об условиях — единственного, на который можно ответить действием. Если один и тот же шаг повторяется у разных людей, вопрос «что общего у этих условий» становится очевидным.

Запись состоит из четырёх элементов: момент по часам систем, событие без оценки («шлюз вернул ошибку рукопожатия», а не «шлюз вёл себя странно»), что было известно участнику и какое решение принято. Ключевой элемент — третий: решение оценивается вместе с информацией, которая была у человека в тот момент, а не с той, что появилась к разбору.

Согласованная хронология не переписывается: уточнения добавляются отдельной строкой. Противоречия между участниками остаются в тексте — это факт о процессе, где информация не была общей.

<!-- вилка: фрагмент своей хронологии — 3–5 строк «роль — событие — известное — решение» из реального разбора. -->

## Разобранный пример

Типовой сценарий, техническая причина в котором скучная, а организационная — нет.

**Влияние.** Клиенты не получают ответов на письма; остальные каналы работают, заявки в трекере создаются исправно.

**Хронология.** Плановое изменение на шлюзе применяется по регламенту; дежурный видит зелёный статус; в течение смены приходят однотипные жалобы, каждую обрабатывают отдельно; инженер второй линии замечает совпадение времени жалоб с окном изменения.

**Техническая причина.** В цепочке остался промежуточный сертификат с истёкшим сроком; часть почтовых серверов отвечает на такое рукопожатие отказом.

**Организационная причина.** У изменения не было критерия «канал принимает письмо после изменения»; мониторинг проверял только доступность порта, а не бизнес-функцию; у первой линии не было признака массовости по одному каналу.

**Что сработало хорошо.** Сопоставление времени жалоб с окном изменения сократило поиск; сохранённые входящие письма позволили точно описать влияние.

**Действия.** Синтетическая проверка приёма письма после изменений — владелец в эксплуатации; правило триажа «однотипные заявки по одному каналу сводятся в один инцидент» — в поддержке; проверка цепочки сертификатов в регламенте изменения — в инфраструктуре.

Основное время такого разбора уходит не на техническую причину, а на разговор о том, почему три команды не имели общей картины.

<!-- вилка: свой инцидент — влияние, хронология в три строки, организационная причина, что сработало. -->

## Судьба действий

Частая проблема разбора — не качество выводов, а то, что решения не выполняются.

- **Владелец — человек, срок — дата.** «Команда должна наладить мониторинг в следующем квартале» не обязывает никого.
- **Действие живёт в общем трекере и их немного.** Отдельный документ про инциденты читают один раз; пять-семь строк на разбор — предел.
- **Статус — на следующем разборе.** Просроченное обсуждается как организационная причина — срок был нереалистичный или приоритет не дан, — а не как вопрос дисциплины.

<!-- вилка: как вы ведёте действия после разборов — где они лежат, как проверяется статус, что было с первым разбором. -->

Разбор без имён не делает команду мягче — он делает её быстрее: люди приходят с фактами, а не с защитной версией событий. Что делать с причинами, которые нельзя исправить внутри поддержки, — в [«Карточке проблемы для продукта»](/ru/blog/lead/support-lead-problem-card/).

<!-- lang:en -->

## Introduction

An incident review that opens with "who did this" delivers something predictable: next time the problem is discovered later, when it can no longer be hidden.

So I keep to a rule: a review discusses decisions and the conditions they were made in, not people. That kind of review is called blameless. Its goal is the organizational cause: a missing procedure, an ambiguous signal in monitoring, a lack of access rights, a check skipped before a change. "Without names" applies to the past, not the future: every action after the review has an owner and a date.

In ["A support lead's year by quarters"](/en/blog/lead/support-lead-year-roadmap/) reviews sit in the fourth quarter, as a way to close the loop rather than as a reporting ritual.

## Why finding someone to blame does not prevent a repeat

The guilty party is almost always found, and almost always it is not the person who set the conditions: the on-call engineer did not build the monitoring that showed green, and did not write the procedure. They were the last link in a chain where the decision looked correct.

- **"Human error" explains nothing.** It is not a cause but the place where the cause surfaced. The real question is why the decision looked correct and why the system did not catch it before the client did.
- **The system stays as it was.** "Have a word with them" changes neither the monitoring signal nor the queue. A month later the same thing happens to a different on-call engineer.
- **People go quiet.** A participant leaves out the warning they saw in the chat because it sounds like an admission of guilt, and the team learns it pays to stay silent about a failure until the last moment.

```mermaid
flowchart TD
    I["An incident happened"]:::neutral --> Q{"Where does the review start?"}:::neutral
    Q -->|"with finding someone to blame"| P["A person is named"]:::bad
    P --> H["Human error as the cause"]:::bad
    H --> S["The system is unchanged"]:::bad
    S --> R["The same failure repeats with someone else"]:::bad
    R --> I
    Q -->|"with rebuilding the timeline"| C["Decisions and conditions are visible"]:::neutral
    C --> O["An organizational cause is named"]:::neutral
    O --> A["An action with an owner and a date"]:::good
    A --> L["A repeat is less likely or cheaper"]:::good
```

The left branch feels better: it has an ending and a culprit. The right one is slower — you have to admit that part of the blame lies with processes you built yourself. But only the right one changes what a repeat depends on.

## The structure of a review

Without structure the most interesting thing gets discussed — the technical cause — while impact and organizational conditions stay out of frame. The minimum contents:

- **Impact.** Who was hit, which channels, what was unavailable and for how long. It comes first, otherwise the review turns into a seminar about a rare cause.
- **Timeline.** Events and decisions by system clocks: tickets, monitoring, the on-call chat, change history. Not from memory — memory bends the picture to fit the known ending.
- **Technical and organizational causes.** The first answers "how it broke", the second why the system allowed a change without a check or why the first line did not see the scale. The second one sets the actions.
- **What worked well.** Mandatory, otherwise the review becomes punishment.
- **Actions** — with owners and dates.

The review happens in the first working days, while the timeline still comes from logs rather than legends. It is run by someone who did not take part in the recovery.

## A timeline without names

The main technique is roles instead of surnames. Instead of "the engineer did not check the certificate expiry date" — "the on-call engineer did not receive a notification about the certificate expiring". A surname glues an evaluation onto the event, and participants discuss whether the person is attentive. A role leaves room for the question about conditions — the only one that can be answered with an action. If the same step repeats across different people, the question "what do these conditions have in common" becomes obvious.

A record has four elements: the moment by system clocks, the event without evaluation ("the gateway returned a handshake error", not "the gateway was behaving strangely"), what the participant knew, and which decision was taken. The third is the key one: a decision is judged with the information the person had at that moment, not with what appeared by the time of the review.

An agreed timeline is not rewritten: clarifications go on a separate line. Contradictions between participants stay in the text — they are a fact about a process where information was not shared.

<!-- вилка: фрагмент своей хронологии — 3–5 строк «роль — событие — известное — решение» из реального разбора. -->

## A worked example

A typical scenario whose technical cause is boring and whose organizational cause is not.

**Impact.** Clients get no replies to their emails; the other channels work, and tickets are created in the tracker as usual.

**Timeline.** A scheduled gateway change is applied by the procedure; the on-call engineer sees green; identical complaints arrive during the shift and each is handled separately; a second-line engineer notices the complaint times coincide with the change window.

**Technical cause.** An expired intermediate certificate was left in the chain; some mail servers reject a handshake like that.

**Organizational cause.** The change had no criterion "the channel accepts mail after the change"; monitoring checked only port availability, not the business function; the first line had no signal of scale on a single channel.

**What worked well.** Matching complaint times with the change window shortened the search; the saved incoming messages let the impact be described precisely.

**Actions.** A synthetic check of mail acceptance after changes — owner in operations; a triage rule "identical tickets on one channel are merged into one incident" — in support; a certificate chain check in the change procedure — in infrastructure.

Most of such a review goes not to the technical cause but to why three teams had no shared picture.

<!-- вилка: свой инцидент — влияние, хронология в три строки, организационная причина, что сработало. -->

## The fate of actions

The common problem with a review is not the quality of conclusions but that decisions do not get carried out.

- **The owner is a person, the deadline is a date.** "The team should sort out monitoring next quarter" commits nobody.
- **Actions live in the shared tracker, and there are few of them.** A separate incident document is read once; five to seven lines per review is the limit.
- **Status is checked at the next review.** An overdue action is discussed as an organizational cause — the date was unrealistic or priority was never given — not as a matter of discipline.

<!-- вилка: как вы ведёте действия после разборов — где они лежат, как проверяется статус, что было с первым разбором. -->

A review without names does not make a team softer — it makes it faster: people arrive with facts instead of a defensive version of events. What to do with causes that cannot be fixed inside support is in ["A problem card for product"](/en/blog/lead/support-lead-problem-card/).

<!-- lang:he -->

## מבוא

ניתוח תקלה שמתחיל בשאלה "מי עשה את זה" נותן תוצאה צפויה: בפעם הבאה הבעיה תתגלה מאוחר יותר, כשכבר אי אפשר להסתיר אותה.

לכן אני מחזיק בכלל: בניתוח דנים בהחלטות ובתנאים שבהם הן התקבלו, לא באנשים. ניתוח כזה נקרא blameless — ניתוח בלי האשמות. המטרה שלו היא הסיבה הארגונית: נוהל חסר, סימן לא חד־משמעי בניטור, חוסר הרשאות, בדיקה שהוחמצה לפני שינוי. "בלי שמות" מתייחס לעבר, לא לעתיד: לכל פעולה אחרי הניתוח יש בעלים ומועד.

ב["שנה של מנהל תמיכה לפי רבעונים"](/he/blog/lead/support-lead-year-roadmap/) הניתוחים עומדים ברבעון הרביעי — כדרך לסגור מעגל, לא כטקס דיווח.

## למה חיפוש האשם לא מונע חזרה

אשם נמצא כמעט תמיד, וכמעט תמיד זה לא מי שקבע את התנאים: המוקדן התורן לא בנה ניטור שמציג סטטוס ירוק ולא כתב את הנוהל. הוא פשוט היה האחרון בשרשרת שבה ההחלטה נראתה נכונה.

- **"הגורם האנושי" לא מסביר דבר.** זה לא סיבה אלא המקום שבו הסיבה התגלתה. השאלה האמיתית: למה ההחלטה נראתה נכונה, ולמה המערכת לא עצרה אותה לפני שהגיעה ללקוח.
- **המערכת נשארת כפי שהייתה.** "לשוחח עם העובד" לא משנה לא את הסימן בניטור ולא את התור. כעבור חודש אותו דבר קורה למוקדן תורן אחר.
- **אנשים מתחילים לשתוק.** משתתף לא מזכיר שראה אזהרה בצ'אט, כי זה נשמע כמו הודאה באשמה, והצוות לומד שכדאי לשתוק על תקלה עד הרגע האחרון.

```mermaid
flowchart TD
    I["תקלה התרחשה"]:::neutral --> Q{"במה מתחיל הניתוח?"}:::neutral
    Q -->|"בחיפוש האשם"| P["אדם נקרא בשם"]:::bad
    P --> H["הגורם האנושי כסיבה"]:::bad
    H --> S["המערכת נשארה כפי שהייתה"]:::bad
    S --> R["אותה תקלה חוזרת עם אדם אחר"]:::bad
    R --> I
    Q -->|"משחזור הכרונולוגיה"| C["רואים החלטות ותנאים"]:::neutral
    C --> O["נקראת סיבה ארגונית"]:::neutral
    O --> A["פעולה עם בעלים ומועד"]:::good
    A --> L["החזרה פחות סבירה או זולה יותר"]:::good
```

הענף השמאלי נעים יותר: יש לו סוף ויש אשם. הימני איטי יותר — צריך להודות שחלק מהאשמה מונח על תהליכים שבניתם בעצמכם. אבל רק הוא משנה את מה שממנו נובעת החזרה.

## מבנה הניתוח

בלי מבנה דנים בדבר המעניין ביותר — בסיבה הטכנית — וההשפעה והתנאים הארגוניים נשארים מחוץ לתמונה. ההרכב המינימלי:

- **השפעה.** את מי זה פגע, באילו ערוצים, מה לא היה זמין וכמה זמן. השדה הזה ראשון, אחרת הניתוח הופך לסמינר על סיבה נדירה.
- **כרונולוגיה.** אירועים והחלטות לפי שעון המערכות: פניות, ניטור, צ'אט התורנות, היסטוריית שינויים. לא מהזיכרון — הוא מיישר את התמונה לפי הסוף הידוע.
- **סיבה טכנית וסיבה ארגונית.** הראשונה עונה "איך זה נשבר", השנייה — למה המערכת אפשרה שינוי בלי בדיקה או למה הקו הראשון לא ראה את ההיקף. את הפעולות קובעת השנייה.
- **מה עבד טוב.** שדה חובה, אחרת הניתוח הופך לענישה.
- **פעולות** — עם בעלים ותאריכים.

הניתוח נערך בימי העבודה הראשונים, כל עוד הכרונולוגיה נאספת מהלוגים ולא מהאגדות. מנהל אותו מי שלא השתתף בשיקום.

## כרונולוגיה בלי שמות

הטכניקה המרכזית היא תפקידים במקום שמות. במקום "המהנדס לא בדק את תוקף התעודה" — "המוקדן התורן לא קיבל התראה על פקיעת התעודה". שם מדביק לאירוע הערכה, והמשתתפים דנים בשאלה אם האדם קשוב. תפקיד משאיר מקום לשאלה על התנאים — השאלה היחידה שאפשר לענות עליה בפעולה. אם אותו צעד חוזר אצל אנשים שונים, השאלה "מה משותף לתנאים האלה" נעשית מובנת מאליה.

לרשומה ארבעה מרכיבים: הרגע לפי שעון המערכות, האירוע בלי הערכה ("השער החזיר שגיאת לחיצת יד", לא "השער התנהג מוזר"), מה היה ידוע למשתתף ואיזו החלטה התקבלה. המרכיב השלישי הוא העיקר: שופטים החלטה לפי המידע שהיה לאדם באותו רגע, לא לפי מה שהתברר עד הניתוח.

כרונולוגיה שסוכמה לא נכתבת מחדש: הבהרות מתווספות בשורה נפרדת. סתירות בין המשתתפים נשארות בטקסט — הן עובדה על תהליך שבו המידע לא היה משותף.

<!-- вилка: фрагмент своей хронологии — 3–5 строк «роль — событие — известное — решение» из реального разбора. -->

## דוגמה מנותחת

תרחיש טיפוסי שהסיבה הטכנית בו משעממת, והארגונית — לא.

**השפעה.** לקוחות לא מקבלים תשובות למיילים; שאר הערוצים עובדים, ופניות בטראקר נוצרות כרגיל.

**כרונולוגיה.** שינוי מתוכנן בשער מוחל לפי הנוהל; המוקדן התורן רואה סטטוס ירוק; במהלך המשמרת מגיעות תלונות זהות, וכל אחת מטופלת בנפרד; מוקדן מהקו השני מבחין שזמני התלונות חופפים לחלון השינוי.

**סיבה טכנית.** בשרשרת נשארה תעודת ביניים שפג תוקפה; חלק משרתי הדואר דוחים לחיצת יד כזאת.

**סיבה ארגונית.** לשינוי לא היה קריטריון "הערוץ מקבל מייל אחרי השינוי"; הניטור בדק רק את זמינות הפורט ולא את הפונקציה העסקית; לקו הראשון לא היה סימן להיקף בערוץ אחד.

**מה עבד טוב.** ההצלבה של זמני התלונות עם חלון השינוי קיצרה את החיפוש; המיילים הנכנסים שנשמרו אפשרו לתאר את ההשפעה במדויק.

**פעולות.** בדיקה סינתטית לקליטת מייל אחרי שינויים — הבעלים בתפעול; כלל מיון "פניות זהות בערוץ אחד מאוחדות לתקלה אחת" — בתמיכה; בדיקת שרשרת התעודות בנוהל השינוי — בתשתית.

רוב הזמן בניתוח כזה הולך לא על הסיבה הטכנית, אלא על השאלה למה לשלושה צוותים לא הייתה תמונה משותפת.

<!-- вилка: свой инцидент — влияние, хронология в три строки, организационная причина, что сработало. -->

## גורל הפעולות

הבעיה השכיחה בניתוח היא לא איכות המסקנות, אלא שההחלטות לא מבוצעות.

- **הבעלים הוא אדם, המועד הוא תאריך.** "הצוות צריך לסדר את הניטור ברבעון הבא" לא מחייב אף אחד.
- **הפעולות יושבות בטראקר המשותף, ויש מעט מהן.** מסמך נפרד על תקלות קוראים פעם אחת; חמש־שבע שורות לניתוח הן הגבול.
- **הסטטוס נבדק בניתוח הבא.** פעולה שאיחרה נדונה כסיבה ארגונית — המועד לא היה מציאותי או שלא ניתנה עדיפות — ולא כשאלת משמעת.

<!-- вилка: как вы ведёте действия после разборов — где они лежат, как проверяется статус, что было с первым разбором. -->

ניתוח בלי שמות לא עושה את הצוות רך יותר — הוא עושה אותו מהיר יותר: אנשים מגיעים עם עובדות ולא עם גרסה מגוננת. מה עושים עם סיבות שאי אפשר לתקן בתוך התמיכה — ב["כרטיס בעיה למוצר"](/he/blog/lead/support-lead-problem-card/).
