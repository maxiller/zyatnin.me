---
slug: site-11-agent-in-editorial-flow
view: dev
date: 2027-02-21
draft: true
tags: ["automation", "ci-cd", "process"]
series: site-build
part: 11
translations:
  ru:
    title: "Агент и SDD-стек в редакционном процессе"
    excerpt: "Почему агент работает в редакционном процессе не из-за умения писать: навыки, SRS и сборка как исполняемые правила, и что при этом остаётся за автором."
  en:
    title: "The agent and the SDD stack in the editorial process"
    excerpt: "Why an agent works in an editorial process not because it can write: skills, the SRS and the build as executable rules, and what stays with the author."
  he:
    title: "הסוכן ומחסנית ה-SDD בתהליך העריכה"
    excerpt: "למה סוכן עובד בתהליך עריכה לא בגלל שהוא יודע לכתוב: כישורים, SRS ובנייה ככללים שאפשר להריץ, ומה נשאר בידי המחבר."
---

<!-- lang:ru -->

## Правила, которые лежат в файлах

Одиннадцатая статья серии — хороший момент, чтобы посмотреть не на сайт, а на то, как он теперь пишется. Процесс один и тот же: тема, черновик, правки, три языка, обложки, сборка, коммит, пуш, проверка деплоя. Он повторяется не потому, что я очень дисциплинированный человек. Он повторяется потому, что правила проекта лежат в исполняемых файлах, а не в моей памяти.

Это главный тезис, и он не про умение писать. Текст агент пишет примерно так же, как я, только быстрее и ровнее. Работает вся конструкция по другой причине: у каждой части процесса есть файл, который агент обязан прочитать, и файл, который проверяет результат. Требования живут в {{SRS | Software Requirements Specification — спецификация требований к программному обеспечению}}, порядок работы — в навыках, границы — в сборке.

## Три места, где живёт правило

Разница между «я договорился с агентом» и «у проекта есть правило» видна на первом же сбое. Договорённость живёт в переписке и исчезает вместе с ней, правило живёт в репозитории и переживает и агента, и меня.

| Где правило | В каком виде | Кто исполняет |
| --- | --- | --- |
| `.agents/skills/<имя>/SKILL.md` | Пошаговый поток с командами и стоп-условиями | Агент читает до работы |
| Раздел SRS | Требование с номером и критерием приёмки | Автор и агент, как общий язык |
| Скрипты сборки | Код, который падает при расхождении | Сборка, до деплоя |

Три слоя не дублируют друг друга. Навык отвечает на вопрос «в каком порядке», спецификация — «что именно должно быть», сборка — «не разошлось ли». Спецификация при этом не документ для отчётности: в §1.5 список источников, и рядом с IEEE 29148 там стоят `package.json`, `.eleventy.js` и `.github/workflows/deploy.yml`. Спецификация и конвейер публикации перечислены как источники одного уровня — так и есть: одно описывает поведение словами, другое исполняет его каждый пуш.

## Навык — правило, записанное для агента

В репозитории три навыка, и у каждого своя работа.

`content-maker` — модель контента: один файл на страницу, три языковые ветви, метки только из словаря `tags.names`, вид записи по теме. Этот навык отвечает за то, чтобы новая статья не оказалась страницей без ивритской ветви, а пост про конвейер не уехал в «Лидера поддержки».

`draft-article` — поток целиком: черновик в ответе, явное подтверждение, финальный вариант с переводами и обложками, сборка, коммит, пуш, проверка запуска. В нём важны не шаги, а стоп-условия: сборка упала — коммита нет; подтверждения нет — нет ни файла, ни пуша; данные не найдены — вилка, а не догадка. Правило без стоп-условия — это пожелание.

`check-action-on-push` — последний шаг, который чаще всего пропускают вручную. Пуш не считается выполненным, пока не проверен запуск именно отправленного коммита, а не «последний вообще»; при падении запрашивается лог упавшего шага, а не пересказ всего лога.

Общее у трёх навыков одно: в них нет прилагательных. Есть имена файлов, команды и запреты. «Пиши хорошо» — инструкция, которую нельзя исполнить; «обложки обновляются командой `npm run covers:svg`, исходники коммитятся» — можно.

## Черновик, подтверждение, финал

Первый шаг потока — текст в ответе, без файлов в репозитории. Это не осторожность, а следствие модели контента: контент-файл требует сразу трёх языков и валидных метаданных, иначе падает сборка. Показать текст файлом с `draft: true` — значит завести готовую скрытую страницу вместо черновика на согласование.

```mermaid
flowchart TD
    A["Тема и требования от автора"]:::neutral --> B["Черновик текста в ответе"]:::neutral
    B --> C{"Автор подтвердил публикацию?"}:::neutral
    C -->|"нет"| D["Правки и повторный показ"]:::neutral
    D --> C
    C -->|"да"| E["Три языка, обложки, сборка"]:::good
    E --> F["Коммит и пуш в main"]:::good
    F --> G["Проверка запуска этого коммита"]:::good
```

