---
slug: sdd-11-emission-moves-to-functions
view: dev
date: 2026-08-04
tags: ["spec-driven-dev", "ai-agents"]
series: sdd-live
part: 11
translations:
  ru:
    title: "Поворот: «исключений не будет» — эмиссия переезжает в функции"
    excerpt: "Решение владельца продукта меняет архитектуру уже готовой фичи — и SDD позволяет это дёшево. Сигнатура хелпера, пять вызовов и переписанные тесты."
  en:
    title: "The turn: «no exceptions» — emission moves into the functions"
    excerpt: "A product owner decision changes the architecture of a finished feature — and SDD makes that cheap. Helper signature, five calls, rewritten tests."
  he:
    title: "המפנה: «בלי חריגים» — הפליטה עוברת לפונקציות"
    excerpt: "החלטה של בעל המוצר משנה את הארכיטקטורה של פיצ'ר גמור — ו-SDD עושה את זה בזול. חתימת ה-helper, חמש קריאות, טסטים שנכתבו מחדש."
---

<!-- lang:ru -->

## Никаких исключений

После [поста 10](/ru/dev/blog/sdd-10-empty-event-investigation/) остался вопрос: делать ли исключения для терминальных и пустых случаев? «Терминальные ветки не логируем, зачем шуметь» звучало соблазнительно, но это ровно тот тип исключения, из которого потом растёт необъяснимое поведение.

Решение: **никаких исключений**. Функция выбрала следующее задание — событие пишется всегда. «Пусто» и «не вызвали» — разные ситуации, и лог должен их различать.

## Эмиссия переезжает в функции

План ([пост 7](/ru/dev/blog/sdd-07-plan-research-contract/)) выбрал диспетчер: он знает про каскад. Но про следующий шаг диспетчер знает только то, что ему сообщили, а полный payload формирует функция. Пришлось бы тащить payload через границу слоёв.

Поэтому в `uveon/functions/base.py` появился хелпер, а его вызов — в каждой из пяти функций перед сообщением о завершении:

```python
def log_next_payloads(ctx, function: str, next_jobs: list) -> None:
    """Эмитит function_next_payload для каждого следующего задания."""

next_jobs = [build_fetch_issue_job(ctx, issue) for issue in issues]
log_next_payloads(ctx, "search_jql", next_jobs)
await function_done(ctx, ...)
```

Эмиссия из `Dispatcher.dispatch` удалена полностью, не закомментирована: две точки дали бы двойные записи.

## Контракт не изменился

Версия осталась **v4.12**. Принцип I требует фиксировать изменения внешнего поведения, а оно прежнее: то же имя, те же поля, те же условия. Поменялось место эмиссии — внутренняя деталь. Рефлекс «поменяли архитектуру — поднимем версию» плодит MAJOR-версии без изменений для потребителей, и потребители перестают их читать.

## Почему это дёшево

Здесь окупается весь {{SDD | spec-driven development — разработка от спецификации: сначала требование, потом код}}-цикл. Разворот архитектуры — это пересборка плана, а не кода «как получилось»: правятся `data-model.md`, тесты про «диспетчер пишет событие» и `tasks.md` с явным пунктом «удалить эмиссию из диспетчера».

В обычном режиме я бы поправил код в трёх местах, обнаружил, что тест был про другое, и подогнал его «под факт» — через месяц он охранял бы уже не то требование. Здесь шестнадцать тестов переписаны под новую архитектуру, ни один не удалён: тесты меняются потому, что изменилось решение, а не потому, что мешают сдать фичу.

## Что это стоило

Один круг против плана и один лишний прогон тестов. Иначе я бы сразу заложил эмиссию в функции, но на этапе плана «одно место — один вызов» выглядит дешевле, а цена видна, только когда думаешь про payload. План — не пророчество, а инструмент пересмотра. Осталось проверить, что код и документы не разъехались.

---

[← Пост 10: пустое событие в проде](/ru/dev/blog/sdd-10-empty-event-investigation/) · [Пост 12: `/speckit.converge` →](/ru/dev/blog/sdd-12-converge-and-series-postmortem/)

<!-- lang:en -->

## No exceptions

After [post 10](/en/dev/blog/sdd-10-empty-event-investigation/) a question remained: should there be exceptions for terminal and empty cases? "We do not log terminal branches, why the noise" sounded tempting, but it is exactly the kind of exception that later grows into inexplicable behaviour.

The decision: **no exceptions**. If a function picked the next job, the event is always written. "Empty" and "not called" are different situations, and the log must tell them apart.

## Emission moves into the functions

The plan ([post 7](/en/dev/blog/sdd-07-plan-research-contract/)) chose the dispatcher: it knows about the cascade. But the dispatcher knows about the next step only what it was told, while the full payload is built by the function. The payload would have to be dragged across a layer boundary.

So a helper appeared in `uveon/functions/base.py`, and its call went into each of the five functions before reporting completion:

```python
def log_next_payloads(ctx, function: str, next_jobs: list) -> None:
    """Emits function_next_payload for every next job."""

next_jobs = [build_fetch_issue_job(ctx, issue) for issue in issues]
log_next_payloads(ctx, "search_jql", next_jobs)
await function_done(ctx, ...)
```

Emission from `Dispatcher.dispatch` is removed entirely, not commented out: two points would produce double records.

