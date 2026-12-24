---
slug: site-12-what-id-do-differently
view: dev
date: 2027-02-25
draft: true
tags: ["process", "spec-driven-dev"]
series: site-build
part: 12
translations:
  ru:
    title: "Что бы я сделал иначе: цена решений и архив версий"
    excerpt: "Двенадцатая статья серии: что окупилось, что оказалось переусложнением и что осталось долгом — и почему архив прошлых версий убеждает лучше аргументов."
  en:
    title: "What I would do differently: the price of decisions and the archive of versions"
    excerpt: "Twelfth article of the series: what paid off, what turned out to be over-engineering and what remains debt — and why an archive of past versions convinces better than arguments."
  he:
    title: "מה הייתי עושה אחרת: המחיר של החלטות וארכיון הגרסאות"
    excerpt: "המאמר השנים־עשר בסדרה: מה השתלם, מה התברר כהסתבכות יתר ומה נשאר חוב — ולמה ארכיון של גרסאות קודמות משכנע יותר מטיעונים."
---

<!-- lang:ru -->

## Двенадцатая статья вместо вывода

Это последняя статья серии «Персональный сайт на GitHub Pages: SDD, CD и прочие лайфхаки». Одиннадцать предыдущих разбирали по одному решению: спецификация как рамка, два вида на одном контенте, три языка, модель «одна страница — один файл», метки вместо категорий, шлюз публикации, сборка, которая падает раньше читателя, SEO из одного источника, обложки из данных, ссылки на ещё не вышедшие статьи, агент в редакционном процессе. Каждая отвечала на вопрос «как это устроено». Эта отвечает на другой: что я знаю теперь, чего не знал, когда начинал.

Речь не о том, как надо делать сайты. Мой сайт — журнал решений с ценниками, и ценники местами оказались крупнее, чем я готов был признать.

## Счёт, которого не было в начале

Каждое решение стоило не столько, сколько выглядело в момент принятия: первая строка цены приятна, остальные проявляются через месяц.

| Решение | Что оно потянуло за собой |
| --- | --- |
| Два вида сайта | Dev-партиалы, второй макет, две ветви строк интерфейса с запретом читать чужую, заглушки двенадцати старых адресов на трёх языках |
| Три языка | Три ветви в каждом контент-файле, отдельные проверки паритета, RTL-разметка и три обложки на каждую статью |
| Одна страница — один файл | Парсер модели контента `lib/content.js` и валидация, которая выполняется до генератора |
| Отложенная публикация | Шлюз `lib/published.js`, запуск сборки по расписанию в `deploy.yml` и чистка `_site` перед сборкой |
| Обложки из данных | Генератор SVG, рендерер PNG на сборке и по три исходника на каждую статью |
| Проверки контента и SEO | Две программы почти на пятьсот строк, которые тоже нужно поддерживать |

Ни одна строка в этой таблице не была ошибкой: цена приходит не от глупости, а от связности — каждое решение тянет следующее.

Сроки: первый коммит сайта — 29 марта 2026, первая версия SRS — 27 октября, последний коммит — 8 декабря. Восемь с половиной месяцев, из которых полтора — спецификация.

```mermaid
mindmap
  root(("Итог серии"))
    "Окупилось"
      "Опыт работы в SDD-фреймворке"
      "Проверки видят ошибку до читателя"
      "Номер требования объясняет решение"
      "Один контент-файл вместо трёх"
      "Словарь ключей держит интерфейс"
    "Осталось долгом"
      "Линтеры и тесты"
      "Lighthouse CI"
      "Зависимости и Actions"
      "Поиск, CMS, аналитика"
```

## Где окупилось

Проверки окупились раньше всего. Вид «Разработчик» переименован в «Инженер» ещё в ноябре, а спустя месяцы в подписях меток dev-вида нашлось старое имя — ровно то расхождение, которое глазами не поймать: страница собирается, просто с чужой подписью. Теперь на это есть проверка (FR-135), и она падает до деплоя, а не после письма читателя.

Номера требований окупились позже и тише. Через полгода после решения никто не помнит, почему шлюз публикации стоит на чтении файла, а не на фильтре коллекций. Открываешь требование, видишь причину и не трогаешь то, что кажется избыточным. Это дешевле любого комментария в коде, потому что комментарий описывает «как», а требование — «зачем».

Контент-файл окупился арифметикой. Сто шестьдесят два файла статей и девять файлов проектов свелись к пятидесяти четырём и трём: одна правка поля — даты, меток, статуса — больше не требует трёх правок в трёх языках. Ошибка «поправил в русском, забыл в иврите» перестала существовать как класс.

Словарь ключей окупился на переименованиях. Подпись вида живёт в одном месте, и правка меняет её везде: в шапке, в переключателе, в подписи для скринридера. Когда строки были разложены по шаблонам, переименование означало поиск по репозиторию и надежду.

И всё же главный результат серии — не сайт. Проверялась работа в выбранном SDD-фреймворке: можно ли вести реальный проект по требованиям, проверкам и версиям спецификации. Сайт был поводом, а не целью; всё перечисленное выше — побочный продукт этого опыта, полезный, но не то, что проверялось.