Развилка посередине — единственное место, где процесс останавливается и ждёт человека. Молчание не считается подтверждением, правки не считаются подтверждением, «вроде неплохо» тоже. Это не бюрократия: подтверждение — это и есть разрешение на коммит и пуш в `main`, а пуш запускает публикацию на живом домене.

## Кто решает, кто исполняет, кто проверяет

Полезнее делить процесс не по шагам, а по ролям. Тогда видно, что именно делегировано.

```mermaid
flowchart TD
    A["Автор: тема, факты, согласие на публикацию"]:::neutral --> B["Агент: переводы, обложки, сборка, коммит"]:::neutral
    B --> C{"Сборка и самопроверки зелёные?"}:::neutral
    C -->|"нет"| D["Расхождение поймано до читателя"]:::good
    D --> B
    C -->|"да"| E["Деплой на GitHub Pages"]:::good
```

| Что | Кто делает | Чем это проверяется |
| --- | --- | --- |
| О чём текст и что в нём утверждается | Автор | Чтение черновика |
| Три языка и структура файла | Агент | `scripts/check-content.js` в сборке |
| Обложки | Агент | `npm run check:covers` |
| Метки и вид записи | Агент | Словарь `tags.names`, модель контента |
| Ссылки и SEO-артефакты | Агент | `scripts/check-seo.js` |
| Публикация | Автор даёт согласие, агент исполняет | Запуск workflow для этого коммита |

Строка «о чём текст» не делегируется никогда. Агент может предложить структуру, найти противоречие, спросить, что имелось в виду, но не может решить, правда ли то, что написано. Поэтому факты, которых нет в репозитории, помечаются в черновике вилкой — местом, где нужны мои данные, — и выносятся отдельным списком. Вилка честнее красивой цифры: цифру потом никто не перепроверит.

## Цена прозрачности

У этого устройства есть цена, и она не в деньгах и не в токенах. Цена в том, что правило приходится формулировать до работы, а не объяснять после.

Правило, которое живёт в голове, бесплатно ровно до первого раза, когда его нужно передать. Дальше оно стоит дороже: его пересказывают, пересказ расходится с оригиналом, оригинал забывается. Правило, записанное для агента, требует одной вещи — его можно исполнить. «Проверяй подписи вида» — не правило. «Сборка падает, если на страницах, описывающих вид, встречается вышедшее из употребления имя вида» — правило: у него есть список подписей по языкам, область проверки и место, где он живёт. Именно так устаревшее имя, найденное глазами один раз, стало проверкой, которая находит его в следующий раз без меня.

Вторая часть цены — границы. Статью пишет агент, но интерфейс ради статьи он не трогает: шаблоны, стили, `app.js`, `.eleventy.js` и `lib/` остаются вне работы. Если для текста нужен новый стиль схемы или новая подпись в интерфейсе — это отдельное изменение, с требованием и новой версией SRS. Иначе «маленькая правка ради статьи» тихо меняет поведение сайта, и через месяц никто не помнит, откуда взялся класс.

Третья часть цены — доверие к переводу. Ветви `en` и `he` пишет агент, и отдельной вычитки у них нет: перед публикацией я не сверяю перевод с русским текстом слово за словом. Это осознанный выбор, и цена у него конкретная — ошибка в переводе не ловится процессом. Сборка требует, чтобы у страницы были все три ветви, валидные метаданные и нужные подписи, но смысл перевода она не проверяет: таких проверок нет. Риск принят сознательно: ручной проход по трём языкам для каждой статьи стоит дороже редкой неудачной формулировки в переводе.

Обратная связь по вышедшим статьям серии в целом положительная, и это делает цену приемлемой.

## Деплой как последний шаг процесса

Публикация здесь устроена скучно, и это её достоинство. Единственный {{workflow | описание конвейера сборки и публикации в GitHub Actions}} — `deploy.yml`. Пуш в `main` запускает `npm run build:ghpages`, сборка проверяет контент, ссылки и SEO-артефакты, затем каталог `_site` уходит на GitHub Pages. Если сборка упала, деплой не выполняется: в конвейере он отдельная задача, которая ждёт успешной сборки.

Проверка после пуша — не формальность и не «посмотреть, зелёное ли». Запусков может быть несколько подряд, и «последний вообще» легко оказывается чужим. Поэтому ищется запуск по SHA отправленного коммита, дожидается завершения, и только потом проверяются три адреса статьи — русский, английский и иврит. GitHub Pages обновляется не мгновенно: 404 сразу после успешного workflow — повод подождать, а не создать ещё один коммит «на всякий случай».

Ещё одна деталь, которая стала правилом из дефекта: сборка перед сборкой чистит `_site`. После локального предпросмотра в каталоге оставались страницы отложенных статей, и следующая сборка падала на самопроверке SEO — не потому, что сайт сломался, а потому, что в каталоге лежало вчерашнее. Правило «сначала очистить» дешевле, чем правило «не забыть очистить».

## Агент ошибается предсказуемо

