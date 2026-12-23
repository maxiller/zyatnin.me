---
slug: support-lead-metric-passport
view: leader
date: 2027-01-04
tags: [kpi, process]
series: support-strategy
part: 23
translations:
  ru:
    title: "Метрика без действия — это картинка: паспорт метрики"
    excerpt: "Метрика без действия — картинка: паспорт метрики с формулой, источником, порогом и действием. Старт с трёх живых метрик."
  en:
    title: "A metric without an action is a picture: the metric passport"
    excerpt: "A metric without an action is just a picture: give it a passport with a formula, a source, a threshold and an action. Start with three."
  he:
    title: "מדד בלי פעולה הוא תמונה: דרכון המדד"
    excerpt: "מדד בלי פעולה הוא תמונה: דרכון מדד עם נוסחה, מקור, סף ופעולה. התחלה משלושה מדדים חיים במקום מעשרה גרפים."
---

<!-- lang:ru -->

## Введение

Дашборд есть у каждой поддержки, и почти у каждой он не меняет ни одного решения: цифры обновляются, а на планёрке всё равно звучит «вроде справляемся».

Я пришёл к простому критерию: у метрики должно быть действие, которое наступает после выхода за порог. Если на вопрос «что мы делаем, если значение ушло за границу» ответа нет, это не метрика, а иллюстрация. В [«Baseline раньше целей»](/ru/blog/lead/support-lead-baseline-first/) речь шла о том, как числа превращаются в цели; здесь — как они превращаются в действия.

## Музей метрик

Первый дашборд, который я получил в наследство, был красивым и бесполезным. Метрики появлялись по одной: кому-то из руководства было интересно, сколько заявок приходит ночью, кому-то — какая доля клиентов пишет повторно. Через год графиков стало столько, что читать их было невозможно. Дашборд открывали только ради скриншота для отчёта, на «почему упало» отвечали «сезонность», и ни одно решение от этих чисел не зависело.

Механика простая: метрика добавляется, чтобы ответить на чей-то вопрос, но никто не договаривается, что делать с ответом. А убрать метрику психологически страшнее, чем добавить, хотя ослепляет как раз избыток графиков.

```mermaid
flowchart TD
    M["Метрика добавлена на дашборд"]:::neutral --> V{"Кто-то открывает дашборд?"}:::neutral
    V -->|"нет"| D["Дашборд живёт сам по себе"]:::bad
    D --> N["Решения принимаются по ощущениям"]:::bad
    N --> M2["Добавляем ещё одну метрику"]:::bad
    M2 --> M
    V -->|"да"| F{"Что делать при выходе за порог?"}:::neutral
    F -->|"нет ответа"| D
    F -->|"действие описано"| A["Живая метрика"]:::good
```

## Критерий живой метрики

Один вопрос отделяет инструмент от картинки: что происходит в понедельник, если цифра за неделю вышла за порог? Ответ должен быть конкретным: кто-то что-то делает до такой-то даты. Отсюда три проверки для любой новой метрики:

- **Владелец** — человек, а не «команда следит». Без него метрика живёт до первого отпуска.
- **Порог**, а не только график. Он может быть грубым: важно, что пересечение означает конкретный разговор, а не новую дискуссию о том, хорошая ли цифра.
- **Границы интерпретации** — что метрика не показывает. Иначе её используют для выводов, которые она не поддерживает, и доверие умирает с первым таким выводом.

И обратная проверка: метрика должна быть кому-то неудобна. Если значение всегда в норме, она не проверяет ничего, кроме собственной исправности.

## Паспорт метрики

Паспорт — страница на каждую метрику, без которой её невозможно интерпретировать одинаково. Он убирает главный источник споров: разные люди считают разные вещи под одним названием. Поля:

- **Формула** — числитель, знаменатель, исключения. Детали вроде «считать по событиям, а не по текущим статусам» решают больше, чем сама метрика.
- **Источник, интервал и окно** — одна система на период; недельный контроль при квартальном окне убирает шум отдельных недель.
- **Владелец, порог и направление** — медленный рост доли повторных обращений важнее, чем сама цифра сегодня.
- **Действие** — кто, что и в какой срок. Если его нельзя сформулировать, метрику не стоит заводить.
- **Границы** — для каких выводов метрика не годится.