## Три языка и два вида: цена, которую видно на третьем

Два вида и три языка — самые дорогие решения проекта, и дорогие они не в момент внедрения, а в сопровождении.

Три языка означают, что каждая новая сущность существует трижды: заголовок, описание в границах сорока — двухсот символов, тело, обложка. Паритет ключей проверяется программно, но сама работа не исчезает: перевод — это не копирование, а второй текст. Иврит добавляет направление письма, и любая новая вёрстка проверяется ещё и справа налево.

Два вида означают, что оформление и строки интерфейса нельзя писать «вообще»: у списка статей есть обычная и dev-версия, у подписей — две ветви, и проверка запрещает dev-шаблону читать строку «Лидера». Запрет полезный, но это ещё одно правило, которое нужно помнить.

## Где я переусложнил: обложки

Если назвать одно решение, которое я переусложнил, это обложки. Идея была простая: не рисовать картинку руками, а вывести её из заголовка, даты и меток. Снаружи это одна команда; внутри — генератор SVG, рендерер PNG на сборке и по три исходника на каждую статью.

Способ выбрал не я: решение, как рисовать обложки, я отдал агенту. Переусложнение здесь — не про технику, а про границу делегирования: делегируешь решение — делегируешь и его цену.

Оговорка, без которой вывод будет неверным: обложки нужны для SEO. Превью ссылки человек видит раньше текста, и без картинки страница выглядит хуже, чем есть. Поэтому это не лишняя работа, а решение с ценой: картинка, которая обязана быть, но сделана дороже, чем требует задача.

## Спецификация без проверок деградирует

В [первой статье серии](/ru/blog/dev/site-01-spec-before-code/) я написал, что требование с проверкой перестаёт быть обещанием. Год спустя я добавил бы к этому только одно: проверка — вторая реализация того же правила, и это не бесплатно.

Правило «описание статьи от сорока до двухсот символов» записано дважды: словами в спецификации и кодом в валидаторе. Вторая запись стоит строк кода и требует, чтобы её меняли вместе с первой; заметных поломок не было, но правила меняются редко. Правило, которое живёт только словами, держится на честном слове автора; правило с проверкой — на сборке. Пока проверки нет, требование деградирует — не потому, что кто-то его нарушает, а потому, что его просто перестают замечать.

## Отложенная публикация — обещание, а не кнопка

Серия из двенадцати статей выходит по датам, и все двенадцать лежат в репозитории заранее. Требование звучит как техническое: статья с датой в будущем не существует для читателя. Но по сути это обещание читателю, что двадцать пятого февраля здесь будет текст.

```mermaid
flowchart TD
    A["Автор ставит дату в будущем"]:::neutral --> B["Шлюз отсекает страницу до сборки"]:::good
    B --> C{"Сборка запускается в день даты?"}:::neutral
    C -->|"да, по расписанию"| D["Страница появляется сама"]:::good
    C -->|"нет, только по push"| E["Обещание не выполнено: статья не вышла"]:::bad
```

Отсюда два следствия. Первое: без запуска по расписанию GitHub Pages пересобирает сайт только по push, и отложенная статья не появится в свой день вообще. Второе: предпросмотр пишет будущие и черновые страницы в тот же `_site`, поэтому перед каждой сборкой каталог нужно чистить — иначе страница, которой для читателя нет, переживёт следующую сборку. Обе вещи появились не из требования, а из его цены.

Дата в плане серии — тоже обещание, и проверяется оно не сборкой, а календарём. Даты в плане менялись, но не из-за неготовых текстов: переносы были ради более правильного расписания публикаций. Обещание в таком случае не отменяется — оно пересчитывается заранее.

## Что осталось долгом

Второй этап дорожной карты — линтеры, форматирование, тесты, Lighthouse CI, Dependabot и закрепление Actions по SHA — не закрыт. Третий — поиск, CMS, аналитика без cookies и комментарии — помечен «по запросу».

| Что не сделано | Чем это оборачивается сейчас |
| --- | --- |
| Тесты и линтеры | Стиль кода держится привычкой, а не проверкой |
| Lighthouse CI | Проверяются руками по чек-листу готовности |
| Dependabot и закрепление Actions | Не обновляются сами и не закреплены |
| Поиск, CMS, аналитика, комментарии | Markdown вместо редактора, метрик посещения нет |

Часть дефектов из анализа закрыта в первом этапе: даты, мобильное меню, мета-описание, контраст, контент без JavaScript; отсутствие тестов и линтеров из того же списка осталось.

## Что бы я сделал иначе

Большую часть решений я бы принял снова: спецификация с номерами требований, проверки в сборке, один контент-файл на страницу, два вида и три языка — не эксперименты, а вещи, которые экономят время каждый день.

Иначе — только обложки, и дело не в технике. Способ я не выбирал: отдал выбор агенту и получил генератор, рендерер и три исходника на статью. При повторении я бы сначала решил, сколько стоит обложка, и только потом отдавал выбор — цена в этом случае осталась бы в рамке, а не выяснилась по факту.