За серию накопился короткий список ошибок, и он однообразен: устаревшая копия файла, прочитанная до правки; лишняя цифра в пересказе требования; формулировка «почти как в спецификации», где «почти» и есть ошибка. Ни одна из них не про смысл статьи — все про сверку с источником.

Отсюда рабочее правило: проверять факты по репозиторию — часть процесса, а не недоверие. Номер требования, имя файла, количество статей — всё это берётся из файлов, а не из памяти, и агента это касается ровно так же, как меня. Когда факт проверить нечем, он становится вилкой.

Практика серии добавила ещё одно наблюдение: черновики пишутся в отдельных тредах, а решения и итоги остаются в основном. Так дешевле: в главном треде не копится переписываемый текст, а в рабочем не теряется история решений. Это не архитектура, просто гигиена разговора.

## SDD-стек рядом, а не вместо

Соблазн назвать этот процесс «spec-driven development» есть, и он был бы неточен. {{SDD | spec-driven development, разработка от спецификации}} на этом сайте я проверял отдельно: сначала полный цикл на живой задаче в [серии про SDD](/ru/blog/dev/sdd-01-constitution-and-specs/), потом взгляд на инструменты. Опыт в управлении поддержкой описан отдельно — [там же, где и остальные материалы о лиде](/ru/blog/lead/sdd-in-support-management/): спецификация как способ разговаривать о требованиях, а не как формат файлов.

Вывод, к которому я пришёл, короткий. Собственной SRS для этого проекта оказалось достаточно: она описывает модель контента и поведение сайта точнее, чем любой шаблон спецификации, потому что писалась под этот репозиторий. Фреймворки я пробовал как песочницу: SpecKit — [первый заход](/ru/blog/dev/sdd-02-speckit-integration/), затем OpenSpec, на котором и остановился по зрелости. Ни один из них не сделал проект управляемым — управляемым его сделала спецификация, написанная до них. Но артефакты обоих — обычный Markdown в репозитории, и это главное: смена инструмента не означает переписывания решений.

Для редакционного процесса это важно по той же причине. Навык — тоже Markdown. Если агент или его формат сменятся, правила останутся текстом, который можно прочитать, обсудить и поправить. Инструмент вокруг меняется, правила — нет.

## Итог одиннадцатой статьи

- Агент работает в редакционном процессе не из-за умения писать, а из-за правил в исполняемых файлах: навыки задают порядок, SRS — содержание, сборка — границы.
- Делегируются переводы, обложки, проверки, коммит, пуш и контроль деплоя; за автором остаются решения, факты и согласие на публикацию.
- Подтверждение — не вежливость, а точка, где процесс имеет право продолжиться: без него нет ни файла, ни коммита, ни пуша.
- Цена — формулировать правила исполнимо, а не объяснять их после сбоя; зато сформулированное правило работает без памяти.
- Переводы пишет агент без отдельной вычитки, и это принятый риск: сборка проверяет полноту ветвей, но не смысл.
- Ошибки агента предсказуемы и проверяемы сверкой с репозиторием; непроверяемый факт — вилка, а не догадка.
- SDD-фреймворки остаются рядом, а не вместо собственной спецификации: их артефакты — Markdown, и это переживает смену инструмента.

## Что дальше в серии

Двенадцатая статья — итог: что бы я сделал иначе, где решения оказались дороже, чем казались, и зачем в репозитории лежит архив прошлых версий сайта. Она ещё не вышла, поэтому — без ссылки: ссылка появится в тот день, когда появится страница.

<!-- lang:en -->

## Rules that live in files

The eleventh article in the series is a good moment to look not at the site but at how it is now written. The process is always the same: topic, draft, edits, three languages, covers, build, commit, push, deploy check. It repeats not because I am a particularly disciplined person. It repeats because the project's rules live in executable files, not in my memory.

This is the main thesis, and it is not about the ability to write. The agent writes text roughly the way I do, only faster and more evenly. The whole construction works for a different reason: every part of the process has a file the agent must read and a file that checks the result. Requirements live in the {{SRS | Software Requirements Specification — a document describing what the software must do}}, the order of work lives in skills, the boundaries live in the build.

## Three places where a rule lives

The difference between "I agreed this with the agent" and "the project has a rule" shows at the first failure. An agreement lives in a conversation and disappears with it; a rule lives in the repository and outlasts both the agent and me.

| Where the rule lives | In what form | Who executes it |
| --- | --- | --- |
| `.agents/skills/<name>/SKILL.md` | A step-by-step flow with commands and stop conditions | The agent reads it before working |
| An SRS section | A numbered requirement with an acceptance criterion | The author and the agent, as a shared language |
| Build scripts | Code that fails on a mismatch | The build, before deploy |

The three layers do not duplicate each other. A skill answers "in what order", the specification answers "what exactly must be there", the build answers "did anything drift apart". The specification is not a document for show: §1.5 lists its sources, and next to IEEE 29148 stand `package.json`, `.eleventy.js` and `.github/workflows/deploy.yml`. The specification and the publishing pipeline are listed as sources of the same level — and that is what they are: one describes behavior in words, the other executes it on every push.

