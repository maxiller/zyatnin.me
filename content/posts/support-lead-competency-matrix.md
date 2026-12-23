---
slug: support-lead-competency-matrix
view: leader
date: 2026-12-15
tags: [team-leadership, hiring, process]
series: support-strategy
part: 16
translations:
  ru:
    title: "Матрица компетенций: закрываем одноточечные риски"
    excerpt: "Матрица компетенций делает одноточечный риск видимым: навыки, люди, уровни — и норматив «критичный навык уровня 3+ минимум у двух»."
  en:
    title: "The competency matrix: closing single points of failure"
    excerpt: "A competency matrix makes single points of failure visible: skills, people, levels — and the standard of at least two people at level 3+ for every critical skill."
  he:
    title: "מטריצת כישורים: סוגרים נקודות כשל יחידות"
    excerpt: "מטריצת כישורים חושפת נקודות כשל יחידות: כישורים, אנשים ורמות — ותקן של לפחות שני אנשים ברמה 3 ומעלה לכל כישור קריטי."
---

<!-- lang:ru -->

## Введение

Первый раз это случилось в самый неудачный момент: единственный человек, который знал один из продуктов, ушёл в отпуск. Через двадцать минут выяснилось, что никто не может ни воспроизвести проблему, ни объяснить клиенту, что происходит. Очередь встала не из-за нагрузки, а из-за отсутствия одного человека.

С тех пор я считаю знание свойством конкретных людей: если у навыка один носитель, это не компетенция, а зависимость. Матрица компетенций — таблица «навыки × люди × уровни» — делает эту зависимость видимой до того, как она сработает.

## Одноточечный риск

Одноточечный риск — критичный для сервиса навык в единственном экземпляре. Ломается он одинаково, отличается только повод: отпуск, больничный, увольнение, переход в другую команду. Сервис получает очередь без хозяина. Человек получает роль, из которой нельзя выйти: ни нормального отпуска, ни повышения без оговорки «его некем заменить».

<!-- вилка: свои точки риска — навыки, которые держатся на одном человеке. -->

Риском не считается редкий навык, который нужен раз в год и закрывается вендором или разработкой: держать второго эксперта дороже, чем изредка подождать.

## Матрица: навыки × люди × уровни

По строкам — навыки, по столбцам — люди, в клетках — уровень. Без уровней матрица превращается в список галочек, поэтому шкала нужна, но простая.

| Уровень | Что значит | Что можно поручить |
| --- | --- | --- |
| 1 | Знает теорию, нужна поддержка | Простые заявки по инструкции, под проверкой |
| 2 | Решает типовое сам | Типовой поток и дежурства |
| 3 | Решает нестандартное и объясняет другому | Сложные заявки и наставничество |
| 4 | Владеет направлением и задаёт правила | Развитие навыка в команде и решения по нему |

Навыки берутся из работы, а не из должностной инструкции: продукты, типы проблем, инструменты, письменная коммуникация. Список из тридцати пунктов заполнят за неделю и забудут через месяц; рабочий размер — тот, где каждый навык кто-то действительно может потерять.

Чтобы заполнение не стало бюрократией, я держу три правила:

- **Уровень — по готовности доверить работу.** Не «насколько ты хорош», а «могу ли я отдать тебе такую заявку без проверки».
- **Заполнять вдвоём.** Инженер и лид ставят оценки независимо, обсуждается только расхождение.
- **Не смешивать с оценкой результата.** Матрица — про возможности, а не про то, как человек отработал квартал.

<!-- вилка: фрагмент своей матрицы — 4–6 навыков и 3–4 человека. -->

Самое ценное — разговор при заполнении: почти каждый раз находится навык, где я был уверен в двух носителях, а один из них такие заявки ни разу не решал.

## Норматив «уровень 3+ у двух человек»

У каждого критичного навыка должно быть не меньше двух человек уровня 3 и выше. Не два человека вообще, а два, которые решают нестандартное без моего участия. Два — минимум, чтобы пережить отсутствие одного; третий уровень — граница самостоятельности: первому и второму в аварии нужен кто-то, кто проверит. Второй носитель заодно проверяет первого — единственного эксперта некому поправить.