## Серия прошла тот же путь

Серия из двенадцати статей — тоже проект, и у неё те же механики. План лежит в `articles/site-build/README.md`: идентификаторы, даты выхода, источник фактов для каждой статьи. Черновики пишутся в отдельных ветках работы и не попадают в репозиторий, пока не подтверждены; там, где нужен факт, а не оценка, он берётся из кода или коммитов.

Даты выхода — то же обещание, что и у отложенной публикации. Ссылки на ещё не вышедшие статьи пишутся обычной разметкой и до дня выхода остаются текстом. Три языка есть и у серии: каждая статья существует в трёх ветвях.

## Архив: решения видны только в сравнении

Спорить о решениях удобнее, когда видно, что было до них. В репозитории лежат снимки прошлых версий сайта — с `noindex`, вне карты сайта и лент, ссылки на них есть только в статьях:

- [март 2026](/archive/2026-03-portfolio/) — статические страницы, где переводы, секции и статьи собирает клиентский `app.js`; без JavaScript от главной остаётся пустая страница, поэтому версия сохранена скриншотами;
- [апрель 2026](/archive/2026-04-eleventy/) — первая сборка на Eleventy: тот же дизайн, но HTML собирается заранее;
- [октябрь 2026, светлая визитка](/archive/2026-10-support-desk/) — «Max Zia — Technical Support Manager», один блог на все темы;
- [первая версия с двумя видами](/archive/2026-10-two-views/) — главная «Лидера» после разделения;
- [она же, сторона «Инженера»](/archive/2026-10-two-views/dev/) — тёмная консольная схема.

Сравнение говорит то, чего не скажет аргумент: в марте сайт без JavaScript был пустым, в апреле тот же дизайн уже собирался на сборке, в октябре появился второй вход. Вкладка инженерного вида в снимке подписана «Developer» — тогда вид назывался так. Это не небрежность архива, а его смысл: снимок показывает решение таким, каким оно было принято, а не подчищенным под сегодняшние подписи.

## Итоги серии

- Главный результат серии — функционал в выбранном SDD-фреймворке, а не сайт: сайт был поводом проверить, что проект живёт по требованиям, проверкам и версиям спецификации.
- Два вида и три языка стоят дороже, чем кажется: каждое решение тянет за собой партиалы, ветви строк, проверки и обложки.
- Спецификация без проверок деградирует молча: правило, которое живёт только словами, перестают замечать.
- Номера требований — самый дешёвый способ объяснить решение через полгода, дешевле комментариев и разговоров.
- Один контент-файл на страницу убрал сто восемь файлов-копий и целый класс ошибок «поправил не везде».
- Словарь ключей не даёт интерфейсу разъезжаться: правка подписи вида меняет её во всех местах сразу.
- Отложенная публикация — обязательство перед читателем, а не кнопка; расписание сборки и чистка `_site` — часть этого обязательства.
- Обложки — единственное, что я сделал бы иначе: они нужны для SEO, но способ выбирал не я.
- Второй этап дорожной карты не закрыт: линтеры, тесты, Lighthouse CI и закрепление зависимостей остаются долгом.
- Архив версий доказывает решения лучше аргументов: разница между мартом и сегодняшним днём видна на двух скриншотах.

<!-- lang:en -->

## The twelfth article instead of a conclusion

This is the last article of the series "A personal site on GitHub Pages: SDD, CD and other tricks". The eleven before it each took one decision apart: the spec as a frame, two views on one body of content, three languages, the "one page — one file" model, tags instead of categories, the publication gate, a build that fails before the reader does, SEO from a single source, covers from data, links to articles that are not out yet, the agent in the editorial process. Each answered the question "how does it work". This one answers a different question: what I know now that I did not know when I started.

It is not about how sites should be built. My site is a decision log with price tags, and in places the price tags turned out larger than I was ready to admit.

## The bill that was not there at the start

Every decision cost less than it looked at the moment it was made: the first line of the price is pleasant, the rest show up a month later.

| Decision | What it dragged in |
| --- | --- |
| Two site views | Dev partials, a second layout, two branches of interface strings with a ban on reading the other one, stubs for twelve old addresses in three languages |
| Three languages | Three branches in every content file, separate parity checks, RTL markup and three covers per article |
| One page — one file | The content-model parser `lib/content.js` and validation that runs before the generator |
| Deferred publication | The `lib/published.js` gate, a scheduled build run in `deploy.yml` and cleaning `_site` before the build |
| Covers from data | An SVG generator, a PNG renderer at build time and three source files per article |
| Content and SEO checks | Two programs of almost five hundred lines that also have to be maintained |

Not one row of this table was a mistake: the price comes not from foolishness but from coupling — every decision pulls in the next one.

Timeline: the site's first commit was on 29 March 2026, the first version of the SRS on 27 October, the last commit on 8 December. Eight and a half months, of which one and a half were the spec.