## A skill is a rule written for the agent

The repository has three skills, and each has its own job.

`content-maker` is the content model: one file per page, three language branches, tags only from the `tags.names` dictionary, the view of a post chosen by topic. This skill makes sure a new article does not end up as a page without a Hebrew branch, and a post about the pipeline does not drift into "Support Lead".

`draft-article` is the whole flow: a draft in the reply, explicit confirmation, the final version with translations and covers, build, commit, push, run check. What matters in it is not the steps but the stop conditions: the build failed — no commit; no confirmation — no file and no push; data not found — a placeholder, not a guess. A rule without a stop condition is a wish.

`check-action-on-push` is the last step, the one most often skipped by hand. A push does not count as done until the run for exactly the pushed commit has been checked, not "the latest one overall"; on failure the log of the failed step is requested, not a retelling of the whole log.

The three skills have one thing in common: they contain no adjectives. They have file names, commands and prohibitions. "Write well" is an instruction that cannot be executed; "covers are updated with the `npm run covers:svg` command, the sources are committed" can be.

## Draft, confirmation, final

The first step of the flow is text in the reply, with no files in the repository. This is not caution but a consequence of the content model: a content file requires all three languages and valid metadata at once, otherwise the build fails. Showing the text as a file with `draft: true` means creating a ready hidden page instead of a draft for approval.

```mermaid
flowchart TD
    A["Topic and requirements from the author"]:::neutral --> B["Draft text in the reply"]:::neutral
    B --> C{"Did the author confirm publication?"}:::neutral
    C -->|"no"| D["Edits and another review"]:::neutral
    D --> C
    C -->|"yes"| E["Three languages, covers, build"]:::good
    E --> F["Commit and push to main"]:::good
    F --> G["Check the run for this commit"]:::good
```

The decision point in the middle is the only place where the process stops and waits for a person. Silence does not count as confirmation, edits do not count as confirmation, and neither does "looks fine, I guess". This is not bureaucracy: confirmation is the permission to commit and push to `main`, and a push triggers publication on a live domain.

## Who decides, who executes, who checks

It is more useful to divide the process by roles than by steps. Then you can see exactly what is delegated.

```mermaid
flowchart TD
    A["Author: topic, facts, consent to publish"]:::neutral --> B["Agent: translations, covers, build, commit"]:::neutral
    B --> C{"Build and self-checks green?"}:::neutral
    C -->|"no"| D["Mismatch caught before the reader"]:::good
    D --> B
    C -->|"yes"| E["Deploy to GitHub Pages"]:::good
```

| What | Who does it | How it is checked |
| --- | --- | --- |
| What the text is about and what it claims | Author | Reading the draft |
| Three languages and file structure | Agent | `scripts/check-content.js` in the build |
| Covers | Agent | `npm run check:covers` |
| Tags and the view of a post | Agent | The `tags.names` dictionary, the content model |
| Links and SEO artifacts | Agent | `scripts/check-seo.js` |
| Publication | The author consents, the agent executes | The workflow run for this commit |

The row "what the text is about" is never delegated. The agent can propose a structure, find a contradiction, ask what was meant — but it cannot decide whether what is written is true. That is why facts that are not in the repository are marked in the draft with a placeholder — a spot where my data is needed — and listed separately. A placeholder is more honest than a nice-looking number: nobody rechecks a number later.

## The price of transparency

This arrangement has a price, and it is not in money or tokens. The price is that a rule has to be formulated before the work, not explained after it.

A rule that lives in your head is free exactly until the first time it has to be handed over. After that it costs more: it gets retold, the retelling drifts from the original, the original is forgotten. A rule written for an agent requires one thing — that it can be executed. "Check the view labels" is not a rule. "The build fails if a page describing a view contains a retired view name" is a rule: it has a list of labels per language, a scope of the check and a place where it lives. That is how an outdated name, once found by eye, became a check that finds it next time without me.

The second part of the price is boundaries. The agent writes the article, but does not touch the interface for the sake of an article: templates, styles, `app.js`, `.eleventy.js` and `lib/` stay out of scope. If the text needs a new diagram style or a new interface label, that is a separate change, with a requirement and a new SRS version. Otherwise a "small fix for the sake of an article" quietly changes the behavior of the site, and a month later nobody remembers where a class came from.

The third part of the price is trust in translation. The `en` and `he` branches are written by the agent, and they get no separate review: before publication I do not compare the translation with the Russian text word by word. This is a deliberate choice, and it has a concrete cost — an error in a translation is not caught by the process. The build requires a page to have all three branches, valid metadata and the necessary labels, but it does not check the meaning of the translation: there are no such checks. The risk is accepted deliberately: a manual pass over three languages for every article costs more than the occasional unlucky phrasing in a translation.

Feedback on the published articles of the series is generally positive, and that makes the price acceptable.

## Deploy as the last step of the process

Publication here is boring, and that is its virtue. The only {{workflow | a description of the build and publish pipeline in GitHub Actions}} is `deploy.yml`. A push to `main` runs `npm run build:ghpages`, the build checks content, links and SEO artifacts, and then the `_site` directory goes to GitHub Pages. If the build fails, the deploy does not run: in the pipeline it is a separate job that waits for a successful build.

