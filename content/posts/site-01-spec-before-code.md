---
slug: site-01-spec-before-code
view: dev
date: 2027-01-12
tags: ["spec-driven-dev", "process"]
translations:
  ru:
    title: "Спецификация — рамка, а не догма: с чего начался персональный сайт"
    excerpt: "Первая статья серии: как SRS, написанная из анализа фактического состояния, стала рамкой проекта, а SDD-фреймворки — песочницей для проверки самого принципа."
  en:
    title: "A spec is a frame, not a dogma: how this personal site began"
    excerpt: "First article of the series: how a spec written from an audit of the actual state became the project's frame, and SDD frameworks a sandbox for the principle."
  he:
    title: "מפרט הוא מסגרת, לא דוגמה: כך התחיל האתר האישי"
    excerpt: "המאמר הראשון בסדרה: איך מפרט שנכתב מניתוח המצב בפועל הפך למסגרת של הפרויקט, ופריימוורקים של SDD — לארגז חול לבדיקת העיקרון."
---

<!-- lang:ru -->

## Почему серия начинается не с кода

«Личный сайт» звучит как то, что делается за вечер: шаблон, страница «обо мне», пара ссылок. Мой сайт начинался так же, а стал проектом с тремя языками, автоматической публикацией и собственными проверками на расхождения. В серии из двенадцати статей я разберу, из чего это состоит: генератор статических страниц, модель контента, отложенная публикация, обложки, SEO-артефакты, непрерывная поставка через GitHub Actions.

Это первая статья серии «Персональный сайт на GitHub Pages: SDD, CD и прочие лайфхаки». Начинается она не с кода, а с документа, появившегося раньше следующей строчки кода: {{SRS | Software Requirements Specification — спецификация требований к программному обеспечению, основное задание на разработку}}. Тезис короткий: сайт — это проект, а проект живёт по требованиям, а не по памяти автора. Остальное — техника исполнения.

## Сайт, который я собрал раньше, чем понял

Сначала была визитка. Потом блог. Потом второй вид сайта, для технических заметок. Потом английская версия и иврит — а иврит пишется справа налево и сразу ломает вёрстку, если не подумать заранее. Каждый шаг был понятен сам по себе; вместе они дали систему, о которой я не мог ответить на простые вопросы:

- какие страницы обязаны существовать, а какие просто получились из шаблона;
- что считается «готово» для статьи;
- почему переключатель языка падает не на ту страницу, когда перевода нет;
- какие классы в разметке живые, а какие остались от прошлой версии дизайна.

Ответы существовали — в голове и частично в коде, который я уже не помнил, почему такой. Это и есть точка, где персональный проект начинает жить дольше памяти автора.

## Спецификация по факту, а не по мечте

Обычный порядок в {{SDD | spec-driven development, разработка от спецификации}} — сначала требования, потом код. У меня код уже был. Писать спецификацию «как будто ничего нет» — упражнение в фантазии: она описывала бы сайт, который я хотел бы, а не тот, который работал.

Поэтому первый документ — не спецификация, а анализ фактического состояния. Метод скучный: инвентаризация файлов, маршрутов и зависимостей; чтение конфигурации генератора, шаблонов и данных локализации; сборка и проверка собранного HTML; сопоставление поведения с ожидаемым. Правило, которое я оставил и для спецификации: дефект считается дефектом, только если подтверждён кодом или собранной страницей. Ни «мне кажется», ни «обычно так бывает».

Что нашлось на тот момент:

| Что не так | Чем это видно |
| --- | --- |
| Даты публикаций в карточках пустые или в неверном формате | Собранный HTML карточек |
| Мобильное меню не открывается | Рассинхронизация имени CSS-класса в шаблоне и стилях |
| Мета-описание статьи игнорирует `excerpt` | Общий текст сайта во всех статьях |
| Контраст акцентного цвета ниже WCAG AA | Светлая тема, расчёт контраста |
| Часть контента скрыта при отключённом JavaScript | Главная и индекс блога без JS |

Часть этих дефектов я бы не увидел «на глаз»: сайт выглядел нормально, пока не начал читать его внимательно и по одному маршруту за раз.

## SRS 1.0: документ, который стало не страшно править

Версия 1.0 от 27 октября 2026 года выросла прямо из анализа. Структура обычная, по IEEE 29148, но с одним решением, которое оказалось главным: у каждого утверждения есть номер.

Требования разбиты на семейства, и это деление не украшение, а способ разговаривать:

| Семейство | Что описывает | Сколько идентификаторов |
| --- | --- | --- |
| FR | Функциональное требование: что сайт делает | 111 |
| NFR | Нефункциональное требование: скорость, доступность, безопасность сборки | 37 |
| DR | Требование к данным: контент-файл, локализация, метки | 20 |
| IR | Требование к интерфейсу: классы, состояния, клавиатура | 10 |
| AC | Критерий приёмки, по которому изменение принимается | 22 |