Неприятное следствие: норматив требует времени от сильных. Второй носитель появляется не после рассказа, а когда сам решает несколько сложных заявок под проверкой первого. Это работа со страховкой, и её надо планировать в нагрузке.

## ИПР на 1–2 навыка

ИПР — индивидуальный план развития — получается из матрицы сам, если держать три ограничения. Один-два навыка: план из семи пунктов не выполнить при восьми часах заявок в день. Проверка работой: не «изучить продукт», а «самостоятельно закрыть три сложные заявки и разобрать одну на общем разборе». Роли: инженер, наставник из носителей навыка и лид, который отвечает за время и заявки нужного типа.

```mermaid
flowchart TD
    M["Матрица заполнена"]:::neutral --> G{"Есть критичный навык с одним носителем?"}:::neutral
    G -->|"да"| I["ИПР на один-два навыка"]:::good
    I --> W["Практика на реальных заявках с проверкой"]:::neutral
    W --> C{"Второй носитель подтверждён?"}:::neutral
    C -->|"да"| M
    C -->|"нет"| R["Пересматриваем способ развития"]:::neutral
    R --> I
    G -->|"нет"| N["Смотрим, что развивать дальше"]:::neutral
```

<!-- вилка: пример ИПР из своей практики — навык, шаг, способ проверки. -->

## Пересмотр матрицы

Раз в квартал матрицу сверяю: где появился второй носитель, где открылась новая дыра, где норматив выполнен только на бумаге. Если второго носителя редкого навыка вырастить не из кого, задача уходит в найм; иногда дыру закрывает хорошая инструкция, а не человек.

Матрица — не документ про людей, а про способность сервиса работать без конкретного человека. Уровень 1 не значит «слабый», а единственный носитель уровня 4 создаёт риск независимо от квалификации.

<!-- lang:en -->

## Introduction

It first happened at the worst possible moment: the only person who knew one of the products went on vacation. Twenty minutes later it turned out nobody could reproduce the problem or explain to a client what was going on. The queue stalled not from load but from the absence of one person.

Since then I treat knowledge as a property of specific people: if a skill has one holder, that isn't competency, it's a dependency. The competency matrix — a skills × people × levels table — makes that dependency visible before it fires.

## A single point of failure

A single point of failure is a skill critical to the service that exists in one copy. It breaks the same way every time; only the trigger differs: vacation, sick leave, resignation, a move to another team. The service gets a queue without an owner. The person gets a role they can't leave: no normal vacation, no promotion without the caveat "there's nobody to replace them".

<!-- вилка: свои точки риска — навыки, которые держатся на одном человеке. -->

A rare skill needed once a year and covered by a vendor or engineering isn't a risk: keeping a second expert costs more than waiting occasionally.

## The matrix: skills × people × levels

Skills down the rows, people across the columns, levels in the cells. Without levels the matrix becomes a checklist, so a scale is needed — but a simple one.

| Level | What it means | What can be handed over |
| --- | --- | --- |
| 1 | Knows the theory, needs support | Simple tickets by the book, under review |
| 2 | Handles routine work alone | Routine flow and duty shifts |
| 3 | Solves the non-standard and explains it to others | Hard tickets and mentoring |
| 4 | Owns the domain and sets the rules | Developing the skill in the team and decisions about it |

Skills come from the work, not from a job description: products, problem types, tools, written communication. A thirty-item list gets filled in a week and forgotten in a month; the workable size is one where somebody could actually lose each skill.

To keep filling it in from becoming bureaucracy, I hold three rules:

- **Level means willingness to hand over work.** Not "how good are you" but "can I give you that ticket without checking it".
- **Fill it in together.** The engineer and the lead score independently; only the divergence gets discussed.
- **Don't mix it with performance review.** The matrix is about capabilities, not about how someone did this quarter.

<!-- вилка: фрагмент своей матрицы — 4–6 навыков и 3–4 человека. -->

The most valuable part is the conversation while filling it in: nearly every time there's a skill where I was sure of two holders, and one of them had never handled such a ticket.

## The "level 3+ in two people" standard