The check after a push is not a formality and not "see if it is green". There can be several runs in a row, and "the latest overall" easily turns out to be someone else's. So the run is found by the SHA of the pushed commit, awaited to completion, and only then are the three article addresses checked — Russian, English and Hebrew. GitHub Pages does not update instantly: a 404 right after a successful workflow is a reason to wait, not to create one more commit "just in case".

One more detail that became a rule out of a defect: before building, the build cleans `_site`. After a local preview, pages of deferred articles stayed in the directory, and the next build failed on the SEO self-check — not because the site was broken, but because yesterday's leftovers were lying there. The rule "clean first" is cheaper than the rule "don't forget to clean".

## The agent errs predictably

Over the series a short list of mistakes has accumulated, and it is monotonous: an outdated copy of a file read before an edit; an extra number in a retelling of a requirement; a phrase "almost as in the specification", where the "almost" is the error. None of them is about the meaning of the article — all are about checking against the source.

Hence a working rule: checking facts against the repository is part of the process, not distrust. A requirement number, a file name, the number of articles — all of it is taken from files, not from memory, and this applies to the agent exactly as it does to me. When a fact cannot be checked, it becomes a placeholder.

The practice of the series added one more observation: drafts are written in separate threads, while decisions and outcomes stay in the main one. It is cheaper that way: the main thread does not accumulate rewritten text, and the working one does not lose the history of decisions. This is not architecture, just conversation hygiene.

## The SDD stack alongside, not instead

The temptation to call this process "spec-driven development" is there, and it would be inaccurate. {{SDD | spec-driven development — development driven by a specification}} on this site I tested separately: first a full cycle on a live task in the [SDD series](/en/blog/dev/sdd-01-constitution-and-specs/), then a look at the tools. The experience in support management is described separately — [where the rest of the materials about the lead are](/en/blog/lead/sdd-in-support-management/): a specification as a way to talk about requirements, not as a file format.

The conclusion I came to is short. My own SRS turned out to be enough for this project: it describes the content model and the behavior of the site more precisely than any specification template, because it was written for this repository. I tried the frameworks as a sandbox: SpecKit — [the first attempt](/en/blog/dev/sdd-02-speckit-integration/), then OpenSpec, where I stopped because of its maturity. Neither made the project manageable — the specification written before them did. But the artifacts of both are plain Markdown in the repository, and that is the main thing: changing the tool does not mean rewriting the decisions.

For the editorial process this matters for the same reason. A skill is Markdown too. If the agent or its format changes, the rules stay text that can be read, discussed and fixed. The tool around changes; the rules do not.

## Summary of the eleventh article

- The agent works in the editorial process not because it can write, but because of rules in executable files: skills set the order, the SRS sets the content, the build sets the boundaries.
- Translations, covers, checks, commit, push and deploy control are delegated; decisions, facts and consent to publish stay with the author.
- Confirmation is not politeness but the point at which the process is allowed to continue: without it there is no file, no commit and no push.
- The price is to formulate rules so that they can be executed, not to explain them after a failure; but a formulated rule works without memory.
- Translations are written by the agent without a separate review, and this is an accepted risk: the build checks the completeness of branches, but not the meaning.
- The agent's mistakes are predictable and checkable against the repository; a fact that cannot be checked is a placeholder, not a guess.
- SDD frameworks stay alongside, not instead of one's own specification: their artifacts are Markdown, and that survives a change of tool.

## What's next in the series

The twelfth article is the wrap-up: what I would do differently, where decisions turned out more expensive than they seemed, and why the repository holds an archive of earlier versions of the site. It has not been published yet, so there is no link: the link will appear on the day the page does.

<!-- lang:he -->

## כללים שחיים בקבצים

המאמר האחד־עשר בסדרה הוא רגע טוב להסתכל לא על האתר, אלא על האופן שבו הוא נכתב היום. התהליך תמיד אותו תהליך: נושא, טיוטה, תיקונים, שלוש שפות, עטיפות, בנייה, קומיט, פוש, בדיקת פריסה. הוא חוזר על עצמו לא כי אני אדם ממושמע במיוחד. הוא חוזר על עצמו כי כללי הפרויקט שוכנים בקבצים שאפשר להריץ, ולא בזיכרון שלי.

זו התזה המרכזית, והיא לא עוסקת ביכולת הכתיבה. את הטקסט הסוכן כותב בערך כמוני, רק מהר ואחיד יותר. כל המבנה עובד מסיבה אחרת: לכל חלק בתהליך יש קובץ שהסוכן חייב לקרוא וקובץ שבודק את התוצאה. הדרישות חיות ב־{{SRS | Software Requirements Specification — מפרט דרישות תוכנה}}, סדר העבודה — ב«כישורים» (skills), הגבולות — בבנייה.

## שלושה מקומות שבהם כלל יכול לחיות

