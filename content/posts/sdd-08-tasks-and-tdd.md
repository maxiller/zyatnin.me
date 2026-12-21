---
slug: sdd-08-tasks-and-tdd
view: dev
date: 2026-07-01
tags: ["spec-driven-dev", "ai-agents"]
series: sdd-live
part: 8
translations:
  ru:
    title: "/speckit.tasks + /speckit.implement: TDD по фазам"
    excerpt: "Двадцать задач в четырёх фазах: сначала контракт и документация, потом тесты, только потом код. И цифры прогона после реализации."
  en:
    title: "/speckit.tasks + /speckit.implement: TDD by phases"
    excerpt: "Twenty tasks in four phases: contract and docs first, then tests, only then code. And the numbers from the run after implementation."
  he:
    title: "/speckit.tasks + /speckit.implement: TDD לפי שלבים"
    excerpt: "עשרים משימות בארבעה שלבים: קודם חוזה ותיעוד, אחר כך טסטים, ורק אז קוד. והמספרים מהרצה אחרי המימוש."
---

<!-- lang:ru -->

## Из плана — в задачи

`/speckit.tasks` берёт спеку и план и выдаёт `tasks.md`. Отличие от чек-листа «сделать фичу»: у каждой задачи есть идентификатор, фаза, зависимости и — если она параллелизуема — метка `[P]`.

## Четыре фазы

Контракт и документация → тесты → реализация → валидация. Фрагмент `tasks.md`:

```text
- [ ] T001 [blocking] Обновить docs/CONTRACTS.md до v4.12
- [ ] T002 [P] Обновить SRS-04 (воркер) и SRS-05 (функции)
- [ ] T003 [P] Обновить SRS-08 (наблюдаемость), TROUBLESHOOTING
- [ ] T004 [P] Докстринги публичных функций
- [ ] T005 [after T001] Тесты: подавление на INFO/DEBUG
- [ ] T006 [after T001] Тесты: единый формат для всех пяти функций
- [ ] T007 [after T001] Тесты: каскад из 6 заданий, один root_job_id
- [ ] T008 [after T001] Тесты: независимость от дедупликации
- [ ] T009 [after T001] Тесты: длинный payload без усечения
- [ ] T010 [after T005-T009] Хелпер эмиссии события
- [ ] T011 [after T010] Вызовы в пяти функциях
- [ ] T012 [after T010] Удалить эмиссию из диспетчера
- [ ] T013 [after T012] Полный прогон тестов
```

`T001` блокирует всё: пока контракт не поднят до v4.12, любая строчка кода нарушает принцип I. `[P]` — не декорация: `T002` и `T003` правят разные файлы и идут одновременно. А `T010` ждёт все тесты.

**Документация вперёд кода** выглядит как галочка, но к моменту, когда агент доходит до кода, он трижды прочитал формулировки требования — код получается точнее.

**Тесты до кода** пишутся на несуществующий хелпер: подавление на INFO/DEBUG, единый формат для пяти функций, каскад под одним `root_job_id`, длинный payload без усечения, отсутствие логгера, пустой `next_jobs` — всего семь групп. Последняя прямо проверяет FR-007, и именно она потом спасёт меня при расследовании в проде.

**Реализация** скучна, и это хорошо: хелпер, пять вызовов, удаление эмиссии из диспетчера — иначе в логе будут дубли.

## Результат

**747 passed, 22 skipped** по проекту, шестнадцать новых тестов в `test_function_next_payload.py`. Коммит `1433449`: 22 файла, `+1462/−13` — контракт, документация, спека, тесты и код одним набором, без промежуточного состояния «тесты есть, а контракта нет».

В обычном режиме я бы добавил вызов в диспетчер, проверил руками и через месяц обнаружил, что он не работает в трёх из пяти функций. В {{SDD | spec-driven development — разработка от спецификации: сначала требование, потом код}}-режиме первым был тест «единый формат для всех пяти» — после него код уже не мог оказаться в трёх из пяти.

Это не TDD ради TDD: часть задач вообще не про тесты. Дисциплина одна — у каждой задачи проверяемый результат и видимые зависимости. Зелёные тесты, впрочем, ничего не говорят о проде.

---

[← Пост 7: `/speckit.plan`](/ru/blog/dev/sdd-07-plan-research-contract/) · [Пост 9: `/speckit.analyze` →](/ru/blog/dev/sdd-09-analyze-findings/)

<!-- lang:en -->

## From plan to tasks

`/speckit.tasks` takes the spec and the plan and produces `tasks.md`. The difference from a "build the feature" checklist: every task has an identifier, a phase, dependencies and — if it can run in parallel — a `[P]` marker.

## Four phases

Contract and docs → tests → implementation → validation. A fragment of `tasks.md`:

```text
- [ ] T001 [blocking] Update docs/CONTRACTS.md to v4.12
- [ ] T002 [P] Update SRS-04 (worker) and SRS-05 (functions)
- [ ] T003 [P] Update SRS-08 (observability), TROUBLESHOOTING
- [ ] T004 [P] Docstrings of public functions
- [ ] T005 [after T001] Tests: suppression on INFO/DEBUG
- [ ] T006 [after T001] Tests: single format for all five functions
- [ ] T007 [after T001] Tests: cascade of 6 jobs, one root_job_id
- [ ] T008 [after T001] Tests: independence from deduplication
- [ ] T009 [after T001] Tests: long payload without truncation
- [ ] T010 [after T005-T009] Emission helper
- [ ] T011 [after T010] Calls in five functions
- [ ] T012 [after T010] Remove emission from the dispatcher
- [ ] T013 [after T012] Full test run
```