```mermaid
mindmap
  root(("Series summary"))
    "Paid off"
      "Hands-on experience with an SDD framework"
      "Checks see the error before the reader"
      "A requirement number explains the decision"
      "One content file instead of three"
      "The key dictionary holds the interface together"
    "Remains debt"
      "Linters and tests"
      "Lighthouse CI"
      "Dependencies and Actions"
      "Search, CMS, analytics"
```

## What paid off

The checks paid off first. The "Developer" view was renamed to "Engineer" back in November, and months later the old name turned up in the tag labels of the dev view — exactly the kind of discrepancy the eye cannot catch: the page builds, it just carries someone else's label. There is now a check for it (FR-135), and it fails before deploy rather than after a letter from a reader.

Requirement numbers paid off later and more quietly. Half a year after a decision, nobody remembers why the publication gate reads the file instead of filtering collections. You open the requirement, see the reason and leave alone what looks redundant. That is cheaper than any comment in the code, because a comment describes "how" and a requirement describes "why".

The content file paid off in arithmetic. A hundred and sixty-two article files and nine project files shrank to fifty-four and three: one change to a field — date, tags, status — no longer takes three edits in three languages. The mistake "fixed it in Russian, forgot Hebrew" stopped existing as a class.

The key dictionary paid off on renames. The label of a view lives in one place, and changing it changes it everywhere: in the header, in the switcher, in the screen-reader label. When strings were scattered across templates, a rename meant searching the repository and hoping.

And yet the main result of the series is not the site. What was being tested was working in the chosen SDD framework: can a real project be run on requirements, checks and spec versions. The site was a pretext, not the goal; everything listed above is a by-product of that experience — useful, but not what was being tested.

## Three languages and two views: a price you see on the third day

Two views and three languages are the most expensive decisions of the project, and they are expensive not at the moment of introduction but in upkeep.

Three languages mean every new entity exists three times: the title, the description within forty to two hundred characters, the body, the cover. Key parity is checked by a program, but the work itself does not go away: a translation is not a copy but a second text. Hebrew adds the writing direction, and any new layout is checked right-to-left as well.

Two views mean that styling and interface strings cannot be written "in general": the article list has a regular and a dev version, strings have two branches, and a check forbids a dev template from reading a "Leader" string. The ban is useful, but it is one more rule to remember.

## Where I over-engineered: covers

If I had to name one decision I over-engineered, it is the covers. The idea was simple: do not draw a picture by hand, derive it from the title, the date and the tags. From the outside it is one command; inside it is an SVG generator, a PNG renderer at build time and three source files per article.

I did not choose the method: the decision how to draw covers I handed to the agent. The over-engineering here is not about technique but about the boundary of delegation: delegate a decision and you delegate its price too.

A caveat without which the conclusion would be wrong: covers are needed for SEO. A person sees the link preview before the text, and without a picture a page looks worse than it is. So this is not wasted work but a decision with a price: a picture that has to exist, made at greater cost than the task demands.

## A spec without checks degrades

In [the first article of the series](/en/blog/dev/site-01-spec-before-code/) I wrote that a requirement with a check stops being a promise. A year later I would add only one thing: a check is a second implementation of the same rule, and it is not free.

The rule "an article description is forty to two hundred characters" is written twice: in words in the spec and in code in the validator. The second record costs lines of code and has to be changed together with the first; there were no noticeable breakages, but the rules change rarely. A rule that lives only in words rests on the author's word of honor; a rule with a check rests on the build. While there is no check, the requirement degrades — not because someone breaks it, but because it simply stops being noticed.

## Deferred publication is a promise, not a button

The series of twelve articles comes out on dates, and all twelve sit in the repository in advance. The requirement sounds technical: an article dated in the future does not exist for the reader. But in essence it is a promise to the reader that on the twenty-fifth of February there will be a text here.

```mermaid
flowchart TD
    A["The author sets a future date"]:::neutral --> B["The gate cuts the page off before the build"]:::good
    B --> C{"Does a build run on the date?"}:::neutral
    C -->|"yes, on schedule"| D["The page appears by itself"]:::good
    C -->|"no, only on push"| E["Promise broken: the article did not come out"]:::bad
```

Two consequences follow. First: without a scheduled run, GitHub Pages rebuilds the site only on push, and a deferred article will not appear on its day at all. Second: preview writes future and draft pages into the same `_site`, so the directory has to be cleaned before every build — otherwise a page that does not exist for the reader survives the next build. Both things came not from the requirement but from its price.

A date in the series plan is a promise too, and it is checked not by the build but by the calendar. Dates in the plan did change, but not because texts were not ready: the moves were made for a better publication schedule. In that case the promise is not canceled — it is recalculated in advance.

## What remains debt

The second stage of the roadmap — linters, formatting, tests, Lighthouse CI, Dependabot and pinning Actions by SHA — is not closed. The third — search, a CMS, analytics without cookies and comments — is marked "on request".