ההבדל בין «סיכמתי עם הסוכן» לבין «לפרויקט יש כלל» נראה בכשל הראשון. הסכמה חיה בשיחה ונעלמת איתה; כלל חי במאגר ושורד גם את הסוכן וגם אותי.

| איפה הכלל | באיזו צורה | מי מבצע |
| --- | --- | --- |
| `.agents/skills/<name>/SKILL.md` | זרימה צעד אחר צעד עם פקודות ותנאי עצירה | הסוכן קורא לפני העבודה |
| סעיף ב־SRS | דרישה ממוספרת עם קריטריון קבלה | המחבר והסוכן, כשפה משותפת |
| סקריפטי הבנייה | קוד שנופל כשיש אי־התאמה | הבנייה, לפני הפריסה |

שלוש השכבות לא מכפילות זו את זו. כישור עונה על השאלה «באיזה סדר», המפרט — «מה בדיוק צריך להיות», הבנייה — «האם משהו התפצל». המפרט הוא לא מסמך לצורכי דיווח: בסעיף 1.5 יש רשימת מקורות, ולצד IEEE 29148 עומדים בה `package.json`, `.eleventy.js` ו־`.github/workflows/deploy.yml`. המפרט ו-pipeline הפרסום רשומים כמקורות באותה רמה — וכך זה באמת: האחד מתאר התנהגות במילים, השני מריץ אותה בכל פוש.

## כישור הוא כלל שנכתב בשביל הסוכן

במאגר יש שלושה כישורים, ולכל אחד תפקיד משלו.

`content-maker` — מודל התוכן: קובץ אחד לעמוד, שלושה ענפי שפה, תגיות רק מהמילון `tags.names`, תצוגת הרשומה לפי הנושא. הכישור הזה דואג שמאמר חדש לא יהפוך לעמוד בלי ענף עברי, ושפוסט על ה-pipeline לא יברח ל«מנהל תמיכה».

`draft-article` — הזרימה כולה: טיוטה בתשובה, אישור מפורש, גרסה סופית עם תרגומים ועטיפות, בנייה, קומיט, פוש, בדיקת ההרצה. החשובים בו אינם הצעדים אלא תנאי העצירה: הבנייה נפלה — אין קומיט; אין אישור — אין קובץ ואין פוש; נתונים לא נמצאו — סימון להשלמה, לא ניחוש. כלל בלי תנאי עצירה הוא משאלה.

`check-action-on-push` — הצעד האחרון, זה שבדרך כלל מדלגים עליו ביד. פוש לא נחשב גמור עד שנבדקה ההרצה של הקומיט שנשלח בדיוק, ולא «האחרונה בכלל»; בכשל מבקשים את הלוג של הצעד שנפל, ולא סיפור מחדש של הלוג כולו.

לשלושת הכישורים משותף דבר אחד: אין בהם שמות תואר. יש שמות קבצים, פקודות ואיסורים. «כתוב טוב» היא הוראה שאי אפשר לבצע; «העטיפות מתעדכנות בפקודה `npm run covers:svg`, והמקורות נכנסים לקומיט» — אפשר.

## טיוטה, אישור, גרסה סופית

הצעד הראשון בזרימה הוא טקסט בתשובה, בלי קבצים במאגר. זו לא זהירות אלא תוצאה של מודל התוכן: קובץ תוכן דורש בבת אחת שלוש שפות ומטא־נתונים תקינים, אחרת הבנייה נופלת. להציג את הטקסט כקובץ עם `draft: true` פירושו ליצור עמוד מוסתר מוכן במקום טיוטה לאישור.

```mermaid
flowchart TD
    A["נושא ודרישות מהמחבר"]:::neutral --> B["טיוטת טקסט בתשובה"]:::neutral
    B --> C{"האם המחבר אישר פרסום?"}:::neutral
    C -->|"לא"| D["תיקונים והצגה חוזרת"]:::neutral
    D --> C
    C -->|"כן"| E["שלוש שפות, עטיפות, בנייה"]:::good
    E --> F["קומיט ופוש ל-main"]:::good
    F --> G["בדיקת ההרצה של הקומיט הזה"]:::good
```

הצומת באמצע הוא המקום היחיד שבו התהליך עוצר וממתין לאדם. שתיקה אינה אישור, תיקונים אינם אישור, וגם «נראה בסדר» אינו אישור. זו לא ביורוקרטיה: האישור הוא ההרשאה לקומיט ולפוש ל־`main`, והפוש מפעיל פרסום בדומיין חי.

## מי מחליט, מי מבצע, מי בודק

כדאי לחלק את התהליך לפי תפקידים ולא לפי צעדים. אז רואים מה בדיוק הואצל.

```mermaid
flowchart TD
    A["מחבר: נושא, עובדות, הסכמה לפרסום"]:::neutral --> B["סוכן: תרגומים, עטיפות, בנייה, קומיט"]:::neutral
    B --> C{"הבנייה והבדיקות העצמיות ירוקות?"}:::neutral
    C -->|"לא"| D["אי-התאמה נתפסת לפני הקורא"]:::good
    D --> B
    C -->|"כן"| E["פריסה ל-GitHub Pages"]:::good
```