Цифры — количество уникальных идентификаторов в текущем документе. Часть из них помечена как отменённая: это нормальная жизнь требований, а не ошибка.

Номера дают возможность ссылаться: в коммите, в скрипте, в разговоре с самим собой. «Мобильное меню не открывается» — жалоба. «FR-42 не выполняется на ширине 375 пикселей» — задача, у которой есть критерий и конец.

Вторая половина документа — приёмка и дорожная карта. Матрица трассировки связывает требование с критерием приёмки и этапом; этапы идут от P0 к P3, и у каждого таблица «задача — требования — критерий выхода». Этап закрывается не когда список сделан, а когда выполнены критерии выхода: P0 забрал дефекты из анализа, P1 — надёжность и SEO, P2 — качество и развитие, P3 остался «по запросу».

## Версия вместо памяти

Спецификация живёт вместе с проектом; на момент, когда я это пишу, — версия 1.24 от 1 декабря 2026 года, двадцать пять версий за месяц с небольшим. Каждая строка истории изменений говорит две вещи: что изменилось и какие требования это затронуло.

Так выглядит одна строка, посвящённая отложенной публикации: статья с датой в будущем не собирается и отсутствует в коллекциях, индексах, лентах и карте сайта до наступления даты; шлюз — `lib/published.js`; заодно понадобился запуск сборки по расписанию, иначе сайт пересобирался бы только по push; добавлены требования FR-123, FR-124, критерий AC-21 и пункт в матрице трассировки.

И это же попадает в коммит: `feat: hide scheduled and draft posts until they are published (SRS 1.17)`. Через полгода по такому заголовку можно вернуться к строке в документе и понять, зачем были шлюз и расписание.

Историю изменений не надо читать подряд, и пересказывать её я не буду. Она нужна точечно: открыл код — не понял, почему так — нашёл версию — прочитал строку — увидел требование.

## Рамка, а не догма

К такому документу легко прилипнуть. Две крайности выглядят похоже и обе плохие.

**Догма.** Документ не меняется, меняется код. Через месяц он описывает сайт, которого уже нет. Так рождается текст, который все уважают и никто не открывает.

**Декорация.** Документ есть, но живёт отдельно: сначала сделал, потом «причесал» под реальность. Формально всё совпадает, содержательно — это отчёт, а не требование.

Рамка — третий вариант: менять можно всё, но в определённом порядке.

```mermaid
flowchart TD
    A["Задача, дефект или идея"]:::neutral --> B{"Это уже описано требованием?"}:::neutral
    B -->|"нет"| C["Сначала требование и критерий приёмки"]:::neutral
    C --> D["Изменение в коде и контенте"]
    B -->|"да"| D
    D --> E["Проверка по критерию и сборка"]:::good
    E --> F["Строка в истории изменений, новая версия SRS"]:::good
    F --> A
```

Правило «сначала требование, потом изменение» не про порядок файлов: изменение формулируется словами до того, как становится кодом. Если сформулировать не удаётся — скорее всего, изменение не нужно или нужно другое. Иногда это новая FR, иногда правка существующей, иногда один критерий приёмки.

## Два случая, где рамка окупилась сразу

### Отложенная публикация

Серия из двенадцати статей выходит по расписанию, значит, лежит в репозитории заранее. Требование простое: статья с датой в будущем не существует для читателя. Следствий больше, чем слов:

- нужен шлюз, который отсекает страницу до сборки, а не прячет её фильтром в шаблоне;
- из шлюза само собой следует, что статья исчезает из индексов, лент и карты сайта;
- и главное — сайт на GitHub Pages пересобирается по push, поэтому без запуска по расписанию отложенная статья не появилась бы в свой день вообще.

Последний пункт я записал отдельным требованием. Начни я с кода — расписание всплыло бы через месяц, когда первая статья молча не вышла, и всплыло бы как загадка.

### Ссылка на ещё не вышедшую статью

Серия пишется заранее, и ссылаться на будущие части хочется сразу. Обычная ссылка на статью, которая выйдет позже, ломала сборку. Проверка ссылок при этом работала правильно — она и должна ругаться на неизвестный маршрут. Неправильной была ситуация.

Требование получилось такое: автор пишет обычную ссылку; пока цель не опубликована — остаётся только текст, в сборке с опубликованной целью та же разметка даёт рабочую ссылку без правки контента. Разбор показал, что это затрагивает загрузку модели: нужны два набора маршрутов — известные и опубликованные в этой сборке — и передача их в рендер без глобального состояния. Работы оказалось на день, но это был известный день, а не найденный в проде дефект.

## Песочница для SDD-фреймворков

