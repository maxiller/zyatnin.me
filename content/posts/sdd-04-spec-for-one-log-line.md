---
slug: sdd-04-spec-for-one-log-line
view: dev
date: 2026-05-14
tags: ["spec-driven-dev", "ai-agents"]
series: sdd-live
part: 4
translations:
  ru:
    title: "/speckit.specify: спека на «всего лишь добавить строчку в лог»"
    excerpt: "Задача звучала как одна строчка. Спека выросла до 18 требований и трёх user story — и это не бюрократия, а карта граблей."
  en:
    title: "/speckit.specify: a spec for «just one line in the log»"
    excerpt: "The task sounded like a single line. The spec grew to 18 requirements and three user stories — and that is a map of the pitfalls, not bureaucracy."
  he:
    title: "/speckit.specify: מפרט ל«עוד שורה אחת בלוג»"
    excerpt: "המשימה נשמעה כמו שורה אחת. המפרט גדל ל-18 דרישות ולשלוש user stories — וזו מפת מלכודות, לא ביורוקרטיה."
---

<!-- lang:ru -->

## Задача на одну строчку

Формулировка звучала так: «в TRACE-режиме лог должен включать содержимое payload функций next».

Функции `next_*` смотрят на текущее задание и решают, что запускать дальше. Хочется видеть в логе, какой payload они выбрали. Казалось бы: вставить `logger.trace(...)` в диспетчер — полчаса работы.

`/speckit.specify` выдал на это `specs/002-next-payload-trace/spec.md`: **3 user story** с приоритетами P1–P3, **18 функциональных требований**, edge cases и критерии успеха. Выглядит как раздувание, но почти каждое требование закрывает случай, который «однострочная» реализация сломала бы молча.

## Требования, которые всплыли

> **FR-005.** Событие пишется для каждого следующего задания, даже если дедупликация подавляет повторную постановку в очередь.

Лог — про решения функции, а не про то, что выжило после фильтра. Если писать событие только для реально поставленных задач, из лога пропадут задания, которые функция всё-таки выбрала.

> **FR-008.** При уровне логирования INFO или DEBUG событие не пишется и не замедляет горячий путь.

TRACE сериализует payload целиком. Где-то он включён постоянно, где-то — на десять минут для расследования. Вторым нельзя платить за первое.

> **FR-011.** Payload пишется целиком, без усечения и маскировки.

Усечённый payload в расследовании бесполезен: по нему не отличить «JQL короткий» от «мы его сами обрезали». Этот пункт потом поднимет вопрос безопасности.

> **FR-014.** Событие пишется во всех ветвях выполнения функции: успех, пустой результат, ошибка.

На этапе спеки оно выглядело естественным, а позже станет самым спорным и приведёт к смене архитектуры ([пост 11](/ru/blog/dev/sdd-11-emission-moves-to-functions/)).

## Почему требований восемнадцать, а не три

Соблазн был написать три: пишем событие, пишем в TRACE, пишем payload. Но каждое требование должно быть проверяемым:

- «Лог должен быть информативным» — не проверяется никаким тестом.
- «Каждая запись события содержит `next_function`, `next_job_id` и `payload`» — проверяется одним assert'ом.

Первое остаётся в голове автора и исчезает при первой переделке. Второе превращается в тест, а тест — в защиту от регрессии. Такая спека нужна сразу трём читателям: агенту в спорном случае, мне через полгода и ревью, где по чек-листу видно, закрыто ли требование тестом.

## Сколько это заняло

Несколько часов чтения кода и вопросов себе «а что будет, если…». Сравните с ценой расследования из [поста 10](/ru/blog/dev/sdd-10-empty-event-investigation/): искать, почему события нет в проде, дороже, чем заранее решить, когда оно должно быть.

---

[← Пост 3: конституция](/ru/blog/dev/sdd-03-constitution-five-principles/) · [Пост 5: девять модульных спек →](/ru/blog/dev/sdd-05-nine-module-specs/)

<!-- lang:en -->

## A one-line task

The wording was: "in TRACE mode the log must include the payload of the next functions".

The `next_*` functions look at the current job and decide what to run next. I want to see in the log which payload they picked. Surely: drop `logger.trace(...)` into the dispatcher, half an hour of work.

`/speckit.specify` answered with `specs/002-next-payload-trace/spec.md`: **3 user stories** with priorities P1–P3, **18 functional requirements**, edge cases and success criteria. It looks inflated, but almost every requirement closes a case that a "one-line" implementation would break silently.

## Requirements that surfaced

> **FR-005.** The event is written for every next job, even when deduplication suppresses the repeated enqueue.

The log is about the function's decisions, not about what survived the filter. If the event were written only for jobs actually enqueued, the log would lose jobs the function did pick.

> **FR-008.** At INFO or DEBUG level the event is not written and does not slow down the hot path.

TRACE serializes the payload in full. Some installations keep it on permanently, others for ten minutes during an investigation. The latter must not pay for the former.

> **FR-011.** The payload is written in full, without truncation or masking.