`T001` blocks everything: until the contract is at v4.12, any line of code breaks principle I. `[P]` is not decoration: `T002` and `T003` edit different files and run together. And `T010` waits for all the tests.

**Documentation ahead of code** looks like ticking a box, but by the time the agent reaches the code it has read the requirement wording three times — the code comes out more accurate.

**Tests before code** are written against a helper that does not exist yet: suppression at INFO/DEBUG, one format for five functions, a cascade under one `root_job_id`, a long payload without truncation, no logger, empty `next_jobs` — seven groups in all. The last one checks FR-007 directly, and it is what saves me later in the production investigation.

**Implementation** is boring, and that is good: the helper, five calls, removing emission from the dispatcher — otherwise the log gets duplicates.

## Result

**747 passed, 22 skipped** across the project, sixteen new tests in `test_function_next_payload.py`. Commit `1433449`: 22 files, `+1462/−13` — contract, docs, spec, tests and code as one set, with no intermediate state of "tests exist but the contract does not".

In the usual mode I would have added the call in the dispatcher, checked by hand, and found a month later that it does not work in three of five functions. In {{SDD | spec-driven development — requirements first, code second}} mode the first thing was the "one format for all five" test — after it, the code could no longer end up in three of five.

This is not TDD for its own sake: some tasks are not about tests at all. The discipline is one: every task has a verifiable outcome and visible dependencies. Green tests, though, say nothing about production.

---

[← Post 7: `/speckit.plan`](/en/blog/dev/sdd-07-plan-research-contract/) · [Post 9: `/speckit.analyze` →](/en/blog/dev/sdd-09-analyze-findings/)

<!-- lang:he -->

## מתוכנית למשימות

`/speckit.tasks` לוקח את המפרט ואת התוכנית ומפיק `tasks.md`. ההבדל מצ'ק-ליסט "לבנות את הפיצ'ר": לכל משימה יש מזהה, שלב, תלויות, ואם אפשר להריץ אותה במקביל — סימון `[P]`.

## ארבעה שלבים

חוזה ותיעוד ← טסטים ← מימוש ← אימות. קטע מ-`tasks.md`:

```text
- [ ] T001 [blocking] Update docs/CONTRACTS.md to v4.12
- [ ] T002 [P] Update SRS-04 (worker) and SRS-05 (functions)
- [ ] T003 [P] Update SRS-08 (observability), TROUBLESHOOTING
- [ ] T004 [P] Docstrings of public functions
- [ ] T005 [after T001] Tests: suppression on INFO/DEBUG
- [ ] T006 [after T001] Tests: single format for all five functions
- [ ] T007 [after T001] Tests: cascade of 6 jobs, one root_job_id
- [ ] T008 [after T001] Tests: independence from deduplication
- [ ] T009 [after T001] Tests: long payload without truncation
- [ ] T010 [after T005-T009] Emission helper
- [ ] T011 [after T010] Calls in five functions
- [ ] T012 [after T010] Remove emission from the dispatcher
- [ ] T013 [after T012] Full test run
```

`T001` חוסמת הכול: עד שהחוזה מגיע ל-v4.12, כל שורת קוד מפרה את עיקרון I. `[P]` הוא לא קישוט: `T002` ו-`T003` עורכות קבצים שונים ורצות יחד. ו-`T010` מחכה לכל הטסטים.

**תיעוד לפני קוד** נראה כמו סימון וי, אבל עד שהסוכן מגיע לקוד הוא כבר קרא שלוש פעמים את ניסוח הדרישה — והקוד יוצא מדויק יותר.

**טסטים לפני קוד** נכתבים ל-helper שעוד לא קיים: דיכוי ב-INFO/DEBUG, פורמט אחד לחמש הפונקציות, מפל תחת `root_job_id` אחד, payload ארוך בלי קיצור, היעדר logger, `next_jobs` ריק — שבע קבוצות בסך הכול. האחרונה בודקת ישירות את FR-007, ודווקא היא תציל אותי אחר כך בחקירה בפרודקשן.

**המימוש** משעמם, וזה טוב: ה-helper, חמש קריאות, והסרת הפליטה מה-dispatcher — אחרת בלוג יופיעו כפילויות.

## התוצאה

**747 עברו, 22 דולגו** בכל הפרויקט, שישה-עשר טסטים חדשים ב-`test_function_next_payload.py`. commit `1433449`: 22 קבצים, `+1462/−13` — חוזה, תיעוד, מפרט, טסטים וקוד כסט אחד, בלי מצב ביניים של "יש טסטים אבל אין חוזה".

בדרך הרגילה הייתי מוסיף את הקריאה ב-dispatcher, בודק ידנית, ואחרי חודש מגלה שזה לא עובד בשלוש מתוך חמש פונקציות. בגישת {{SDD | פיתוח מונחה מפרט — קודם דרישה, אחר כך קוד}} הדבר הראשון היה הטסט "פורמט אחד לכל החמש" — ואחריו הקוד כבר לא יכול היה להיגמר בשלוש מתוך חמש.

זה לא TDD לשם TDD: חלק מהמשימות בכלל לא עוסקות בטסטים. המשמעת אחת — לכל משימה תוצאה שאפשר לבדוק ותלויות גלויות. אבל טסטים ירוקים לא אומרים כלום על פרודקשן.

---

[← פוסט 7: `/speckit.plan`](/he/blog/dev/sdd-07-plan-research-contract/) · [פוסט 9: `/speckit.analyze` →](/he/blog/dev/sdd-09-analyze-findings/)