Сайт оказался удобным полигоном для побочной задачи: посмотреть на известные SDD-фреймворки не в чужой статье, а в своём репозитории. Полный spec-driven цикл на одной реальной фиче я уже проходил в [отдельной серии](/ru/dev/blog/sdd-01-constitution-and-specs/) — от конституции проекта до отладки, — и здесь проверял уже не подход, а инструменты вокруг него. Проект маленький, цена ошибки — один неудачный коммит, а требования записаны, и есть с чем сверять чужие форматы.

Первый заход — SpecKit, набор соглашений и команд для работы по спецификациям.

Второй — OpenSpec. На нём я и остановился.

Оговорка, иначе получится реклама: ни один из этих инструментов не сделал проект управляемым. Управляемым его сделала спецификация, написанная до них. Фреймворки показали другое — дисциплину можно механизировать, а мои артефакты переживают смену инструмента, потому что это обычный Markdown в репозитории.

## Инструмент выбирают по зрелости, а не по хайпу

У персонального проекта неприятное свойство: инструмент живёт в нём дольше, чем внимание автора. Хайповая новинка требует обслуживания — обновлений, миграций, объяснений самому себе, зачем это здесь. Через год остаётся папка с конфигурацией и вопрос «что это вообще было».

Мой вывод после двух заходов: разница между фреймворками меньше разницы между «есть порядок» и «нет порядка». Инструмент определяет, где лежат артефакты и как они называются. Дисциплина определяет, появится ли артефакт вообще и будет ли он обновляться.

| Вопрос | Без дисциплины | С дисциплиной |
| --- | --- | --- |
| Почему изменение появилось | По коммиту не понять | Версия спецификации и требование |
| Что считается готовым | «Выглядит нормально» | Критерий приёмки |
| Где живёт решение | В переписке и в голове | В документе, у которого есть владелец |
| Что будет через год | Неизвестно | История изменений и матрица трассировки |

## Что рамка стоит и что даёт

Стоит она времени: строчка в документе, номер, иногда новый критерий приёмки. Это минуты, но потратить их нужно добровольно, и в момент, когда хочется просто поправить два шаблона, они кажутся лишними.

Даёт она проверки, которые нельзя забыть. Сборка сайта — не «сборка», а исполняемая часть спецификации: проверяются модель контента и полнота языковых ветвей, целостность словаря локализации, соответствие SEO-артефактов страницам, существование внутренних ссылок. Расхождение роняет сборку до деплоя, а не в момент, когда читатель открыл пустую страницу. Требование без проверки живёт хуже; требование с проверкой перестаёт быть обещанием.

## Что будет в серии дальше

Дальше в серии: модель «одна страница — один файл» и три языка в одном документе; отложенная публикация и расписание сборки; обложки из заголовка и меток; SEO-артефакты из тех же данных, что и страницы; одно облако меток для статей и проектов; непрерывная поставка на GitHub Pages; отдельный разбор того, как здесь живут OpenSpec и рабочие заметки автора. Статьи, которые ещё не вышли, упоминаю без ссылок: сайт не должен показывать ссылку на страницу, которой для читателя пока нет.

## Итог первой статьи

- Спецификация по фактическому состоянию дешевле и честнее придуманной: она описывает то, что существует, и сразу указывает на дефекты.
- Идентификаторы и история изменений заменяют память: версия спецификации в коммите объясняет решение без чтения кода.
- Спецификация работает как рамка, пока порядок обязателен: требование, изменение, проверка, строка в истории.
- Инструмент вторичен и выбирается по зрелости: фреймворк механизирует дисциплину, но не создаёт её.

<!-- lang:en -->

## Why the series starts without code

"Personal site" sounds like something you build in an evening: a template, an about page, a couple of links. Mine started that way and became a project with three languages, automatic publishing and its own consistency checks. Over twelve articles I will take it apart: the static site generator, the content model, scheduled publishing, covers, SEO artefacts, continuous delivery through GitHub Actions.

This is the first article of the series "A personal site on GitHub Pages: SDD, CD and other tricks". It starts not with code but with a document that appeared before the next line of code: {{SRS | Software Requirements Specification — the requirements document that states what the product must do and how it is verified}}. The thesis is short: a site is a project, and a project lives by requirements, not by its author's memory. Everything else is execution technique.

## The site I built before I understood it

First a business card. Then a blog. Then a second view of the site, for technical notes. Then the English version and Hebrew — and Hebrew is written right to left and breaks the layout at once if you do not think ahead. Every step made sense on its own; together they produced a system I could not answer simple questions about:

- which pages must exist and which merely fell out of a template;
- what counts as done for an article;
- why the language switcher lands on the wrong page when a translation is missing;
- which classes in the markup are alive and which are left over from the previous design.

The answers existed — in my head and partly in code I no longer remembered the reason for. That is the point where a personal project starts living longer than its author's memory.

## A spec written from facts, not from wishes

The usual order in {{SDD | spec-driven development — requirements first, code second}} is requirements first, code second. My code already existed. Writing a spec as if nothing existed is an exercise in imagination: it would describe the site I wanted, not the one that worked.