Паспорт пишет тот, кто будет действовать по метрике, а не тот, кто её собирает. Изменения формулы и порогов фиксируются с датой и причиной — иначе через год цифра та же, а считается иначе.

<!-- вилка: пример одного своего паспорта целиком — формула, источник, окно, владелец, порог, действие. -->

## Набор метрик серии

Одна метрика отвечает на свой вопрос; только набор показывает, быстро ли мы отвечаем, качественно ли решаем, растёт ли знание и не выгорает ли команда.

| Метрика | Что показывает | Что не показывает |
| --- | --- | --- |
| Время первого ответа (FRT) | Как быстро клиент получает содержательный ответ | Не отличает живой ответ от шаблонного, если определение не зафиксировано |
| MTTA — среднее время до подтверждения заявки | Скорость реакции дежурной смены | Скрывает распределение: среднее может быть в норме при провалах в отдельных сменах |
| MTTR по исходам — среднее время решения | Сколько проблема живёт у клиента | Смешивает работу команды с ожиданием клиента, если не разделять эти времена |
| FCR — доля решений при первом обращении | Как часто хватает одного касания | Растёт при агрессивном закрытии и падает при честной классификации |
| CSAT с охватом | Как клиент оценивает решение | Без охвата не интерпретируется: отвечают в основном крайние случаи |
| Доля повторных обращений | Качество решения, а не скорость закрытия | Зависит от того, считается ли обращение по той же теме повтором |
| Доля решений по базе знаний | Зрелость знаний и потенциал самообслуживания | Не показывает, была ли статья полезной: инженер мог сослаться и всё равно объяснить |
| eNPS команды | Насколько люди готовы рекомендовать работу здесь | Про людей, не про клиентов; измеряется редко и не годится для недельного контроля |

Метрик должно быть меньше, чем действий: из десяти чисел на дашборде живых обычно два-три. А MTTA и MTTR считаются раздельно по критичности — общая средняя смешивает минуты и недели. CSAT не читается без охвата: удовлетворённость без доли ответивших — оценка тех, у кого было настроение отвечать.

<!-- вилка: какие метрики у вас на дашборде сейчас, какие из них действительно живые и какие данные есть в трекере. -->

## Старт с трёх метрик

Собрать всё сразу — путь в тот же музей, только быстрее. Рабочий старт — три метрики, по одной на вопрос:

1. **Скорость.** FRT или MTTA — то, что команда может изменить уже на этой неделе.
2. **Качество.** Доля повторных обращений или FCR — то, что не даёт гнать скорость за счёт клиента.
3. **Знание или люди.** Доля решений по базе знаний либо eNPS — растёт ли система, а не только её пропускная способность.

Три паспорта на страницу каждый, точка А по тем же правилам, пороги — договорённые с командой, а не спущенные сверху. Через месяц проверяю главное: было ли хотя бы одно решение по этим числам? Если нет — не тот порог или не тот владелец. Четвёртая метрика появляется только после того, как три проживут квартал.

<!-- вилка: свои паспорта трёх–пяти метрик и текущие значения — что стало действием в первый квартал. -->

Живая метрика меняет не отчёт, а поведение. Какие из этих механизмов переживут ваш отпуск, проверяет [аудит живучести](/ru/blog/lead/support-lead-resilience-audit/).

<!-- lang:en -->

## Introduction

Every support team has a dashboard, and almost every one of them changes no decisions: the numbers update, and at the stand-up people still say "we seem to be coping".

I arrived at a simple criterion: a metric must have an action that follows when it crosses a threshold. If there is no answer to "what do we do when the value goes out of bounds", it is not a metric but an illustration. ["Baseline before goals"](/en/blog/lead/support-lead-baseline-first/) was about how numbers become goals; this one is about how they become actions.

## The metric museum

The first dashboard I inherited was beautiful and useless. Metrics arrived one at a time: someone in management wanted to know how many tickets come in at night, someone else what share of clients write again. A year later there were so many charts that reading them was impossible. The dashboard was opened only for a report screenshot, "why did it drop" was answered with "seasonality", and no decision depended on these numbers.

The mechanics are simple: a metric is added to answer someone's question, but nobody agrees on what to do with the answer. And removing a metric feels scarier than adding one, even though it is the excess of charts that blinds you.

