---
slug: sdd-01-constitution-and-specs
view: dev
date: 2026-04-10
updated: 2026-12-26
tags: ["spec-driven-dev", "ai-agents"]
series: sdd-live
part: 1
translations:
  ru:
    title: "Зачем персональному проекту конституция и спеки"
    excerpt: "Агент пишет код быстро и уверенно, а проект расползается. Как я поставил speckit в живой репозиторий и записал пять принципов, которые агент не нарушает."
  en:
    title: "Why a personal project needs a constitution and specs"
    excerpt: "An agent writes code quickly and confidently while the project falls apart. How I added speckit to a live repository and wrote five principles the agent keeps to."
  he:
    title: "למה פרויקט אישי צריך חוקה ומפרטים"
    excerpt: "סוכן כותב קוד מהר ובביטחון, והפרויקט מתפורר. איך הוספתי את speckit למאגר חי וכתבתי חמישה עקרונות שהסוכן שומר עליהם."
---

<!-- lang:ru -->

У меня есть pet-проект `uveonbot`: ассистент для Jira, который шлёт уведомления в Telegram и звонит по SIP. Внутри Podman-под, воркер с очередью и набор функций-агентов. Проекту несколько лет, открываю я его раз в несколько недель.

Когда в нём появились LLM-агенты, он начал разваливаться быстрее, чем я успевал чинить:

- просил добавить поле в событие, а получал ещё и переименованное поле в соседнем;
- агент «улучшал» формат лога, и мой парсер переставал что-либо находить;
- каждая функция заново решала, как сериализовать payload.

Переписывать с нуля я не стал. Проект работает, а при прежних правилах новый развалился бы так же.

## Что добавляет speckit

`specify init` создаёт каталог `.specify/` с конституцией, шаблонами и скриптами. Код он не трогает, поэтому подходит и для старого репозитория. Каждая фича получает свой каталог: `specs/002-next-payload-trace/`.

Теперь у каждого вопроса есть один документ:

| Где | На что отвечает |
| --- | --- |
| Конституция | По каким правилам работаем |
| `specs/<номер>/spec.md` | Что и зачем делаем в этой фиче |
| `docs/CONTRACTS.md` | Как выглядят события и сообщения |
| Код и тесты | Как это работает |

Файл с контрактами был и раньше. Конституция сделала его главным: если код расходится с контрактом, дефект в коде.

## Пять принципов

1. **Contracts First.** Внешнее поведение сначала меняется в контракте, потом в коде. Новое поле поднимает минорную версию, несовместимое изменение мажорную.
2. **Configuration Is Data, Never Code.** Код один, инстансов много.
3. **Offline-Testable By Default.** Тестам не нужны сеть и живые сервисы.
4. **One Pod, Instance-Scoped Names.** Второй инстанс не перетрёт данные первого.
5. **Durable Jobs, Observable Failures.** Задание не теряется молча, у любого падения есть след.

Первый и пятый нарушать нельзя вообще. Если задача этого требует, пересматриваем задачу.

Агент читает конституцию в начале сессии. Раньше просьба «добавь поле» могла закончиться переписанным событием, теперь он чаще сам предлагает сначала обновить `CONTRACTS.md`.

Пять принципов читаются за две минуты. Когда хочется добавить шестой, я сначала проверяю, не уточняет ли он один из пяти.

## Три вопроса к любой фиче

1. Что изменится снаружи: какое событие, поле, поведение?
2. Как проверить это без живой Jira и телефонии?
3. Какой след останется в логах, если не сработает?

В следующей части я задаю их задаче [«добавить строчку в лог»](/ru/blog/dev/sdd-04-spec-for-one-log-line/).

<!-- lang:en -->

I have a pet project called `uveonbot`: a Jira assistant that sends notifications to Telegram and makes calls over SIP. Inside are a Podman pod, a worker with a queue, and a set of agent functions. The project is several years old, and I open it once every few weeks.

When LLM agents arrived, it started falling apart faster than I could fix it:

- I asked for a new field in an event and also got a renamed field in the one next to it;
- the agent "improved" the log format, and my parser stopped finding anything;
- every function decided anew how to serialize the payload.

I didn't rewrite it from scratch. The project works, and under the same rules a new one would have fallen apart too.

## What speckit adds

`specify init` creates a `.specify/` directory with a constitution, templates, and scripts. It doesn't touch the code, so it also suits an old repository. Each feature gets its own directory: `specs/002-next-payload-trace/`.

Now every question has one document:

| Where | What it answers |
| --- | --- |
| Constitution | What rules we work by |
| `specs/<number>/spec.md` | What we are doing in this feature and why |
| `docs/CONTRACTS.md` | What events and messages look like |
| Code and tests | How it works |