| What is not done | What it turns into now |
| --- | --- |
| Tests and linters | Code style is held up by habit, not by a check |
| Lighthouse CI | Checked by hand against a readiness checklist |
| Dependabot and pinning Actions | They do not update themselves and are not pinned |
| Search, CMS, analytics, comments | Markdown instead of an editor, no visit metrics |

Part of the defects from the audit was closed in the first stage: dates, the mobile menu, the meta description, contrast, content without JavaScript; the absence of tests and linters from the same list remains.

## What I would do differently

Most decisions I would make again: a spec with requirement numbers, checks in the build, one content file per page, two views and three languages — not experiments but things that save time every day.

Differently — only the covers, and it is not about technique. I did not choose the method: I handed the choice to the agent and got a generator, a renderer and three source files per article. Next time I would first decide how much a cover is worth and only then hand over the choice — the price would stay within a frame rather than turn up after the fact.

## The series followed the same path

A series of twelve articles is also a project, and it has the same mechanics. The plan lives in `articles/site-build/README.md`: identifiers, release dates, the source of facts for each article. Drafts are written in separate work branches and do not reach the repository until confirmed; where a fact is needed rather than an opinion, it is taken from the code or commits.

Release dates are the same promise as in deferred publication. Links to articles that are not out yet are written as ordinary markup and stay text until the release day. The series has three languages too: every article exists in three branches.

## The archive: decisions are visible only in comparison

It is easier to argue about decisions when you can see what came before them. The repository holds snapshots of past versions of the site — with `noindex`, outside the sitemap and the feeds, and linked only from articles:

- [March 2026](/archive/2026-03-portfolio/) — static pages where translations, sections and articles are assembled by the client-side `app.js`; without JavaScript the home page is empty, so this version is preserved as screenshots;
- [April 2026](/archive/2026-04-eleventy/) — the first build on Eleventy: the same design, but the HTML is built in advance;
- [October 2026, the light business card](/archive/2026-10-support-desk/) — "Max Zia — Technical Support Manager", one blog for all topics;
- [the first version with two views](/archive/2026-10-two-views/) — the "Leader" home page after the split;
- [the same, the "Engineer" side](/archive/2026-10-two-views/dev/) — the dark console scheme.

The comparison says what an argument will not: in March the site without JavaScript was empty, in April the same design was already built at build time, in October a second entrance appeared. The tab of the engineer view in the snapshot is labeled "Developer" — that is what the view was called then. This is not carelessness in the archive but its point: a snapshot shows a decision as it was made, not polished to match today's labels.

## Series summary

- The main result of the series is hands-on work in the chosen SDD framework, not the site: the site was a pretext to check that a project can live on requirements, checks and spec versions.
- Two views and three languages cost more than they seem to: every decision pulls in partials, string branches, checks and covers.
- A spec without checks degrades silently: a rule that lives only in words stops being noticed.
- Requirement numbers are the cheapest way to explain a decision half a year later, cheaper than comments and conversations.
- One content file per page removed a hundred and eight copy files and a whole class of "fixed it, but not everywhere" mistakes.
- The key dictionary keeps the interface from drifting apart: changing a view's label changes it in every place at once.
- Deferred publication is an obligation to the reader, not a button; the build schedule and cleaning `_site` are part of that obligation.
- Covers are the only thing I would do differently: they are needed for SEO, but I was not the one who chose the method.
- The second stage of the roadmap is not closed: linters, tests, Lighthouse CI and pinning dependencies remain debt.
- The archive of versions proves decisions better than arguments: the difference between March and today is visible in two screenshots.

<!-- lang:he -->

## המאמר השנים־עשר במקום מסקנה

זה המאמר האחרון בסדרה «אתר אישי ב־GitHub Pages: ‏SDD, ‏CD וטריקים נוספים». אחד־עשר המאמרים שקדמו לו פירקו כל אחד החלטה אחת: מפרט כמסגרת, שתי תצוגות על תוכן אחד, שלוש שפות, המודל «עמוד אחד — קובץ אחד», תגיות במקום קטגוריות, שער הפרסום, בנייה שנכשלת לפני הקורא, SEO ממקור יחיד, עטיפות מנתונים, קישורים למאמרים שעוד לא יצאו, הסוכן בתהליך העריכה. כל אחד ענה על השאלה «איך זה בנוי». המאמר הזה עונה על שאלה אחרת: מה אני יודע עכשיו ולא ידעתי כשהתחלתי.

זה לא עניין של איך צריך לבנות אתרים. האתר שלי הוא יומן החלטות עם תגי מחיר, ותגי המחיר התבררו במקומות מסוימים כגדולים ממה שהייתי מוכן להודות.

## החשבון שלא היה בהתחלה

כל החלטה עלתה פחות ממה שנראתה ברגע שהתקבלה: השורה הראשונה של המחיר נעימה, והשאר מתגלות כעבור חודש.