So the first document was not a spec but an audit of the actual state. The method is dull: an inventory of files, routes and dependencies; reading the generator configuration, templates and localisation data; building the project and checking the produced HTML; comparing actual behaviour with the expected one. The rule I kept for the spec as well: a defect is a defect only when confirmed by code or by a built page. No "it seems to me", no "it usually works that way".

What turned up at the time:

| What is wrong | How it shows |
| --- | --- |
| Publication dates on cards are empty or in the wrong format | The built HTML of the cards |
| The mobile menu does not open | A CSS class name out of sync between template and styles |
| An article's meta description ignores `excerpt` | The generic site text on every article |
| Accent colour contrast below WCAG AA | Light theme, contrast calculation |
| Part of the content is hidden with JavaScript off | Home page and blog index without JS |

Some of these defects I would not have seen by eye: the site looked fine until I started reading it closely, one route at a time.

## SRS 1.0: a document that stopped being scary to edit

Version 1.0 of 27 October 2026 grew straight out of that audit. The structure is ordinary, following IEEE 29148, but with one decision that turned out to matter most: every statement has a number.

Requirements are split into families, and the split is not decoration but a way of talking:

| Family | What it describes | How many identifiers |
| --- | --- | --- |
| FR | Functional requirement: what the site does | 111 |
| NFR | Non-functional requirement: speed, accessibility, build safety | 37 |
| DR | Data requirement: content file, localisation, tags | 20 |
| IR | Interface requirement: classes, states, keyboard | 10 |
| AC | Acceptance criterion that a change is accepted by | 22 |

The numbers are unique identifiers in the current document. Some are marked as cancelled: that is the normal life of requirements, not a mistake.

Numbers let you point at things: in a commit, in a script, in a conversation with yourself. The mobile menu does not open is a complaint. FR-42 fails at 375 pixels is a task with a criterion and an end.

The second half of the document is acceptance and the roadmap. The traceability matrix ties a requirement to an acceptance criterion and a stage; stages run from P0 to P3, each with a table task — requirements — exit criterion. A stage closes not when the list is done but when the exit criteria hold: P0 took the audit defects, P1 reliability and SEO, P2 quality and growth, P3 stayed on request.

## A version instead of memory

The spec lives with the project; as I write this it is version 1.24 dated 1 December 2026, twenty-five versions in a little over a month. Every history line says two things: what changed and which requirements it touched.

Here is one line, the one about scheduled publishing: an article dated in the future is not built and is absent from collections, indexes, feeds and the sitemap until its date arrives; the gate is `lib/published.js`; a scheduled build run also became necessary, otherwise the site would rebuild only on push; requirements FR-123 and FR-124, criterion AC-21 and a row in the traceability matrix were added.

And the same thing lands in the commit: `feat: hide scheduled and draft posts until they are published (SRS 1.17)`. Half a year later that subject line takes you back to the line in the document and tells you why the gate and the schedule exist.

The history is not meant to be read from top to bottom, and I will not retell it. It is needed point by point: you open the code, you do not understand why it is like that, you find the version, you read the line, you see the requirement.

## A frame, not a dogma

It is easy to get stuck to a document like this. Two extremes look alike and both are bad.

**Dogma.** The document does not change, the code does. A month later it describes a site that no longer exists. That is how you get a text everybody respects and nobody opens.

**Decor.** The document exists but lives apart: first you build it, then you tidy it up to match reality. Formally everything matches; in substance it is a report, not a requirement.

A frame is the third option: you may change anything, but in a particular order.

```mermaid
flowchart TD
    A["A task, a defect or an idea"]:::neutral --> B{"Is it already covered by a requirement?"}:::neutral
    B -->|"no"| C["Requirement and acceptance criterion first"]:::neutral
    C --> D["Change in code and content"]
    B -->|"yes"| D
    D --> E["Check against the criterion, then build"]:::good
    E --> F["History line, new SRS version"]:::good
    F --> A
```

The rule requirement first, change second is not about the order of files: a change is put into words before it becomes code. If you cannot put it into words, the change is probably unnecessary or a different one is needed. Sometimes it is a new FR, sometimes an edit to an existing one, sometimes a single acceptance criterion.

## Two cases where the frame paid off at once

### Scheduled publishing

A series of twelve articles goes out on a schedule, so it sits in the repository in advance. The requirement is simple: an article dated in the future does not exist for the reader. The consequences outnumbered the words:

- a gate is needed that cuts the page before the build rather than hiding it with a filter in a template;
- the gate implies by itself that the article disappears from indexes, feeds and the sitemap;
- and above all, a site on GitHub Pages rebuilds on push, so without a scheduled run a future article would never appear on its day at all.

I wrote the last point down as a separate requirement. Had I started with code, the schedule would have surfaced a month later when the first article silently failed to appear, and it would have surfaced as a mystery.