```mermaid
flowchart TD
    M["A metric is added to the dashboard"]:::neutral --> V{"Does anyone open the dashboard?"}:::neutral
    V -->|"no"| D["The dashboard lives on its own"]:::bad
    D --> N["Decisions are made by feel"]:::bad
    N --> M2["We add one more metric"]:::bad
    M2 --> M
    V -->|"yes"| F{"What to do when a threshold is crossed?"}:::neutral
    F -->|"no answer"| D
    F -->|"the action is described"| A["A live metric"]:::good
```

## The criterion of a live metric

One question separates a tool from a picture: what happens on Monday if last week's number crossed the threshold? The answer must be specific: someone does something by a certain date. Hence three checks for any new metric:

- **An owner** — a person, not "the team keeps an eye on it". Without one, the metric lives until the first vacation.
- **A threshold**, not just a chart. It can be rough: what matters is that crossing it means a specific conversation, not a fresh debate about whether the number is good.
- **Limits of interpretation** — what the metric does not show. Otherwise it gets used for conclusions it does not support, and trust dies with the first such conclusion.

And a reverse check: a metric must be inconvenient for someone. If the value is always within the norm, it tests nothing but its own working order.

## The metric passport

A passport is a page per metric without which it cannot be interpreted the same way by everyone. It removes the main source of arguments: different people counting different things under the same name. The fields:

- **Formula** — numerator, denominator, exclusions. Details like "count by events, not by current statuses" decide more than the metric itself.
- **Source, interval and window** — one system per period; weekly control over a quarterly window removes the noise of single weeks.
- **Owner, threshold and direction** — a slow rise in the share of repeat contacts matters more than today's number.
- **Action** — who, what and by when. If it cannot be formulated, the metric is not worth setting up.
- **Limits** — which conclusions the metric is unfit for.

The passport is written by whoever will act on the metric, not by whoever collects it. Changes to the formula and thresholds are recorded with a date and a reason — otherwise a year later the number is the same but is counted differently.

<!-- вилка: пример одного своего паспорта целиком — формула, источник, окно, владелец, порог, действие. -->

## The series' set of metrics

One metric answers its own question; only a set shows whether we answer fast, resolve well, grow knowledge and keep the team from burning out.

| Metric | What it shows | What it does not show |
| --- | --- | --- |
| Time to first response (FRT) | How fast the client gets a substantive answer | Does not distinguish a real answer from a template one, unless the definition is fixed |
| MTTA — mean time to acknowledge a ticket | How fast the on-call shift reacts | Hides the distribution: the average can be within norm while individual shifts fail |
| MTTR by outcomes — mean time to resolve | How long the problem lives for the client | Blends the team's work with the client's waiting, unless those times are separated |
| FCR — the share of resolutions at first contact | How often one touch is enough | Grows with aggressive closing and falls with honest classification |
| CSAT with coverage | How the client rates the resolution | Cannot be interpreted without coverage: mostly the extreme cases answer |
| Share of repeat contacts | The quality of the resolution, not the speed of closing | Depends on whether a contact on the same topic counts as a repeat |
| Share of resolutions linked to a knowledge base article | The maturity of knowledge and the potential for self-service | Does not show whether the article helped: an engineer could link it and still explain everything |
| Team eNPS | How willing people are to recommend working here | About people, not clients; measured rarely and unfit for weekly control |

There should be fewer metrics than actions: out of ten numbers on a dashboard, usually two or three are alive. And MTTA and MTTR are counted separately by severity — an overall average mixes minutes and weeks. CSAT cannot be read without coverage: satisfaction without the response rate is the rating of those who were in the mood to answer.

<!-- вилка: какие метрики у вас на дашборде сейчас, какие из них действительно живые и какие данные есть в трекере. -->

## Starting with three metrics

Collecting everything at once leads to the same museum, only faster. A working start is three metrics, one per question:

1. **Speed.** FRT or MTTA — something the team can change this very week.
2. **Quality.** The share of repeat contacts or FCR — what stops you from chasing speed at the client's expense.
3. **Knowledge or people.** The share of knowledge-base resolutions or eNPS — whether the system grows, not just its throughput.

Three one-page passports, a point A measured by the same rules, thresholds agreed with the team rather than handed down. A month later I check the main thing: was at least one decision made on these numbers? If not, the threshold or the owner is wrong. A fourth metric appears only after the three have lived through a quarter.

<!-- вилка: свои паспорта трёх–пяти метрик и текущие значения — что стало действием в первый квартал. -->