| החלטה | מה היא גררה אחריה |
| --- | --- |
| שתי תצוגות של האתר | partials של dev, מבנה שני, שני ענפי מחרוזות ממשק עם איסור לקרוא את הענף הזר, תחליפים לשתים־עשרה כתובות ישנות בשלוש שפות |
| שלוש שפות | שלושה ענפים בכל קובץ תוכן, בדיקות שוויון נפרדות, סימון RTL ושלוש עטיפות לכל מאמר |
| עמוד אחד — קובץ אחד | מנתח מודל התוכן `lib/content.js` ואימות שרץ לפני המחולל |
| פרסום נדחה | השער `lib/published.js`, הרצת בנייה לפי לוח זמנים ב־`deploy.yml` וניקוי `_site` לפני הבנייה |
| עטיפות מנתונים | מחולל SVG, מרנדר PNG בזמן הבנייה ושלושה קבצי מקור לכל מאמר |
| בדיקות תוכן ו־SEO | שתי תוכניות של כמעט חמש מאות שורות, שגם אותן צריך לתחזק |

אף שורה בטבלה הזאת לא הייתה טעות: המחיר בא לא מטפשות אלא מקישוריות — כל החלטה גוררת את הבאה.

לוח זמנים: הקומיט הראשון של האתר — 29 במרץ 2026, הגרסה הראשונה של ה־SRS — 27 באוקטובר, הקומיט האחרון — 8 בדצמבר. שמונה חודשים וחצי, מהם חודש וחצי של מפרט.

```mermaid
mindmap
  root(("סיכום הסדרה"))
    "השתלם"
      "ניסיון עבודה במסגרת SDD"
      "הבדיקות רואות שגיאה לפני הקורא"
      "מספר דרישה מסביר את ההחלטה"
      "קובץ תוכן אחד במקום שלושה"
      "מילון המפתחות מחזיק את הממשק"
    "נשאר חוב"
      "לינטרים ובדיקות"
      "Lighthouse CI"
      "תלויות ו־Actions"
      "חיפוש, CMS, אנליטיקה"
```

## איפה זה השתלם

הבדיקות השתלמו ראשונות. התצוגה «מפתח» שונתה ל«מהנדס» כבר בנובמבר, וחודשים אחר כך נמצא השם הישן בתוויות התגיות של תצוגת ה־dev — בדיוק הפער שהעין לא תופסת: העמוד נבנה, רק עם תווית זרה. עכשיו יש לכך בדיקה (FR-135), והיא נכשלת לפני הפריסה ולא אחרי מכתב מקורא.

מספרי הדרישות השתלמו מאוחר יותר ובשקט. חצי שנה אחרי ההחלטה אף אחד לא זוכר למה שער הפרסום נשען על קריאת הקובץ ולא על סינון אוספים. פותחים את הדרישה, רואים את הסיבה ולא נוגעים במה שנראה מיותר. זה זול מכל הערה בקוד, כי הערה מתארת «איך» ודרישה מתארת «למה».

קובץ התוכן השתלם בחשבון. מאה שישים ושניים קבצי מאמרים ותשעה קבצי פרויקטים הצטמצמו לחמישים וארבעה ושלושה: תיקון של שדה אחד — תאריך, תגיות, סטטוס — כבר לא דורש שלושה תיקונים בשלוש שפות. השגיאה «תיקנתי ברוסית, שכחתי בעברית» חדלה להתקיים כסוג.

מילון המפתחות השתלם בשינויי שם. תווית של תצוגה חיה במקום אחד, והתיקון משנה אותה בכל מקום: בכותרת, במחליף, בתווית לקורא מסך. כשהמחרוזות היו פזורות בתבניות, שינוי שם היה חיפוש במאגר ותקווה.

ועם זאת התוצאה העיקרית של הסדרה היא לא האתר. מה שנבדק היה העבודה במסגרת ה־SDD שנבחרה: האם אפשר לנהל פרויקט אמיתי לפי דרישות, בדיקות וגרסאות מפרט. האתר היה סיבה ולא מטרה; כל מה שנמנה למעלה הוא תוצר לוואי של הניסיון הזה, שימושי, אבל לא מה שנבדק.

## שלוש שפות ושתי תצוגות: מחיר שנראה ביום השלישי

שתי תצוגות ושלוש שפות הן ההחלטות היקרות ביותר בפרויקט, והן יקרות לא ברגע ההטמעה אלא בתחזוקה.

שלוש שפות פירושן שכל ישות חדשה קיימת שלוש פעמים: כותרת, תיאור בגבולות ארבעים עד מאתיים תווים, גוף, עטיפה. שוויון המפתחות נבדק בתוכנה, אבל העבודה עצמה לא נעלמת: תרגום הוא לא העתקה אלא טקסט שני. עברית מוסיפה את כיוון הכתיבה, וכל פריסה חדשה נבדקת גם מימין לשמאל.

שתי תצוגות פירושן שאי אפשר לכתוב עיצוב ומחרוזות ממשק «סתם»: ברשימת המאמרים יש גרסה רגילה וגרסת dev, למחרוזות יש שני ענפים, והבדיקה אוסרת על תבנית dev לקרוא מחרוזת של «מנהל תמיכה». האיסור שימושי, אבל זה עוד כלל שצריך לזכור.

## איפה הסתבכתי יותר מדי: עטיפות