### A link to an article not yet out

The series is written in advance, and linking to future parts is tempting straight away. An ordinary link to an article that comes out later broke the build. The link check itself was right — it must complain about an unknown route. The situation was wrong.

The requirement came out like this: the author writes an ordinary link; while the target is unpublished only the text remains, and in a build where the target is published the same markup yields a working link without editing the content. The analysis showed this touches the content model load: two route sets are needed — the known ones and the ones actually published in this build — passed into the renderer without global state. It turned out to be a day of work, but a known day rather than a defect found in production.

## A sandbox for SDD frameworks

The site turned out to be a convenient proving ground for a side task: to look at well-known SDD frameworks not in somebody else's article but in my own repository. I had already been through a full spec-driven cycle on one real feature in [a separate series](/en/dev/blog/sdd-01-constitution-and-specs/) — from the project constitution to debugging — and here I was testing not the approach but the tools around it. The project is small, the cost of a mistake is one bad commit, the requirements are written down, and there is something to compare foreign formats against.

The first attempt was SpecKit, a set of conventions and commands for working by specifications.

The second was OpenSpec. That is where I stopped.

A caveat, otherwise this reads as an advert: neither tool made the project manageable. The spec, written before them, did that. The frameworks showed something else — discipline can be mechanised, and my artefacts survive a change of tool because they are ordinary Markdown in a repository.

## Tools are chosen by maturity, not by hype

A personal project has an unpleasant property: a tool lives in it longer than its author's attention. A hyped novelty demands maintenance — updates, migrations, explanations to yourself about why it is here. A year later what remains is a folder of configuration and the question of what it was all about.

After two attempts my conclusion is this: the difference between frameworks is smaller than the difference between having an order and having none. A tool decides where artefacts live and what they are called. Discipline decides whether an artefact appears at all and whether it gets updated.

| Question | Without discipline | With discipline |
| --- | --- | --- |
| Why the change appeared | Impossible to tell from the commit | A spec version and a requirement |
| What counts as done | It looks fine | An acceptance criterion |
| Where the decision lives | In a chat and in someone's head | In a document with an owner |
| What happens in a year | Unknown | A history and a traceability matrix |

## What the frame costs and what it gives

It costs time: a line in the document, a number, sometimes a new acceptance criterion. That is minutes, but you have to spend them voluntarily, and at the moment when you just want to fix two templates they feel unnecessary.

What it gives is checks that cannot be forgotten. The site build is not a build but the executable part of the spec: it checks the content model and the completeness of language branches, the integrity of the localisation dictionary, the match between SEO artefacts and pages, the existence of internal links. A mismatch fails the build before deployment, not at the moment a reader opens an empty page. A requirement without a check lives worse; a requirement with a check stops being a promise.

## What comes next in the series

Next in the series: the one page — one file model and three languages in one document; scheduled publishing and a scheduled build; covers generated from the title and tags; SEO artefacts produced from the same data as the pages; one tag cloud for articles and projects; continuous delivery to GitHub Pages; and a separate look at how OpenSpec and the author's working notes live here. Articles that have not come out yet I mention without links: the site should not show a link to a page the reader cannot open yet.

## What the first article leaves behind

- A spec written from the actual state is cheaper and more honest than an invented one: it describes what exists and points at defects straight away.
- Identifiers and a history replace memory: a spec version in a commit explains a decision without reading the code.
- A spec works as a frame as long as the order is mandatory: requirement, change, check, a line in the history.
- A tool is secondary and chosen by maturity: a framework mechanises discipline, it does not create it.

<!-- lang:he -->

## למה הסדרה מתחילה בלי קוד

"אתר אישי" נשמע כמו משהו שמרימים בערב אחד: תבנית, עמוד "עליי", כמה קישורים. האתר שלי התחיל בדיוק כך והפך לפרויקט עם שלוש שפות, פרסום אוטומטי ובדיקות עקביות משלו. בשתים עשרה כתבות אפרק אותו לגורמים: מחולל עמודים סטטיים, מודל התוכן, פרסום מתוזמן, כריכות, חפצי SEO ומשלוח רציף דרך GitHub Actions.

זה המאמר הראשון בסדרה "אתר אישי ב-GitHub Pages: SDD, CD ועוד כמה טריקים". הוא לא מתחיל בקוד אלא במסמך שנולד לפני שורת הקוד הבאה: {{SRS | Software Requirements Specification — מסמך הדרישות שמגדיר מה המוצר חייב לעשות ואיך מאמתים אותו}}. התזה קצרה: אתר הוא פרויקט, ופרויקט חי לפי דרישות ולא לפי הזיכרון של הכותב. כל השאר הוא טכניקה של ביצוע.

## האתר שבניתי לפני שהבנתי אותו