## The contract did not change

The version stayed **v4.12**. Principle I requires recording changes to external behaviour, and that is unchanged: same name, same fields, same conditions. Only the emission point moved — an internal detail. The reflex "we changed the architecture, bump the version" breeds MAJOR versions with nothing new for consumers, and consumers stop reading them.

## Why this is cheap

This is where the whole {{SDD | spec-driven development — requirements first, code second}} cycle pays off. Reversing the architecture is a plan rebuild, not code "as it turned out": `data-model.md` changes, the "dispatcher writes the event" tests change, and `tasks.md` gets an explicit item "remove emission from the dispatcher".

In the usual mode I would have edited code in three places, found the test was about something else, and adjusted it "to match the fact" — a month later it would guard a different requirement. Here sixteen tests are rewritten for the new architecture and none deleted: tests change because the decision changed, not because they block shipping.

## What it cost

One round against the plan and one extra test run. Knowing this, I would have put emission in the functions from the start, but at the plan stage "one place, one call" looks cheaper, and the price shows only when you think about the payload. A plan is not a prophecy but a revision tool. What is left is to check the code and the documents have not drifted apart.

---

[← Post 10: an empty event in production](/en/dev/blog/sdd-10-empty-event-investigation/) · [Post 12: `/speckit.converge` →](/en/dev/blog/sdd-12-converge-and-series-postmortem/)

<!-- lang:he -->

## בלי חריגים

אחרי [פוסט 10](/he/dev/blog/sdd-10-empty-event-investigation/) נשארה שאלה: האם לעשות חריגים למקרים טרמינליים וריקים? "ענפים טרמינליים לא מתעדים, למה לרעוש" נשמע מפתה, אבל זה בדיוק סוג החריג שממנו צומחת אחר כך התנהגות שאי אפשר להסביר.

ההחלטה: **בלי חריגים**. פונקציה בחרה את המשימה הבאה — האירוע נכתב תמיד. "ריק" ו"לא נקרא" הם מצבים שונים, והלוג חייב להבדיל ביניהם.

## הפליטה עוברת לפונקציות

התוכנית ([פוסט 7](/he/dev/blog/sdd-07-plan-research-contract/)) בחרה ב-dispatcher: הוא מכיר את המפל. אבל על הצעד הבא ה-dispatcher יודע רק מה שסיפרו לו, ואת ה-payload המלא בונה הפונקציה. היה צריך לגרור את ה-payload דרך גבול בין שכבות.

לכן ב-`uveon/functions/base.py` נוסף helper, והקריאה אליו נכנסה לכל אחת מחמש הפונקציות, לפני הדיווח על סיום:

```python
def log_next_payloads(ctx, function: str, next_jobs: list) -> None:
    """Emits function_next_payload for every next job."""

next_jobs = [build_fetch_issue_job(ctx, issue) for issue in issues]
log_next_payloads(ctx, "search_jql", next_jobs)
await function_done(ctx, ...)
```

הפליטה מ-`Dispatcher.dispatch` הוסרה לגמרי, לא הוכנסה להערה: שתי נקודות פליטה היו יוצרות רשומות כפולות.

## החוזה לא השתנה

הגרסה נשארה **v4.12**. עיקרון I דורש לתעד שינויים בהתנהגות החיצונית, והיא לא השתנתה: אותו שם, אותם שדות, אותם תנאים. זז רק מקום הפליטה — פרט פנימי. הרפלקס "שינינו ארכיטקטורה, נעלה גרסה" מייצר גרסאות MAJOR בלי שום חידוש לצרכנים, והצרכנים מפסיקים לקרוא אותן.

## למה זה זול

כאן משתלם כל מחזור ה-{{SDD | פיתוח מונחה מפרט — קודם דרישה, אחר כך קוד}}. היפוך הארכיטקטורה הוא בנייה מחדש של התוכנית, לא של קוד "איך שיצא": משתנים `data-model.md`, הטסטים על "ה-dispatcher כותב אירוע", ו-`tasks.md` עם סעיף מפורש "להסיר את הפליטה מה-dispatcher".

בדרך הרגילה הייתי מתקן קוד בשלושה מקומות, מגלה שהטסט בדק משהו אחר ומתאים אותו "למציאות" — ואחרי חודש הוא היה שומר על דרישה אחרת. כאן שישה-עשר טסטים נכתבו מחדש לארכיטקטורה החדשה, ואף אחד לא נמחק: טסטים משתנים כי ההחלטה השתנתה, לא כי הם מפריעים לשחרר.

## כמה זה עלה

סיבוב אחד מול התוכנית והרצת טסטים אחת נוספת. היום הייתי שם את הפליטה בפונקציות מההתחלה, אבל בשלב התוכנית "מקום אחד — קריאה אחת" נראה זול יותר, והמחיר מתגלה רק כשחושבים על ה-payload. תוכנית היא לא נבואה אלא כלי לתיקון. נשאר לבדוק שהקוד והמסמכים לא התרחקו זה מזה.

---

[← פוסט 10: אירוע ריק בפרודקשן](/he/dev/blog/sdd-10-empty-event-investigation/) · [פוסט 12: `/speckit.converge` →](/he/dev/blog/sdd-12-converge-and-series-postmortem/)