אם לנקוב בהחלטה אחת שהסתבכתי בה יותר מדי, אלה העטיפות. הרעיון היה פשוט: לא לצייר תמונה ביד אלא לגזור אותה מהכותרת, מהתאריך ומהתגיות. מבחוץ זו פקודה אחת; מבפנים — מחולל SVG, מרנדר PNG בזמן הבנייה ושלושה קבצי מקור לכל מאמר.

את השיטה לא בחרתי אני: את ההחלטה איך לצייר עטיפות מסרתי לסוכן. ההסתבכות כאן אינה עניין של טכניקה אלא של גבול האצלת הסמכות: מאציל החלטה — מאציל גם את מחירה.

הסתייגות שבלעדיה המסקנה תהיה שגויה: עטיפות נחוצות ל־SEO. את תצוגת הקישור אדם רואה לפני הטקסט, ובלי תמונה העמוד נראה גרוע ממה שהוא. לכן זו לא עבודה מיותרת אלא החלטה עם מחיר: תמונה שחייבת להיות, אך נעשתה ביוקר יותר ממה שהמשימה דורשת.

## מפרט בלי בדיקות מידרדר

ב[מאמר הראשון בסדרה](/he/blog/dev/site-01-spec-before-code/) כתבתי שדרישה עם בדיקה חדלה להיות הבטחה. שנה אחר כך הייתי מוסיף לכך רק דבר אחד: בדיקה היא מימוש שני של אותו כלל, וזה לא בחינם.

הכלל «תיאור מאמר באורך ארבעים עד מאתיים תווים» כתוב פעמיים: במילים במפרט ובקוד במאמת. הרשומה השנייה עולה שורות קוד ודורשת לשנות אותה יחד עם הראשונה; תקלות בולטות לא היו, אבל הכללים משתנים לעיתים רחוקות. כלל שחי רק במילים נשען על דברו של הכותב; כלל עם בדיקה נשען על הבנייה. כל עוד אין בדיקה, הדרישה מידרדרת — לא כי מישהו מפר אותה, אלא כי פשוט חדלים להבחין בה.

## פרסום נדחה הוא הבטחה, לא כפתור

סדרה של שנים־עשר מאמרים יוצאת לפי תאריכים, ושנים־עשר המאמרים מונחים במאגר מראש. הדרישה נשמעת טכנית: מאמר עם תאריך עתידי לא קיים עבור הקורא. אבל בעצם זו הבטחה לקורא שב־25 בפברואר יהיה כאן טקסט.

```mermaid
flowchart TD
    A["הכותב קובע תאריך עתידי"]:::neutral --> B["השער חותך את העמוד לפני הבנייה"]:::good
    B --> C{"האם הבנייה רצה ביום התאריך?"}:::neutral
    C -->|"כן, לפי לוח זמנים"| D["העמוד מופיע מעצמו"]:::good
    C -->|"לא, רק ב-push"| E["ההבטחה לא קויימה: המאמר לא יצא"]:::bad
```

מכאן שתי השלכות. הראשונה: בלי הרצה לפי לוח זמנים GitHub Pages בונה את האתר מחדש רק ב־push, ומאמר נדחה לא יופיע ביומו בכלל. השנייה: התצוגה המקדימה כותבת עמודים עתידיים וטיוטות לאותו `_site`, ולכן לפני כל בנייה צריך לנקות את התיקייה — אחרת עמוד שאינו קיים עבור הקורא ישרוד את הבנייה הבאה. שני הדברים נולדו לא מהדרישה אלא ממחירה.

תאריך בתוכנית הסדרה הוא גם הבטחה, והיא נבדקת לא בבנייה אלא בלוח השנה. התאריכים בתוכנית אכן השתנו, אבל לא בגלל טקסטים שלא היו מוכנים: ההזזות נעשו למען לוח פרסומים נכון יותר. במקרה כזה ההבטחה לא מתבטלת — היא מחושבת מחדש מראש.

## מה נשאר חוב

השלב השני במפת הדרכים — לינטרים, עיצוב קוד, בדיקות, Lighthouse CI, ‏Dependabot ונעילת Actions לפי SHA — לא נסגר. השלישי — חיפוש, CMS, אנליטיקה בלי עוגיות ותגובות — מסומן «לפי בקשה».

| מה לא נעשה | במה זה מתבטא עכשיו |
| --- | --- |
| בדיקות ולינטרים | סגנון הקוד נשמר מהרגל, לא מבדיקה |
| Lighthouse CI | נבדק ביד לפי רשימת מוכנות |
| Dependabot ונעילת Actions | לא מתעדכנים מעצמם ולא נעולים |
| חיפוש, CMS, אנליטיקה, תגובות | Markdown במקום עורך, אין מדדי ביקור |

חלק מהליקויים מהניתוח נסגר בשלב הראשון: תאריכים, תפריט נייד, תיאור מטא, ניגודיות, תוכן בלי JavaScript; היעדר הבדיקות והלינטרים מאותה רשימה נשאר.