Every critical skill should have at least two people at level 3 or higher. Not two people in general, but two who solve the non-standard without my involvement. Two is the minimum to survive one absence; level 3 is the line of independence: levels 1 and 2 need someone to review them during an incident. A second holder also checks the first — a sole expert has nobody to correct them.

The unpleasant consequence: the standard demands time from the strongest people. A second holder appears not after an explanation but after solving several hard tickets under the first one's review. That's supervised work, and it has to be planned into the load.

## Development plans on one or two skills

An individual development plan (IDP) falls out of the matrix by itself if you keep three limits. One or two skills: a seven-item plan won't survive eight hours of tickets a day. Verification by work: not "learn the product" but "close three hard tickets alone and present one at the general review". Roles: the engineer, a mentor among the skill's holders, and the lead, who is responsible for time and the right kind of tickets.

```mermaid
flowchart TD
    M["The matrix is filled in"]:::neutral --> G{"Is there a critical skill with one holder?"}:::neutral
    G -->|"yes"| I["A plan on one or two skills"]:::good
    I --> W["Practice on real tickets with review"]:::neutral
    W --> C{"A second holder confirmed?"}:::neutral
    C -->|"yes"| M
    C -->|"no"| R["Rethink how the skill is developed"]:::neutral
    R --> I
    G -->|"no"| N["Look at what to grow next"]:::neutral
```

<!-- вилка: пример ИПР из своей практики — навык, шаг, способ проверки. -->

## Reviewing the matrix

Once a quarter I compare the matrix with reality: where a second holder appeared, where a new hole opened, where the standard is met only on paper. If there's nobody to grow into a second holder of a rare skill, the task moves to hiring; sometimes a good procedure closes the hole instead of a person.

The matrix isn't a document about people but about the service's ability to work without a specific person. Level 1 doesn't mean "weak", and a sole level-4 holder creates risk regardless of how good they are.

<!-- lang:he -->

## מבוא

זה קרה בפעם הראשונה ברגע הכי לא מתאים: האדם היחיד שהכיר את אחד המוצרים יצא לחופשה. אחרי עשרים דקות התברר שאף אחד לא יכול לשחזר את הבעיה או להסביר ללקוח מה קורה. התור נעצר לא בגלל עומס, אלא בגלל היעדרות של אדם אחד.

מאז אני רואה בידע תכונה של אנשים מסוימים: אם לכישור יש מחזיק אחד, זו לא מיומנות של הצוות אלא תלות. מטריצת כישורים — טבלה של כישורים × אנשים × רמות — חושפת את התלות הזאת לפני שהיא מתפוצצת.

## נקודת כשל יחידה

נקודת כשל יחידה היא כישור קריטי לשירות שקיים בעותק אחד. היא נשברת תמיד באותה צורה, ורק הסיבה משתנה: חופשה, מחלה, עזיבה, מעבר לצוות אחר. השירות נשאר עם תור בלי בעלים. האדם נתקע בתפקיד שאי אפשר לצאת ממנו: אין חופשה רגילה, ואין קידום בלי ההסתייגות "אין מי שיחליף אותו".

<!-- вилка: свои точки риска — навыки, которые держатся на одном человеке. -->

כישור נדיר שנדרש פעם בשנה ומכוסה על ידי ספק או צוות הפיתוח אינו סיכון: להחזיק מומחה שני עולה יותר מלחכות מדי פעם.

## המטריצה: כישורים × אנשים × רמות

בשורות — כישורים, בעמודות — אנשים, בתאים — רמה. בלי רמות המטריצה הופכת לרשימת סימונים, ולכן צריך סולם, אבל פשוט.

| רמה | מה פירושה | מה אפשר להעביר |
| --- | --- | --- |
| 1 | מכיר את התאוריה, נדרשת תמיכה | פניות פשוטות לפי הוראה, בבדיקה |
| 2 | פותר שגרתי לבד | זרימה שגרתית ותורנויות |
| 3 | פותר לא־שגרתי ומסביר לאחר | פניות מורכבות וחונכות |
| 4 | בעל התחום וקובע הכללים | פיתוח הכישור בצוות והחלטות בו |