A live metric changes behavior, not the report. Which of these mechanizms will survive your vacation is what a [resilience audit](/en/blog/lead/support-lead-resilience-audit/) checks.

<!-- lang:he -->

## מבוא

לכל תמיכה יש דאשבורד, וכמעט אצל כולן הוא לא משנה אף החלטה: המספרים מתעדכנים, ובישיבת הבוקר עדיין אומרים "נראה שאנחנו מסתדרים".

הגעתי לקריטריון פשוט: למדד צריכה להיות פעולה שמגיעה אחרי חריגה מהסף. אם לשאלה "מה עושים כשהערך חרג מהגבול" אין תשובה, זה לא מדד אלא איור. ב["בסיס לפני מטרות"](/he/blog/lead/support-lead-baseline-first/) דובר על איך מספרים הופכים למטרות; כאן — איך הם הופכים לפעולות.

## מוזיאון המדדים

הדאשבורד הראשון שקיבלתי בירושה היה יפה וחסר תועלת. המדדים נוספו אחד־אחד: מישהו בהנהלה רצה לדעת כמה פניות מגיעות בלילה, מישהו אחר — איזה חלק מהלקוחות כותב שוב. אחרי שנה היו בו כל כך הרבה גרפים שאי אפשר היה לקרוא אותם. פתחו אותו רק בשביל צילום מסך לדוח, על "למה זה ירד" ענו "עונתיות", ואף החלטה לא הייתה תלויה במספרים האלה.

המנגנון פשוט: מדד נוסף כדי לענות על שאלה של מישהו, אבל אף אחד לא מסכם מה עושים עם התשובה. ולהסיר מדד מפחיד יותר מלהוסיף, אף שדווקא עודף הגרפים הוא שמעוור.

```mermaid
flowchart TD
    M["מדד נוסף לדאשבורד"]:::neutral --> V{"מישהו פותח את הדאשבורד?"}:::neutral
    V -->|"לא"| D["הדאשבורד חי מעצמו"]:::bad
    D --> N["החלטות מתקבלות לפי תחושה"]:::bad
    N --> M2["מוסיפים עוד מדד"]:::bad
    M2 --> M
    V -->|"כן"| F{"מה עושים בחריגה מהסף?"}:::neutral
    F -->|"אין תשובה"| D
    F -->|"הפעולה מתוארת"| A["מדד חי"]:::good
```

## הקריטריון של מדד חי

שאלה אחת מפרידה בין כלי לתמונה: מה קורה ביום שני אם המספר של השבוע חרג מהסף? התשובה צריכה להיות קונקרטית: מישהו עושה משהו עד תאריך מסוים. מכאן שלוש בדיקות לכל מדד חדש:

- **בעלים** — אדם, לא "הצוות עוקב". בלעדיו המדד חי עד החופשה הראשונה.
- **סף**, לא רק גרף. הוא יכול להיות גס: העיקר שחציית הסף פירושה שיחה מוגדרת, ולא ויכוח חדש על השאלה אם המספר טוב.
- **גבולות פרשנות** — מה המדד לא מראה. אחרת ישתמשו בו למסקנות שהוא לא תומך בהן, והאמון ימות עם המסקנה הראשונה כזאת.

ובדיקה הפוכה: המדד צריך להפריע למישהו. אם הערך תמיד בטווח התקין, הוא לא בודק דבר מלבד תקינותו שלו.

## דרכון המדד

דרכון הוא עמוד לכל מדד, שבלעדיו אי אפשר לפרש אותו אותו דבר אצל כולם. הוא מסיר את המקור העיקרי לוויכוחים: אנשים שונים סופרים דברים שונים תחת אותו שם. השדות:

- **נוסחה** — מונה, מכנה, החרגות. פרטים כמו "לספור לפי אירועים, לא לפי סטטוסים נוכחיים" מכריעים יותר מהמדד עצמו.
- **מקור, תדירות וחלון** — מערכת אחת לתקופה; בקרה שבועית על חלון רבעוני מסננת את הרעש של שבועות בודדים.
- **בעלים, סף וכיוון** — עלייה איטית בחלק הפניות החוזרות חשובה מהמספר של היום.
- **פעולה** — מי, מה ועד מתי. אם אי אפשר לנסח אותה, לא כדאי להקים את המדד.
- **גבולות** — לאילו מסקנות המדד לא מתאים.