The contracts file existed before. The constitution put it in charge: if the code differs from the contract, the defect is in the code.

## Five principles

1. **Contracts First.** External behavior changes in the contract first, then in the code. A new field raises the minor version, an incompatible change the major one.
2. **Configuration Is Data, Never Code.** One codebase, many instances.
3. **Offline-Testable By Default.** Tests need neither a network nor live services.
4. **One Pod, Instance-Scoped Names.** A second instance won't overwrite the first one's data.
5. **Durable Jobs, Observable Failures.** A job is never lost silently, and every failure leaves a trace.

The first and fifth can't be broken at all. If a task requires it, we reconsider the task.

The agent reads the constitution at the start of a session. Asking to "add a field" used to end with a rewritten event; now the agent more often suggests updating `CONTRACTS.md` first.

Five principles take two minutes to read. When I want to add a sixth, I first check whether it just clarifies one of the five.

## Three questions for any feature

1. What changes on the outside: which event, field, behavior?
2. How can it be checked without a live Jira or telephony?
3. What trace will be left in the logs if it doesn't work?

In the next part, I put them to the task ["add a line to the log"](/en/blog/dev/sdd-04-spec-for-one-log-line/).

<!-- lang:he -->

יש לי פרויקט אישי בשם `uveonbot`: עוזר ל-Jira ששולח התראות לטלגרם ומתקשר ב-SIP. בפנים יש פוד של Podman, וורקר עם תור וסט של פונקציות-סוכנים. הפרויקט קיים כמה שנים, ואני פותח אותו פעם בכמה שבועות.

כשהופיעו בו סוכני LLM, הוא התחיל להתפורר מהר יותר ממה שהספקתי לתקן:

- ביקשתי להוסיף שדה לאירוע, וקיבלתי גם שדה ששמו שונה באירוע השכן;
- הסוכן «שיפר» את פורמט הלוג, והפרסר שלי הפסיק למצוא משהו;
- כל פונקציה החליטה מחדש איך לעשות סריאליזציה ל-payload.

לא כתבתי הכול מאפס. הפרויקט עובד, ועם אותם כללים גם חדש היה מתפורר.

## מה speckit מוסיף

`specify init` יוצר תיקיית `.specify/` עם חוקה, תבניות וסקריפטים. הוא לא נוגע בקוד, ולכן מתאים גם למאגר ישן. כל פיצ'ר מקבל תיקייה משלו: `specs/002-next-payload-trace/`.

עכשיו לכל שאלה יש מסמך אחד:

| איפה | על מה הוא עונה |
| --- | --- |
| חוקה | לפי אילו כללים עובדים |
| `specs/<מספר>/spec.md` | מה עושים בפיצ'ר הזה ולמה |
| `docs/CONTRACTS.md` | איך נראים אירועים והודעות |
| קוד ובדיקות | איך זה עובד |

קובץ החוזים היה קיים גם קודם. החוקה הפכה אותו לקובע: אם הקוד שונה מהחוזה, הפגם בקוד.

## חמישה עקרונות

1. **Contracts First.** התנהגות חיצונית משתנה קודם בחוזה ואחר כך בקוד. שדה חדש מעלה גרסת minor, שינוי לא תואם מעלה major.
2. **Configuration Is Data, Never Code.** קוד אחד, הרבה מופעים.
3. **Offline-Testable By Default.** הבדיקות לא צריכות רשת או שירותים חיים.
4. **One Pod, Instance-Scoped Names.** מופע שני לא ידרוס את הנתונים של הראשון.
5. **Durable Jobs, Observable Failures.** משימה לא נעלמת בשקט, וכל נפילה משאירה עקבות.

את הראשון והחמישי אסור להפר בכלל. אם משימה דורשת זאת, בוחנים מחדש את המשימה.

הסוכן קורא את החוקה בתחילת כל סשן. פעם הבקשה «תוסיף שדה» יכלה להסתיים באירוע שנכתב מחדש, ועכשיו הוא מציע לעתים קרובות יותר לעדכן קודם את `CONTRACTS.md`.

חמישה עקרונות קוראים בשתי דקות. כשמתחשק לי להוסיף שישי, אני בודק קודם אם הוא רק מבהיר אחד מהחמישה.

## שלוש שאלות לכל פיצ'ר

1. מה ישתנה מבחוץ: איזה אירוע, שדה, התנהגות?
2. איך בודקים את זה בלי Jira חי ובלי טלפוניה?
3. אילו עקבות יישארו בלוגים אם זה לא יעבוד?

בחלק הבא אני שואל אותן על המשימה [«להוסיף שורה ללוג»](/he/blog/dev/sdd-04-spec-for-one-log-line/).