את הכישורים לוקחים מהעבודה, לא מתיאור התפקיד: מוצרים, סוגי בעיות, כלים, תקשורת בכתב. רשימה של שלושים סעיפים ממלאים בשבוע ושוכחים בתוך חודש; הגודל הנכון הוא כזה שבו כל כישור באמת יכול ללכת לאיבוד.

כדי שהמילוי לא יהפוך לבירוקרטיה, אני שומר על שלושה כללים:

- **רמה נקבעת לפי הנכונות להעביר עבודה.** לא "כמה אתה טוב", אלא "האם אני יכול לתת לך פנייה כזאת בלי לבדוק".
- **ממלאים ביחד.** הנציג ומנהל הצוות נותנים ציון כל אחד בנפרד, ודנים רק בפערים.
- **לא מערבבים עם הערכת ביצועים.** המטריצה עוסקת ביכולות, לא בשאלה איך האדם עבד ברבעון.

<!-- вилка: фрагмент своей матрицы — 4–6 навыков и 3–4 человека. -->

החלק הכי שווה הוא השיחה בזמן המילוי: כמעט תמיד מתגלה כישור שבו הייתי בטוח שיש שני מחזיקים, ואחד מהם מעולם לא טיפל בפנייה כזאת.

## התקן: רמה 3 ומעלה אצל שני אנשים

לכל כישור קריטי צריכים להיות לפחות שני אנשים ברמה 3 ומעלה. לא סתם שני אנשים, אלא שניים שפותרים את הלא־שגרתי בלי שאתערב. שניים הם המינימום כדי לשרוד היעדרות של אחד; רמה 3 היא גבול העצמאות: ברמות 1 ו־2 צריך מישהו שיבדוק בזמן תקלה. המחזיק השני גם בודק את הראשון — למומחה יחיד אין מי שיתקן אותו.

המחיר הלא נעים: התקן דורש זמן מהחזקים ביותר. מחזיק שני לא נולד מהסבר, אלא מכמה פניות קשות שהוא פותר בעצמו תחת בדיקה של הראשון. זו עבודה עם רשת ביטחון, וצריך לתכנן אותה בתוך העומס.

## תוכנית פיתוח על כישור אחד או שניים

תוכנית פיתוח אישית נגזרת מהמטריצה כמעט מעצמה, אם שומרים על שלוש מגבלות. כישור אחד או שניים: תוכנית של שבעה סעיפים לא תשרוד שמונה שעות של פניות ביום. בדיקה דרך העבודה: לא "ללמוד את המוצר", אלא "לסגור לבד שלוש פניות קשות ולהציג אחת מהן בתחקיר הצוות". תפקידים: הנציג, חונך מבין מחזיקי הכישור, ומנהל הצוות שאחראי על זמן ועל פניות מהסוג הנכון.

```mermaid
flowchart TD
    M["המטריצה מולאה"]:::neutral --> G{"יש כישור קריטי עם נושא יחיד?"}:::neutral
    G -->|"כן"| I["תוכנית על כישור אחד או שניים"]:::good
    I --> W["תרגול על פניות אמיתיות עם בדיקה"]:::neutral
    W --> C{"נושא שני אושר?"}:::neutral
    C -->|"כן"| M
    C -->|"לא"| R["בודקים מחדש את דרך הפיתוח"]:::neutral
    R --> I
    G -->|"לא"| N["בודקים מה לפתח הלאה"]:::neutral
```

<!-- вилка: пример ИПР из своей практики — навык, шаг, способ проверки. -->

## סקירת המטריצה

פעם ברבעון אני משווה את המטריצה למציאות: איפה הופיע מחזיק שני, איפה נפתח חור חדש, ואיפה התקן מתקיים רק על הנייר. אם אין את מי לפתח למחזיק שני של כישור נדיר, המשימה עוברת לגיוס; לפעמים הוראת עבודה טובה סוגרת את החור במקום אדם.

המטריצה אינה מסמך על אנשים, אלא על היכולת של השירות לעבוד בלי אדם מסוים. רמה 1 לא אומרת "חלש", ומחזיק יחיד ברמה 4 יוצר סיכון בלי קשר לכמה שהוא טוב.