את הדרכון כותב מי שיפעל לפי המדד, לא מי שאוסף אותו. שינויים בנוסחה ובספים נרשמים עם תאריך וסיבה — אחרת בעוד שנה המספר אותו מספר, אבל נספר אחרת.

<!-- вилка: пример одного своего паспорта целиком — формула, источник, окно, владелец, порог, действие. -->

## סט המדדים של הסדרה

כל מדד עונה על השאלה שלו; רק סט מראה אם אנחנו עונים מהר, פותרים טוב, מגדילים את הידע ולא שורפים את הצוות.

| מדד | מה הוא מראה | מה הוא לא מראה |
| --- | --- | --- |
| זמן לתגובה ראשונה (FRT) | כמה מהר הלקוח מקבל תשובה מהותית | לא מבדיל בין תשובה אנושית לתבניתית, אם ההגדרה לא נקבעה |
| MTTA — הזמן הממוצע עד אישור הפנייה | מהירות התגובה של המשמרת התורנית | מסתיר את ההתפלגות: הממוצע יכול להיות תקין כשיש כשלים במשמרות מסוימות |
| MTTR לפי תוצאות — זמן הפתרון הממוצע | כמה זמן הבעיה חיה אצל הלקוח | מערבב עבודת צוות עם המתנה של הלקוח, אם לא מפרידים בין הזמנים |
| FCR — חלק הפתרונות בפנייה הראשונה | באיזו תדירות מספיק מגע אחד | עולה כשסוגרים באגרסיביות ויורד כשמסווגים ביושר |
| CSAT עם כיסוי | איך הלקוח מעריך את הפתרון | בלי כיסוי אין לו פרשנות: עונים בעיקר מקרי הקצה |
| חלק הפניות החוזרות | איכות הפתרון, לא מהירות הסגירה | תלוי בשאלה אם פנייה באותו נושא נחשבת חזרה |
| חלק הפתרונות עם הפניה למאמר | בגרות הידע והפוטנציאל לשירות עצמי | לא מראה אם המאמר עזר: המוקדן יכול היה להפנות ובכל זאת להסביר |
| eNPS של הצוות | עד כמה אנשים מוכנים להמליץ לעבוד כאן | על אנשים, לא על לקוחות; נמדד לעיתים נדירות ולא מתאים לבקרה שבועית |

מדדים צריכים להיות פחות מפעולות: מתוך עשרה מספרים בדאשבורד, חיים בדרך כלל שניים־שלושה. ואת MTTA ו־MTTR סופרים בנפרד לפי חומרה — ממוצע כללי מערבב דקות ושבועות. ואת CSAT אי אפשר לקרוא בלי כיסוי: שביעות רצון בלי שיעור המשיבים היא הציון של מי שהיה במצב רוח לענות.

<!-- вилка: какие метрики у вас на дашборде сейчас, какие из них действительно живые и какие данные есть в трекере. -->

## להתחיל משלושה מדדים

לאסוף הכול בבת אחת זו דרך לאותו מוזיאון, רק מהר יותר. התחלה שעובדת היא שלושה מדדים, אחד לכל שאלה:

1. **מהירות.** FRT או MTTA — משהו שהצוות יכול לשנות כבר השבוע.
2. **איכות.** חלק הפניות החוזרות או FCR — מה שלא נותן לרדוף אחרי מהירות על חשבון הלקוח.
3. **ידע או אנשים.** חלק הפתרונות עם הפניה למאמר או eNPS — האם המערכת גדלה, ולא רק התפוקה שלה.

שלושה דרכונים של עמוד אחד, נקודת פתיחה שנמדדת באותם כללים, ספים שסוכמו עם הצוות ולא הונחתו מלמעלה. אחרי חודש אני בודק את העיקר: האם התקבלה לפחות החלטה אחת לפי המספרים האלה? אם לא — הסף לא נכון או הבעלים לא נכון. מדד רביעי נוסף רק אחרי ששלושת הראשונים שרדו רבעון.

<!-- вилка: свои паспорта трёх–пяти метрик и текущие значения — что стало действием в первый квартал. -->

מדד חי משנה התנהגות, לא דוח. אילו מהמנגנונים האלה ישרדו את החופשה שלכם — את זה בודקת [ביקורת עמידות](/he/blog/lead/support-lead-resilience-audit/).