| מה | מי עושה | במה זה נבדק |
| --- | --- | --- |
| על מה הטקסט ומה הוא טוען | מחבר | קריאת הטיוטה |
| שלוש שפות ומבנה הקובץ | סוכן | `scripts/check-content.js` בבנייה |
| עטיפות | סוכן | `npm run check:covers` |
| תגיות ותצוגת הרשומה | סוכן | המילון `tags.names`, מודל התוכן |
| קישורים וארטיפקטי SEO | סוכן | `scripts/check-seo.js` |
| פרסום | המחבר מסכים, הסוכן מבצע | הרצת ה־workflow עבור הקומיט הזה |

השורה «על מה הטקסט» לעולם לא מואצלת. הסוכן יכול להציע מבנה, למצוא סתירה, לשאול למה הכוונה — אבל לא להחליט אם מה שכתוב נכון. לכן עובדות שאינן במאגר מסומנות בטיוטה בסימון להשלמה — מקום שבו דרושים הנתונים שלי — ומופיעות ברשימה נפרדת. סימון כזה הוגן יותר ממספר יפה: מספר אף אחד לא יבדוק אחר כך.

## המחיר של השקיפות

לסידור הזה יש מחיר, והוא לא בכסף ולא בטוקנים. המחיר הוא שכלל צריך לנסח לפני העבודה ולא להסביר אחריה.

כלל שחי בראש חינמי בדיוק עד הפעם הראשונה שצריך להעביר אותו. מאז הוא עולה יותר: מספרים אותו מחדש, הסיפור מתרחק מהמקור, והמקור נשכח. כלל שנכתב בשביל סוכן דורש דבר אחד — שאפשר לבצע אותו. «בדוק את כיתובי התצוגה» אינו כלל. «הבנייה נופלת אם בעמודים שמתארים תצוגה מופיע שם תצוגה שיצא משימוש» הוא כלל: יש לו רשימת כיתובים לפי שפה, תחום בדיקה ומקום שבו הוא חי. כך שם מיושן שנמצא פעם אחת בעין הפך לבדיקה שתמצא אותו בפעם הבאה בלעדיי.

החלק השני של המחיר הוא גבולות. את המאמר כותב הסוכן, אבל הממשק לא נוגע בו למען מאמר: תבניות, עיצוב, `app.js`, `.eleventy.js` ו־`lib/` נשארים מחוץ לעבודה. אם הטקסט דורש סגנון חדש לתרשים או כיתוב חדש בממשק — זה שינוי נפרד, עם דרישה וגרסה חדשה של ה־SRS. אחרת «תיקון קטן למען מאמר» משנה בשקט את התנהגות האתר, ואחרי חודש אף אחד לא זוכר מאיפה הגיעה מחלקה.

החלק השלישי של המחיר הוא האמון בתרגום. את ענפי `en` ו־`he` כותב הסוכן, ואין להם הגהה נפרדת: לפני הפרסום אני לא משווה את התרגום לטקסט הרוסי מילה במילה. זו בחירה מודעת, ויש לה מחיר מוחשי — טעות בתרגום לא נתפסת בתהליך. הבנייה דורשת שלעמוד יהיו כל שלושת הענפים, מטא־נתונים תקינים וכיתובים נחוצים, אבל לא בודקת את משמעות התרגום: אין בדיקות כאלה. הסיכון מקובל במודע: מעבר ידני על שלוש שפות לכל מאמר עולה יותר מניסוח לא מוצלח מדי פעם בתרגום.

המשוב על המאמרים שכבר יצאו בסדרה חיובי בדרך כלל, וזה הופך את המחיר לסביר.

## פריסה כצעד אחרון בתהליך

הפרסום כאן משעמם, וזו מעלתו. ה־{{workflow | תיאור תהליך הבנייה והפרסום ב-GitHub Actions}} היחיד הוא `deploy.yml`. פוש ל־`main` מפעיל את `npm run build:ghpages`, הבנייה בודקת תוכן, קישורים וארטיפקטי SEO, ואז התיקייה `_site` עולה ל־GitHub Pages. אם הבנייה נפלה, הפריסה לא מתבצעת: ב-pipeline היא משימה נפרדת שמחכה לבנייה מוצלחת.

הבדיקה אחרי פוש היא לא פורמליות ולא «לראות אם ירוק». ייתכנו כמה הרצות ברצף, ו«האחרונה בכלל» בקלות מתבררת כשל מישהו אחר. לכן מחפשים את ההרצה לפי ה־SHA של הקומיט שנשלח, ממתינים לסיומה, ורק אז בודקים את שלוש כתובות המאמר — רוסית, אנגלית ועברית. GitHub Pages לא מתעדכן מיד: 404 מיד אחרי workflow מוצלח הוא סיבה לחכות, ולא ליצור עוד קומיט «ליתר ביטחון».

