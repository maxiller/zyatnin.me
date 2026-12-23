---
slug: project-based-hiring
view: leader
date: 2026-03-14
tags: [hiring, team-leadership]
series: hiring
part: 1
translations:
  ru:
    title: "Найм под проект: правильное определение скиллсета и мотивации"
    excerpt: "Как нанимать под конкретный проект: матрица требований вместо списка технологий и вопросы, которые раскрывают мотивацию кандидата."
  en:
    title: "Hiring for a project: getting skillset and motivation right"
    excerpt: "How to hire for a specific project: a requirement matrix instead of a technology wishlist, and the questions that reveal a candidate's motivation."
  he:
    title: "גיוס לפרויקט: הגדרה נכונה של סקילסט ומוטיבציה"
    excerpt: "איך לגייס לפרויקט ספציפי: מטריצת דרישות במקום רשימת טכנולוגיות, והשאלות שחושפות את המוטיבציה של המועמד."
---

<!-- lang:ru -->

## Введение

Найм «под проект» отличается от найма «в штат». У проекта есть фаза, роль и горизонт: сначала построить, потом эксплуатировать. Классическая ошибка — собирать вакансию из списка инструментов, который кто-то вспомнил накануне. В итоге команда укомплектована, а проект не двигается: люди умеют всё, кроме того, что нужно сейчас.

## Скиллсет начинается с декомпозиции проекта

Прежде чем открывать вакансию, я раскладываю проект на три вопроса:

- что нужно сделать в ближайшие 3–6 месяцев;
- какие ограничения уже зафиксированы ({{SLA | Service Level Agreement — соглашение об уровне сервиса с клиентом}}, регуляторика, инфраструктура);
- что команда будет делать после: поддерживать или передавать.

Из ответов получается матрица требований, а не список технологий: must-have — без этого задача не решается; nice-to-have — ускоряет, но обучаемо; всё остальное — избыточное. Разница принципиальна: «знает Jira API» и «выстраивал на Jira автоматизацию обработки обращений» — разные уровни уверенности. Первый проверяется вопросом, второй — только разбором реального кейса.

Для поддержки есть своя развилка — линия поддержки. Инженер L1, который годами закрывает типовые обращения, и инженер, который разбирает инциденты до первопричины, — разные люди, даже если в резюме один и тот же стек.

## Мотивация: что спрашивать

Скиллсет обучаем, мотивация — почти нет. На горизонте проекта мотивация предсказывает удержание лучше, чем стек. Проверяю тремя вопросами:

- «Что ты хочешь делать через год?» — ответ показывает, совпадает ли траектория с проектом. Кандидат, который хочет уйти в архитектуру, выгорит на проекте в фазе эксплуатации.
- «Какой проект за последние годы был интересен и почему?» — содержательный ответ всегда про суть задач, а не про бренд компании.
- «Что тебя выматывает в работе?» — если выматывает ровно то, из чего состоит проект, это честный сигнал несовместимости.

Красные флаги: мотивация «уйти от нынешнего работодателя» (уйдёт и от вас), интерес только к компенсации без интереса к содержанию (для рынка нормально, но рискованно на проектном горизонте), «хочу попробовать себя в менеджменте» на инженерной позиции.

## Структура интервью

- 20 минут — проект: что строим, какие ограничения, чем всё закончится. Кандидат должен понимать, куда попадает.
- 40 минут — кейс из реального проекта (без деталей, позволяющих идентифицировать клиента): прошу пройти вслух от симптома до решения. Оцениваю порядок действий, а не «правильный ответ».
- 20 минут — мотивация: вопросы выше плюс встречные вопросы кандидата. Хороший кандидат спрашивает про процессы и критерии успеха, а не только про оффер.

Решение фиксирую в скоркарде: 3–5 критериев, оценка по каждому, вердикт в течение суток. Долгие раздумья обычно означают «нет, но жалко».

## Заключение

Найм под проект — это сначала декомпозиция задачи, затем матрица требований, затем честный разговор о мотивации. Скиллсет добирается обучением, мотивация — нет. Инвестиция в точное определение требований окупается отсутствием повторного найма.

<!-- lang:en -->

## Introduction

Hiring "for a project" is not the same as hiring "for the team". A project has a phase, a role and a horizon: first build, then run. The classic mistake is assembling a vacancy from a list of tools someone remembered the night before. The team ends up fully staffed while the project stands still: people can do everything except what is needed right now.

## The skillset starts with project decomposition

Before opening a vacancy, I break the project down into three questions:

- what has to be done in the next 3–6 months;
- which constraints are already fixed ({{SLA | Service Level Agreement — the service commitment made to a customer}}, regulations, infrastructure);
- what the team will do afterwards: maintain or hand over.

The answers produce a requirement matrix rather than a list of technologies: must-have — without it the problem cannot be solved; nice-to-have — speeds things up but is trainable; everything else is redundant. The distinction matters: "knows the Jira API" and "has built ticket automation on Jira" are different levels of confidence. The first is easy to check with a question, the second only by walking through a real case.

For support there is one more distinction: the support tier. An L1 engineer who has been closing routine tickets for years and an engineer who has been doing root-cause analysis are different people, even when the résumé lists the same stack.

## Motivation: what to ask

Skillset is trainable, motivation almost never is. Over a project horizon, motivation predicts retention better than the stack does. I check it with three questions:

- "What do you want to be doing in a year?" — the answer shows whether the trajectory matches the project. A candidate aiming to move into architecture will burn out in a run-phase role.
- "Which project of the last few years was interesting, and why?" — a substantive answer is always about the work itself, not the company brand.
- "What wears you out at work?" — if it is exactly what the project consists of, that is an honest signal of incompatibility.

Red flags: the motivation of "leaving my current employer" (they will leave you too), interest only in compensation without interest in the substance (normal for the market, but risky over a project horizon), "I want to try management" while applying for an engineering role.

## Interview structure

- 20 minutes — the project: what we are building, the constraints, how it ends. The candidate must understand where they are landing.
- 40 minutes — a case from a real project (with identifying details removed): I ask them to talk through it from symptom to fix. I watch the order of actions, not the "correct answer".
- 20 minutes — motivation: the questions above plus the candidate's own questions. A good candidate asks about processes and success criteria, not only about the offer.

I record the decision in a scorecard: 3–5 criteria, a rating for each, a verdict within a day. Long deliberation usually means "no, but it's a pity".

## Conclusion

Hiring for a project means decomposing the task first, then the requirement matrix, then an honest conversation about motivation. Skillset can be added through training; motivation cannot. The investment in precise requirements pays off as the absence of a second hiring round.

<!-- lang:he -->

## מבוא

גיוס "לפרויקט" שונה מגיוס "לצוות". לפרויקט יש שלב, תפקיד ואופק: קודם בונים, אחר כך מתפעלים. הטעות הקלאסית היא להרכיב משרה מרשימת טכנולוגיות שמישהו נזכר בהן בערב שלפני. בסוף הצוות מאויש והפרויקט עומד במקום: אנשים יודעים הכל מלבד מה שדרוש עכשיו.

## הסקילסט מתחיל בפירוק הפרויקט

לפני שפותחים משרה, אני מפרק את הפרויקט לשלוש שאלות:

- מה צריך לעשות בשלושת–ששת החודשים הקרובים;
- אילו אילוצים כבר קבועים ({{SLA | Service Level Agreement — הסכם רמת השירות עם הלקוח}}, רגולציה, תשתית);
- מה הצוות יעשה אחר כך: לתחזק או להעביר הלאה.

מהתשובות מתקבלת מטריצת דרישות ולא רשימת טכנולוגיות: must-have — בלעדיו המשימה לא נפתרת; nice-to-have — מאיץ אבל ניתן ללימוד; כל השאר — מיותר. ההבחנה מכריעה: "מכיר את Jira API" ו"בנה אוטומציה לטיפול בפניות על בסיס Jira" הן רמות ביטחון שונות. את הראשונה בודקים בשאלה, את השנייה — רק בניתוח קייס אמיתי.

לתמיכה יש הסתעפות נוספת — רמת התמיכה. מהנדס L1 שסגר שנים פניות שגרתיות ומהנדס שניתח תקלות עד שורש הבעיה — שני אנשים שונים, גם כשבקורות החיים רשום אותו סטאק.

## מוטיבציה: מה שואלים

סקילסט אפשר ללמד, מוטיבציה — כמעט אף פעם. על פני אופק פרויקט המוטיבציה מנבאת שימור טוב יותר מהסטאק. אני בודק בשלוש שאלות:

- "מה אתה רוצה לעשות בעוד שנה?" — התשובה מראה אם המסלול מתאים לפרויקט. מועמד שרוצה לעבור לארכיטקטורה יישחק בתפקיד בשלב ההפעלה.
- "איזה פרויקט בשנים האחרונות היה מעניין ולמה?" — תשובה משמעותית תמיד עוסקת בתוכן העבודה ולא במותג של החברה.
- "מה מתיש אותך בעבודה?" — אם זה בדיוק מה שהפרויקט בנוי ממנו, זה אות כנה לחוסר התאמה.

דגלים אדומים: מוטיבציה של "לברוח מהמעסיק הנוכחי" (יברח גם ממך), עניין רק בתגמול בלי עניין בתוכן (נורמלי בשוק, אבל מסוכן לאופק פרויקט), "רוצה לנסות ניהול" על משרת מהנדס.

## מבנה הראיון

- 20 דקות — הפרויקט: מה בונים, אילו אילוצים, איך זה מסתיים. המועמד צריך להבין לאן הוא נכנס.
- 40 דקות — קייס מפרויקט אמיתי (בלי פרטים מזהים): מבקש לעבור בקול מתסמין לפתרון. מסתכל על סדר הפעולות ולא על "התשובה הנכונה".
- 20 דקות — מוטיבציה: השאלות למעלה וגם השאלות של המועמד עצמו. מועמד טוב שואל על תהליכים ועל קריטריונים להצלחה, ולא רק על ההצעה.

את ההחלטה מסכם בסקורקארד: 3–5 קריטריונים, ציון לכל אחד, מסקנה תוך יום. התלבטות ארוכה בדרך כלל אומרת "לא, אבל חבל".

## סיכום

גיוס לפרויקט: קודם פירוק המשימה, אחר כך מטריצת דרישות, ואז שיחה כנה על מוטיבציה. סקילסט אפשר להשלים בהדרכה, מוטיבציה — לא. ההשקעה בהגדרת דרישות מדויקת משתלמת בדמות היעדר סבב גיוס נוסף.