A truncated payload is useless in an investigation: you cannot tell "the JQL was short" from "we cut it ourselves". This item later raises the security question.

> **FR-014.** The event is written in all branches of function execution: success, empty result, error.

At the spec stage it looked natural; later it becomes the most contested requirement and leads to an architecture change ([post 11](/en/blog/dev/sdd-11-emission-moves-to-functions/)).

## Why eighteen requirements, not three

The temptation was to write three: write the event, write in TRACE, write the payload. But every requirement has to be verifiable:

- "The log must be informative" — no test can check it.
- "Every event record contains `next_function`, `next_job_id` and `payload`" — one assert checks it.

The first stays in the author's head and disappears at the first rework. The second becomes a test, and a test becomes protection against regressions. Such a spec serves three readers at once: the agent in a disputed case, me in six months, and the review, where the checklist shows whether a requirement is covered by a test.

## How long it took

A few hours of reading code and asking myself "what if…". Compare that with the cost of the investigation in [post 10](/en/blog/dev/sdd-10-empty-event-investigation/): finding out why an event is missing in production costs more than deciding in advance when it should be there.

---

[← Post 3: the constitution](/en/blog/dev/sdd-03-constitution-five-principles/) · [Post 5: nine module specs →](/en/blog/dev/sdd-05-nine-module-specs/)

<!-- lang:he -->

## משימה של שורה אחת

הניסוח היה: "במצב TRACE הלוג צריך לכלול את תוכן ה-payload של פונקציות ה-next".

פונקציות `next_*` מסתכלות על המשימה הנוכחית ומחליטות מה להריץ הלאה. אני רוצה לראות בלוג איזה payload הן בחרו. לכאורה: לדחוף `logger.trace(...)` ל-dispatcher, חצי שעה עבודה.

`/speckit.specify` ענה בקובץ `specs/002-next-payload-trace/spec.md`: **3 user stories** עם עדיפויות P1–P3, **18 דרישות פונקציונליות**, edge cases וקריטריוני הצלחה. זה נראה מנופח, אבל כמעט כל דרישה סוגרת מקרה שמימוש "בשורה אחת" היה שובר בשקט.

## דרישות שצצו

> **FR-005.** האירוע נכתב עבור כל משימה הבאה, גם כשה-deduplication מדכא הצבה חוזרת לתור.

הלוג עוסק בהחלטות של הפונקציה, לא במה ששרד את הסינון. אם האירוע נכתב רק למשימות שבאמת נכנסו לתור, הלוג מאבד משימות שהפונקציה כן בחרה.

> **FR-008.** ברמת INFO או DEBUG האירוע לא נכתב ולא מאט את ה-hot path.

TRACE מסדר את ה-payload במלואו. בהתקנות מסוימות הוא דלוק קבוע, באחרות — לעשר דקות של חקירה. האחרונות לא צריכות לשלם על הראשונות.

> **FR-011.** ה-payload נכתב במלואו, בלי קיצור ובלי מיסוך.

payload מקוצץ חסר תועלת בחקירה: אי אפשר להבדיל בין "ה-JQL היה קצר" ל"קיצצנו אותו בעצמנו". הסעיף הזה יעלה אחר כך את שאלת האבטחה.

> **FR-014.** האירוע נכתב בכל ענפי ההרצה של הפונקציה: הצלחה, תוצאה ריקה, שגיאה.

בשלב המפרט היא נראתה טבעית; אחר כך היא תהיה הדרישה השנויה ביותר במחלוקת ותוביל לשינוי ארכיטקטורה ([פוסט 11](/he/blog/dev/sdd-11-emission-moves-to-functions/)).

## למה שמונה-עשרה דרישות ולא שלוש

הפיתוי היה לכתוב שלוש: לכתוב אירוע, לכתוב ב-TRACE, לכתוב payload. אבל כל דרישה צריכה להיות ניתנת לבדיקה:

- "הלוג צריך להיות אינפורמטיבי" — שום טסט לא בודק את זה.
- "כל רשומת אירוע מכילה `next_function`, `next_job_id` ו-`payload`" — assert אחד בודק את זה.

הראשון נשאר בראש של הכותב ונעלם בשינוי הראשון. השני הופך לטסט, וטסט — להגנה מפני רגרסיות. מפרט כזה משרת שלושה קוראים בבת אחת: את הסוכן במקרה שנוי במחלוקת, אותי בעוד חצי שנה, ואת ה-review, שבו הצ'ק-ליסט מראה אם דרישה מכוסה בטסט.

## כמה זה לקח

כמה שעות של קריאת קוד ושאלות לעצמי "ומה אם…". השוו לעלות החקירה ב[פוסט 10](/he/blog/dev/sdd-10-empty-event-investigation/): לברר למה אין אירוע בפרודקשן יקר יותר מלהחליט מראש מתי הוא אמור להופיע.

---

[← פוסט 3: החוקה](/he/blog/dev/sdd-03-constitution-five-principles/) · [פוסט 5: תשעה מפרטי מודול →](/he/blog/dev/sdd-05-nine-module-specs/)