## מה הייתי עושה אחרת

את רוב ההחלטות הייתי מקבל שוב: מפרט עם מספרי דרישות, בדיקות בבנייה, קובץ תוכן אחד לעמוד, שתי תצוגות ושלוש שפות — לא ניסויים אלא דברים שחוסכים זמן בכל יום.

אחרת — רק העטיפות, והעניין אינו הטכניקה. את השיטה לא בחרתי: מסרתי את הבחירה לסוכן וקיבלתי מחולל, מרנדר ושלושה קבצי מקור למאמר. בפעם הבאה הייתי מחליט קודם כמה שווה עטיפה, ורק אחר כך מוסר את הבחירה — המחיר היה נשאר במסגרת ולא מתגלה בדיעבד.

## הסדרה עברה את אותה דרך

סדרה של שנים־עשר מאמרים היא גם פרויקט, ויש לה אותם מנגנונים. התוכנית נמצאת ב־`articles/site-build/README.md`: מזהים, תאריכי יציאה, מקור העובדות לכל מאמר. טיוטות נכתבות בענפי עבודה נפרדים ולא מגיעות למאגר עד שאושרו; היכן שדרושה עובדה ולא הערכה, היא נלקחת מהקוד או מהקומיטים.

תאריכי היציאה הם אותה הבטחה כמו בפרסום נדחה. קישורים למאמרים שעוד לא יצאו נכתבים בסימון רגיל ועד יום היציאה נשארים טקסט. גם לסדרה יש שלוש שפות: כל מאמר קיים בשלושה ענפים.

## הארכיון: החלטות נראות רק בהשוואה

קל יותר להתווכח על החלטות כשרואים מה היה לפניהן. במאגר מונחים צילומים של גרסאות קודמות של האתר — עם `noindex`, מחוץ למפת האתר ולפידים, וקישורים אליהם יש רק במאמרים:

- [מרץ 2026](/archive/2026-03-portfolio/) — עמודים סטטיים שבהם התרגומים, המדורים והמאמרים מורכבים על ידי `app.js` בצד הלקוח; בלי JavaScript נשאר מהעמוד הראשי עמוד ריק, ולכן הגרסה נשמרה כצילומי מסך;
- [אפריל 2026](/archive/2026-04-eleventy/) — הבנייה הראשונה על Eleventy: אותו עיצוב, אבל ה־HTML נבנה מראש;
- [אוקטובר 2026, כרטיס הביקור הבהיר](/archive/2026-10-support-desk/) — «Max Zia — Technical Support Manager», בלוג אחד לכל הנושאים;
- [הגרסה הראשונה עם שתי תצוגות](/archive/2026-10-two-views/) — העמוד הראשי של «מנהל תמיכה» אחרי הפיצול;
- [אותה גרסה, צד «מהנדס»](/archive/2026-10-two-views/dev/) — ערכת הקונסולה הכהה.

ההשוואה אומרת מה שטיעון לא יגיד: במרץ האתר בלי JavaScript היה ריק, באפריל אותו עיצוב כבר נבנה בזמן הבנייה, באוקטובר הופיעה כניסה שנייה. הלשונית של תצוגת המהנדס בצילום מסומנת «Developer» — כך נקראה התצוגה אז. זו לא רשלנות של הארכיון אלא משמעותו: צילום מראה החלטה כפי שהתקבלה, ולא מצוחצחת בהתאם לתוויות של היום.

## סיכום הסדרה

- התוצאה העיקרית של הסדרה היא עבודה במסגרת SDD שנבחרה, ולא האתר: האתר היה סיבה לבדוק שפרויקט יכול לחיות לפי דרישות, בדיקות וגרסאות מפרט.
- שתי תצוגות ושלוש שפות עולות יותר ממה שנראה: כל החלטה גוררת partials, ענפי מחרוזות, בדיקות ועטיפות.
- מפרט בלי בדיקות מידרדר בשקט: כלל שחי רק במילים חדלים להבחין בו.
- מספרי דרישות הם הדרך הזולה ביותר להסביר החלטה כעבור חצי שנה, זולה מהערות ומשיחות.
- קובץ תוכן אחד לעמוד הסיר מאה ושמונה קבצי העתק וסוג שלם של שגיאות «תיקנתי לא בכל מקום».
- מילון המפתחות מונע מהממשק להתפזר: תיקון תווית של תצוגה משנה אותה בכל המקומות בבת אחת.
- פרסום נדחה הוא התחייבות כלפי הקורא, לא כפתור; לוח זמנים לבנייה וניקוי `_site` הם חלק מההתחייבות הזאת.
- העטיפות הן הדבר היחיד שהייתי עושה אחרת: הן נחוצות ל־SEO, אבל את השיטה לא בחרתי אני.
- השלב השני במפת הדרכים לא נסגר: לינטרים, בדיקות, Lighthouse CI ונעילת תלויות נשארים חוב.
- ארכיון הגרסאות מוכיח החלטות טוב יותר מטיעונים: ההבדל בין מרץ להיום נראה בשני צילומי מסך.