בהתחלה היה כרטיס ביקור. אחר כך בלוג. אחר כך מראה שני של האתר, לרשומות טכניות. אחר כך הגרסה האנגלית ועברית — ועברית נכתבת מימין לשמאל ושוברת את הפריסה מיד אם לא חושבים על זה מראש. כל צעד היה הגיוני בפני עצמו; יחד הם יצרו מערכת שלא יכולתי לענות עליה על שאלות פשוטות:

- אילו עמודים חייבים להתקיים ואילו פשוט יצאו מהתבנית;
- מה נחשב "גמור" לכתבה;
- למה מחליף השפה נוחת על העמוד הלא נכון כשאין תרגום;
- אילו מחלקות בסימון חיות ואילו נשארו מהגרסה הקודמת של העיצוב.

התשובות היו קיימות — בראש ובחלקו בקוד שכבר לא זכרתי למה הוא כזה. זו הנקודה שבה פרויקט אישי מתחיל לחיות יותר מהזיכרון של הכותב.

## מפרט לפי המצב בפועל, לא לפי החלום

הסדר המקובל ב-{{SDD | spec-driven development, פיתוח מתוך מפרט}} הוא קודם דרישות ואחר כך קוד. אצלי הקוד כבר היה קיים. לכתוב מפרט "כאילו כלום לא קיים" זה תרגיל בדמיון: הוא היה מתאר את האתר שרציתי, ולא את זה שעבד.

לכן המסמך הראשון הוא לא מפרט אלא ניתוח המצב בפועל. השיטה משעממת: ספירת קבצים, מסלולים ותלויות; קריאת הגדרות המחולל, התבניות ונתוני הלוקליזציה; בנייה ובדיקת ה-HTML שנוצר; השוואת ההתנהגות בפועל לזו המצופה. הכלל ששמרתי גם למפרט: תקלה נחשבת תקלה רק אם היא מאושרת בקוד או בעמוד שנבנה. לא "נדמה לי" ולא "בדרך כלל זה ככה".

מה נמצא אז:

| מה לא תקין | איך רואים את זה |
| --- | --- |
| תאריכי פרסום בכרטיסים ריקים או בפורמט שגוי | ה-HTML שנבנה של הכרטיסים |
| התפריט הנייד לא נפתח | שם מחלקת CSS לא מסונכרן בין התבנית לסגנונות |
| תיאור המטא של הכתבה מתעלם מ-`excerpt` | הטקסט הכללי של האתר בכל הכתבות |
| ניגודיות צבע ההדגשה נמוכה מ-WCAG AA | ערכת נושא בהירה, חישוב ניגודיות |
| חלק מהתוכן מוסתר ללא JavaScript | העמוד הראשי ומפתח הבלוג בלי JS |

חלק מהתקלות האלה לא הייתי רואה בעין: האתר נראה תקין עד שהתחלתי לקרוא אותו בתשומת לב, מסלול אחר מסלול.

## SRS 1.0: מסמך שהפסיק להיות מפחיד לערוך

גרסה 1.0 מ-27 באוקטובר 2026 צמחה ישירות מהניתוח הזה. המבנה רגיל, לפי IEEE 29148, אבל עם החלטה אחת שהתבררה כחשובה מכל: לכל קביעה יש מספר.

הדרישות מחולקות למשפחות, והחלוקה הזאת אינה קישוט אלא דרך לדבר:

| משפחה | מה היא מתארת | כמה מזהים |
| --- | --- | --- |
| FR | דרישה פונקציונלית: מה האתר עושה | 111 |
| NFR | דרישה לא-פונקציונלית: מהירות, נגישות, בטיחות הבנייה | 37 |
| DR | דרישה לנתונים: קובץ תוכן, לוקליזציה, תגיות | 20 |
| IR | דרישה לממשק: מחלקות, מצבים, מקלדת | 10 |
| AC | קריטריון קבלה שלפיו שינוי מתקבל | 22 |

המספרים הם מזהים ייחודיים במסמך הנוכחי. חלק מהם מסומן כמבוטל: אלה החיים הרגילים של דרישות, לא שגיאה.

המספרים מאפשרים להצביע: בקומיט, בסקריפט, בשיחה עם עצמי. "התפריט הנייד לא נפתח" היא תלונה. "FR-42 לא מתקיים ברוחב 375 פיקסלים" היא משימה שיש לה קריטריון וסוף.

המחצית השנייה של המסמך היא הקבלה ומפת הדרכים. מטריצת העקיבות קושרת דרישה לקריטריון קבלה ולשלב; השלבים הולכים מ-P0 עד P3, ולכל אחד טבלה "משימה — דרישות — קריטריון יציאה". שלב נסגר לא כשהרשימה מוכנה אלא כשקריטריוני היציאה מתקיימים: P0 לקח את תקלות הניתוח, P1 את האמינות וה-SEO, P2 את האיכות והפיתוח, ו-P3 נשאר "לפי בקשה".