עוד פרט שהפך לכלל מתוך פגם: לפני הבנייה נוקים את `_site`. אחרי תצוגה מקדימה מקומית נשארו בתיקייה עמודים של מאמרים דחויים, והבנייה הבאה נפלה על הבדיקה העצמית של ה־SEO — לא כי האתר התקלקל, אלא כי בתיקייה שכב מה שנשאר מאתמול. הכלל «קודם לנקות» זול מהכלל «לא לשכוח לנקות».

## הסוכן טועה באופן צפוי

במהלך הסדרה נצברה רשימה קצרה של טעויות, והיא חד־גונית: עותק מיושן של קובץ שנקרא לפני תיקון; מספר מיותר בסיפור מחדש של דרישה; ניסוח «כמעט כמו במפרט», שבו ה«כמעט» הוא הטעות. אף אחת מהן לא נוגעת למשמעות המאמר — כולן נוגעות להשוואה למקור.

מכאן כלל עבודה: בדיקת עובדות מול המאגר היא חלק מהתהליך, לא חוסר אמון. מספר דרישה, שם קובץ, מספר המאמרים — הכול נלקח מקבצים ולא מהזיכרון, וזה חל על הסוכן בדיוק כמו עליי. כשאין במה לבדוק עובדה, היא הופכת לסימון להשלמה.

תרגול הסדרה הוסיף עוד תצפית: טיוטות נכתבות בשרשורים נפרדים, וההחלטות והסיכומים נשארים בראשי. כך זול יותר: בשרשור הראשי לא נצבר טקסט שנכתב מחדש, ובשרשור העבודה לא אובדת היסטוריית ההחלטות. זו לא ארכיטקטורה, סתם היגיינת שיחה.

## מחסנית SDD לצד, ולא במקום

יש פיתוי לקרוא לתהליך הזה «spec-driven development», והוא היה לא מדויק. את {{SDD | spec-driven development — פיתוח מונחה מפרט}} באתר הזה בדקתי בנפרד: קודם מחזור מלא על משימה חיה ב[סדרה על SDD](/he/blog/dev/sdd-01-constitution-and-specs/), אחר כך מבט על הכלים. הניסיון בניהול תמיכה מתואר בנפרד — [שם, עם שאר החומרים על המנהל](/he/blog/lead/sdd-in-support-management/): מפרט כדרך לדבר על דרישות, ולא כפורמט קובץ.

המסקנה שהגעתי אליה קצרה. ה־SRS שלי הספיק לפרויקט הזה: הוא מתאר את מודל התוכן ואת התנהגות האתר מדויק יותר מכל תבנית מפרט, כי הוא נכתב בשביל המאגר הזה. את הפריימוורקים ניסיתי כארגז חול: SpecKit — [הניסיון הראשון](/he/blog/dev/sdd-02-speckit-integration/), ואחריו OpenSpec, שבו עצרתי בשל הבשלות שלו. אף אחד מהם לא הפך את הפרויקט למנוהל — את זה עשה המפרט שנכתב לפניהם. אבל הארטיפקטים של שניהם הם Markdown רגיל במאגר, וזה העיקר: החלפת כלי אינה אומרת לכתוב מחדש את ההחלטות.

לתהליך העריכה זה חשוב מאותה סיבה. גם כישור הוא Markdown. אם הסוכן או הפורמט שלו יוחלפו, הכללים יישארו טקסט שאפשר לקרוא, לדון בו ולתקן. הכלי סביבם משתנה, הכללים — לא.

## סיכום המאמר האחד־עשר

- הסוכן עובד בתהליך העריכה לא בגלל שהוא יודע לכתוב, אלא בגלל כללים בקבצים שאפשר להריץ: כישורים קובעים סדר, ה־SRS — תוכן, הבנייה — גבולות.
- מואצלים תרגומים, עטיפות, בדיקות, קומיט, פוש ובקרת פריסה; אצל המחבר נשארים החלטות, עובדות והסכמה לפרסום.
- אישור הוא לא נימוס אלא הנקודה שבה מותר לתהליך להמשיך: בלעדיו אין קובץ, אין קומיט ואין פוש.
- המחיר — לנסח כללים כך שאפשר לבצע אותם, ולא להסביר אותם אחרי כשל; אבל כלל מנוסח עובד בלי זיכרון.
- את התרגומים כותב הסוכן בלי הגהה נפרדת, וזה סיכון מקובל: הבנייה בודקת שלמות ענפים, אבל לא משמעות.
- טעויות הסוכן צפויות וניתנות לבדיקה מול המאגר; עובדה שאי אפשר לבדוק היא סימון להשלמה, לא ניחוש.
- פריימוורקים של SDD נשארים לצד המפרט העצמי ולא במקומו: הארטיפקטים שלהם הם Markdown, וזה שורד החלפת כלי.

## מה הלאה בסדרה

המאמר השנים־עשר הוא הסיכום: מה הייתי עושה אחרת, איפה ההחלטות התבררו כיקרות יותר משנראו, ולמה במאגר שוכן ארכיון של גרסאות קודמות של האתר. הוא עדיין לא יצא, ולכן — בלי קישור: הקישור יופיע ביום שבו יופיע העמוד.
