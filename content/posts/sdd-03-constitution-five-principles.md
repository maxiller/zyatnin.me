---
slug: sdd-03-constitution-five-principles
view: dev
date: 2026-05-04
tags: ["spec-driven-dev", "ai-agents"]
series: sdd-live
part: 3
translations:
  ru:
    title: "/speckit.constitution: пять принципов, которые читает и человек, и агент"
    excerpt: "Что такое конституция проекта, чем она отличается от README и почему агент перестаёт «улучшать» API без спроса."
  en:
    title: "/speckit.constitution: five principles read by humans and agents alike"
    excerpt: "What a project constitution is, how it differs from a README, and why the agent stopped \"improving\" the API without asking."
  he:
    title: "/speckit.constitution: חמישה עקרונות שגם אדם וגם סוכן קוראים"
    excerpt: "מהי חוקת פרויקט, במה היא שונה מ-README, ולמה הסוכן הפסיק \"לשפר\" את ה-API בלי לשאול."
---

<!-- lang:ru -->

## Зачем ещё один документ

У проекта уже были README, `ARCHITECTURE.md` и файл инструкций для агента. Но это документы **разного жанра**. README описывает проект для новичка, инструкции агенту — как оформлять коммиты. Конституция — нормативный документ: она задаёт правила, которые нельзя нарушить, даже если задача очень просит. А спека описывает одну фичу и не имеет права менять правила игры.

## Пять принципов

Конституция лежит в `.specify/memory/`. Заголовки — дословно:

1. **I. Contracts First** — NON-NEGOTIABLE.
2. **II. Configuration Is Data, Never Code** — конфиг инстанса это данные, а не ветка в коде: один код, много инстансов.
3. **III. Offline-Testable By Default** — тест не требует сети и живых сервисов: провайдеры подменяются фейками.
4. **IV. One Pod, Instance-Scoped Names** — имена ресурсов привязаны к инстансу, второй инстанс не перетрёт данные первого.
5. **V. Durable Jobs, Observable Failures** — NON-NEGOTIABLE: фоновое задание не теряется молча, любое падение оставляет наблюдаемый след.

Если задача требует нарушить I или V, правильный ответ — не исключение, а пересмотр задачи.

Фрагмент первого принципа:

```text
### I. Contracts First (NON-NEGOTIABLE)

Любое изменение внешнего поведения сначала фиксируется
в docs/CONTRACTS.md, и только потом реализуется в коде.

- Аддитивное изменение (новое поле, новое событие) — MINOR-версия.
- Несовместимое изменение — MAJOR-версия и миграция потребителей.
- Код, расходящийся с контрактом, считается дефектом, а не
  недоработкой документации.
```

Последняя строчка — самая важная. Раньше, если код расходился с `CONTRACTS.md`, я правил документ «по факту». Теперь расхождение — баг в коде или баг в контракте, третьего не дано.

## Принцип I в жизни

Фича серии — событие `function_next_payload`, которое в TRACE-режиме показывает, какие задания функция выбрала следующими. Порядок строгий: сначала событие описывается в `docs/CONTRACTS.md`, версия контракта поднимается с **v4.11** до **v4.12** (изменение аддитивное — MINOR), и только потом появляется первая строчка кода.

Подъём версии звучит как бюрократия, но бесплатно решает вопрос совместимости: потребитель видит в changelog, что ему ничего не сломали, а лишь добавили событие, которое можно игнорировать.

## Что изменилось в работе с агентом

Раньше просьба «добавь поле в событие» могла закончиться переписанным соседним событием, потому что агенту так показалось логичнее. Теперь работу останавливает одна фраза: «это против принципа I». А чаще агент, прочитав конституцию в начале сессии, сам спрашивает: «Сначала нужно обновить `docs/CONTRACTS.md` и поднять MINOR-версию — сделать?»

## Конституция работает, пока она короткая

Пять принципов читаются за две минуты и запоминаются. Двадцать не читает никто — ни человек, ни агент, — и нормативный документ превращается в декорацию. Если хочется добавить шестой, сначала поищите принцип, который он уточняет. Почти всегда это уточнение.

---

[← Пост 2: вживляем speckit](/ru/blog/dev/sdd-02-speckit-integration/) · [Пост 4: `/speckit.specify` →](/ru/blog/dev/sdd-04-spec-for-one-log-line/)

<!-- lang:en -->

## Why yet another document

The project already had a README, `ARCHITECTURE.md` and an agent instruction file. But these are documents of **different genres**. A README describes the project for a newcomer, agent instructions say how to format commits. A constitution is a normative document: it sets rules that must not be broken even when a task really asks for it. And a spec describes one feature and has no right to change the rules of the game.

## Five principles

The constitution lives in `.specify/memory/`. The headings verbatim:

1. **I. Contracts First** — NON-NEGOTIABLE.
2. **II. Configuration Is Data, Never Code** — instance config is data, not a branch in the code: one codebase, many instances.
3. **III. Offline-Testable By Default** — a test needs no network or live services: providers are replaced with fakes.
4. **IV. One Pod, Instance-Scoped Names** — resource names are bound to the instance, so a second instance cannot overwrite the first one's data.
5. **V. Durable Jobs, Observable Failures** — NON-NEGOTIABLE: a background job is never lost silently, any crash leaves an observable trace.

If a task requires breaking I or V, the right answer is to revisit the task, not to make an exception.

A fragment of the first principle:

```text
### I. Contracts First (NON-NEGOTIABLE)

Any change to external behaviour is first recorded in docs/CONTRACTS.md
and only then implemented in code.

- Additive change (new field, new event) — MINOR version.
- Incompatible change — MAJOR version and a consumer migration.
- Code diverging from the contract is a defect, not
  an underdocumented feature.
```

The last line matters most. Before, if code diverged from `CONTRACTS.md`, I edited the document "to match reality". Now a divergence is either a code bug or a contract bug — there is no third option.

## Principle I in practice

The series feature is a `function_next_payload` event that, in TRACE mode, shows which jobs a function picked next. The order is strict: first the event is described in `docs/CONTRACTS.md`, the contract version goes from **v4.11** to **v4.12** (the change is additive, so MINOR), and only then does the first line of code appear.

The version bump sounds bureaucratic, but it answers the compatibility question for free: a consumer sees in the changelog that nothing broke, just a new event was added that can be ignored.

## What changed in working with the agent

Previously a request to "add a field to an event" could end with a rewritten neighbouring event because it looked more logical to the agent. Now one phrase stops the work: "that is against principle I". More often the agent, having read the constitution at session start, asks on its own: "We need to update `docs/CONTRACTS.md` and bump the MINOR version first — shall I?"

## A constitution works while it is short

Five principles take two minutes to read and you remember them. Twenty are read by nobody — neither human nor agent — and the normative document turns into decoration. If you want a sixth, first look for the principle it refines. It is almost always a refinement.

---

[← Post 2: plugging speckit in](/en/blog/dev/sdd-02-speckit-integration/) · [Post 4: `/speckit.specify` →](/en/blog/dev/sdd-04-spec-for-one-log-line/)

<!-- lang:he -->

## למה עוד מסמך אחד

לפרויקט כבר היו README, `ARCHITECTURE.md` וקובץ הוראות לסוכן. אבל אלה מסמכים מ**ז'אנרים שונים**. README מתאר את הפרויקט למי שחדש בו, ההוראות לסוכן — איך לכתוב commit. החוקה היא מסמך נורמטיבי: היא קובעת כללים שאסור להפר, גם כשהמשימה ממש מבקשת. ומפרט מתאר פיצ'ר אחד ואין לו רשות לשנות את כללי המשחק.

## חמישה עקרונות

החוקה יושבת ב-`.specify/memory/`. הכותרות כלשונן:

1. **I. Contracts First** — NON-NEGOTIABLE.
2. **II. Configuration Is Data, Never Code** — קונפיג של instance הוא נתונים, לא ענף בקוד: קוד אחד, הרבה instances.
3. **III. Offline-Testable By Default** — טסט לא צריך רשת ושירותים חיים: ספקים מוחלפים ב-fakes.
4. **IV. One Pod, Instance-Scoped Names** — שמות המשאבים קשורים ל-instance, כך ש-instance שני לא ידרוס את הנתונים של הראשון.
5. **V. Durable Jobs, Observable Failures** — NON-NEGOTIABLE: משימת רקע לא הולכת לאיבוד בשקט, כל קריסה משאירה סימן גלוי.

אם משימה דורשת להפר את I או V, התשובה הנכונה היא לחזור למשימה, לא לעשות חריג.

קטע מהעיקרון הראשון:

```text
### I. Contracts First (NON-NEGOTIABLE)

Any change to external behaviour is first recorded in docs/CONTRACTS.md
and only then implemented in code.

- Additive change (new field, new event) — MINOR version.
- Incompatible change — MAJOR version and a consumer migration.
- Code diverging from the contract is a defect, not
  an underdocumented feature.
```

השורה האחרונה היא החשובה ביותר. קודם, אם הקוד סתר את `CONTRACTS.md`, תיקנתי את המסמך "לפי המציאות". עכשיו סתירה היא או באג בקוד או באג בחוזה — אין אפשרות שלישית.

## עיקרון I בפועל

הפיצ'ר של הסדרה הוא אירוע `function_next_payload`, שבמצב TRACE מראה אילו משימות הפונקציה בחרה בהמשך. הסדר קפדני: קודם מתארים את האירוע ב-`docs/CONTRACTS.md`, גרסת החוזה עולה מ-**v4.11** ל-**v4.12** (השינוי אדיטיבי, כלומר MINOR), ורק אז מופיעה שורת הקוד הראשונה.

העלאת הגרסה נשמעת ביורוקרטית, אבל היא פותרת בחינם את שאלת התאימות: הצרכן רואה ב-changelog שכלום לא נשבר, רק נוסף אירוע שאפשר להתעלם ממנו.

## מה השתנה בעבודה עם הסוכן

קודם בקשה "תוסיף שדה לאירוע" יכלה להיגמר באירוע שכן משוכתב, כי לסוכן זה נראה הגיוני יותר. היום משפט אחד עוצר את העבודה: "זה נגד עיקרון I". ולרוב הסוכן, שקרא את החוקה בתחילת הסשן, שואל בעצמו: "צריך קודם לעדכן את `docs/CONTRACTS.md` ולהעלות גרסת MINOR — לעשות?"

## חוקה עובדת כל עוד היא קצרה

חמישה עקרונות נקראים בשתי דקות ונזכרים. עשרים לא קורא אף אחד — לא אדם ולא סוכן — והמסמך הנורמטיבי הופך לקישוט. אם בא לכם להוסיף עיקרון שישי, חפשו קודם את העיקרון שהוא מדייק. כמעט תמיד זה דיוק.

---

[← פוסט 2: הכנסת speckit](/he/blog/dev/sdd-02-speckit-integration/) · [פוסט 4: `/speckit.specify` →](/he/blog/dev/sdd-04-spec-for-one-log-line/)