## גרסה במקום זיכרון

המפרט חי יחד עם הפרויקט; ברגע שאני כותב את זה זו גרסה 1.24 מ-1 בדצמבר 2026, עשרים וחמש גרסאות במעט יותר מחודש. כל שורה בהיסטוריית השינויים אומרת שני דברים: מה השתנה ואילו דרישות זה נגע בהן.

כך נראית שורה אחת, זו שמוקדשת לפרסום מתוזמן: כתבה עם תאריך בעתיד לא נבנית ואינה מופיעה באוספים, במפתחים, בפידים ובמפת האתר עד לתאריך שלה; השער הוא `lib/published.js`; בדרך התברר שצריך גם הרצת בנייה מתוזמנת, אחרת האתר היה נבנה מחדש רק ב-push; נוספו דרישות FR-123 ו-FR-124, קריטריון AC-21 ושורה במטריצת העקיבות.

ואותו דבר נוחת בקומיט: `feat: hide scheduled and draft posts until they are published (SRS 1.17)`. כעבור חצי שנה הכותרת הזאת מחזירה אותך לשורה במסמך ומסבירה למה קיימים השער והתזמון.

אין צורך לקרוא את ההיסטוריה ברצף, וגם לא אחזור עליה כאן. היא נחוצה נקודתית: פתחת את הקוד — לא הבנת למה כך — מצאת את הגרסה — קראת את השורה — ראית את הדרישה.

## מסגרת, לא דוגמה

קל להידבק למסמך כזה. שני קצוות נראים דומים ושניהם גרועים.

**דוגמה.** המסמך לא משתנה, הקוד משתנה. כעבור חודש הוא מתאר אתר שכבר לא קיים. כך נולד טקסט שכולם מכבדים ואף אחד לא פותח.

**קישוט.** המסמך קיים אבל חי בנפרד: קודם עשיתי, אחר כך "סידרתי" אותו לפי המציאות. פורמלית הכול תואם; מהותית זה דוח, לא דרישה.

מסגרת היא האפשרות השלישית: מותר לשנות הכול, אבל בסדר מסוים.

```mermaid
flowchart TD
    A["משימה, תקלה או רעיון"]:::neutral --> B{"זה כבר מתואר בדרישה?"}:::neutral
    B -->|"לא"| C["קודם דרישה וקריטריון קבלה"]:::neutral
    C --> D["שינוי בקוד ובתוכן"]
    B -->|"כן"| D
    D --> E["בדיקה לפי הקריטריון והבנייה"]:::good
    E --> F["שורה בהיסטוריה, גרסת SRS חדשה"]:::good
    F --> A
```

הכלל "קודם דרישה, אחר כך שינוי" אינו על סדר הקבצים: שינוי מנוסח במילים לפני שהוא הופך לקוד. אם לא מצליחים לנסח אותו — סביר שהשינוי לא נחוץ או שנחוץ אחר. לפעמים זו FR חדשה, לפעמים תיקון של קיימת, לפעמים קריטריון קבלה אחד.

## שני מקרים שבהם המסגרת השתלמה מיד

### פרסום מתוזמן

סדרה של שתים עשרה כתבות יוצאת לפי לוח זמנים, כלומר היא נמצאת במאגר מראש. הדרישה פשוטה: כתבה עם תאריך בעתיד לא קיימת בשביל הקורא. התוצאות התבררו כרבות מהמילים:

- צריך שער שחותך את העמוד לפני הבנייה ולא מסתיר אותו במסנן בתבנית;
- מהשער נובע מעצמו שהכתבה נעלמת ממפתחים, מפידים וממפת האתר;
- והעיקר — אתר ב-GitHub Pages נבנה מחדש ב-push, ולכן בלי הרצה מתוזמנת כתבה עתידית לא הייתה מופיעה ביום שלה בכלל.

את הנקודה האחרונה רשמתי כדרישה נפרדת. אילו התחלתי בקוד, התזמון היה עולה כעבור חודש, כשהכתבה הראשונה לא מופיעה בשקט, והיה עולה כתעלומה.

### קישור לכתבה שטרם יצאה

הסדרה נכתבת מראש, ורוצים לקשר לחלקים עתידיים מיד. קישור רגיל לכתבה שתיצא מאוחר יותר שבר את הבנייה. בדיקת הקישורים עצמה עבדה נכון — היא אמורה להתלונן על מסלול לא ידוע. המצב היה לא נכון.

הדרישה יצאה כך: הכותב כותב קישור רגיל; כל עוד היעד לא פורסם — נשאר רק הטקסט, ובבנייה שבה היעד פורסם אותו סימון נותן קישור עובד בלי לערוך את התוכן. הניתוח הראה שזה נוגע בטעינת מודל התוכן: צריך שני סטים של מסלולים — הידועים ואלה שבאמת פורסמו בבנייה הזאת — והעברה שלהם לרינדור בלי מצב גלובלי. התברר כיום עבודה, אבל יום ידוע ולא תקלה שנמצאה בפרודקשן.

## ארגז חול לפריימוורקים של SDD

האתר התברר כמגרש ניסויים נוח למשימה צדדית: להסתכל על פריימוורקים מוכרים של SDD לא במאמר של מישהו אחר אלא במאגר שלי. מחזור spec-driven מלא על פיצ'ר אמיתי אחד כבר עברתי ב[סדרה נפרדת](/he/dev/blog/sdd-01-constitution-and-specs/) — מחוקת הפרויקט ועד דיבאג — וכאן בדקתי לא את הגישה אלא את הכלים סביבה. הפרויקט קטן, מחיר טעות הוא קומיט אחד לא מוצלח, הדרישות כתובות ויש מול מה להשוות פורמטים זרים.

הניסיון הראשון — SpecKit, סט של מוסכמות ופקודות לעבודה לפי מפרטים.

השני — OpenSpec. בו עצרתי.

הסתייגות, אחרת זה ייראה כמו פרסומת: אף אחד מהכלים לא הפך את הפרויקט לניהולי. המפרט, שנכתב לפניהם, עשה את זה. הפריימוורקים הראו משהו אחר — אפשר למכן משמעת, והחפצים שלי שורדים החלפת כלי כי הם סתם Markdown במאגר.

## כלי נבחר לפי בגרות, לא לפי הייפ

לפרויקט אישי יש תכונה לא נעימה: כלי חי בו יותר מהקשב של הכותב. חידוש אופנתי דורש תחזוקה — עדכונים, מיגרציות, הסברים לעצמי למה זה כאן. כעבור שנה נשארת תיקייה של הגדרות והשאלה מה זה בכלל היה.

המסקנה שלי אחרי שני ניסיונות: ההבדל בין פריימוורקים קטן מההבדל בין "יש סדר" ל"אין סדר". הכלי קובע איפה החפצים חיים ואיך הם נקראים. המשמעת קובעת אם חפץ ייווצר בכלל ואם יתעדכן.

| שאלה | בלי משמעת | עם משמעת |
| --- | --- | --- |
| למה השינוי הופיע | אי אפשר להבין מהקומיט | גרסת מפרט ודרישה |
| מה נחשב גמור | "נראה נורמלי" | קריטריון קבלה |
| איפה חי הפתרון | בצ'אט ובראש | במסמך שיש לו בעלים |
| מה יהיה בעוד שנה | לא ידוע | היסטוריה ומטריצת עקיבות |

## מה המסגרת עולה ומה היא נותנת

היא עולה זמן: שורה במסמך, מספר, לפעמים קריטריון קבלה חדש. אלה דקות, אבל צריך להשקיע אותן מרצון, וברגע שרוצים רק לתקן שתי תבניות הן נראות מיותרות.

מה שהיא נותנת אלה בדיקות שאי אפשר לשכוח. בניית האתר היא לא "בנייה" אלא החלק הניתן להרצה של המפרט: נבדקים מודל התוכן והשלמות של ענפי השפה, שלמות מילון הלוקליזציה, התאמת חפצי ה-SEO לעמודים, וקיום הקישורים הפנימיים. אי-התאמה מפילה את הבנייה לפני הפריסה, ולא ברגע שקורא פתח עמוד ריק. דרישה בלי בדיקה חיה פחות טוב; דרישה עם בדיקה מפסיקה להיות הבטחה.

## מה הלאה בסדרה

בהמשך הסדרה: מודל "עמוד אחד — קובץ אחד" ושלוש שפות במסמך אחד; פרסום מתוזמן ובנייה מתוזמנת; כריכות מהכותרת ומהתגיות; חפצי SEO מאותם נתונים שמהם נבנים העמודים; ענן תגיות אחד לכתבות ולפרויקטים; משלוח רציף ל-GitHub Pages; וסקירה נפרדת של איך חיים כאן OpenSpec ורשומות העבודה של הכותב. כתבות שטרם יצאו אני מזכיר בלי קישורים: האתר לא צריך להראות קישור לעמוד שהקורא עדיין לא יכול לפתוח.

## מה נשאר אחרי המאמר הראשון

- מפרט לפי המצב בפועל זול וכנה יותר ממפרט מומצא: הוא מתאר את מה שקיים ומצביע מיד על תקלות.
- מזהים והיסטוריה מחליפים זיכרון: גרסת מפרט בקומיט מסבירה החלטה בלי לקרוא קוד.
- מפרט עובד כמסגרת כל עוד הסדר חובה: דרישה, שינוי, בדיקה, שורה בהיסטוריה.
- הכלי משני ונבחר לפי בגרות: פריימוורק ממכן משמעת, הוא לא יוצר אותה.
