---
slug: site-04-one-page-one-file
view: dev
date: 2027-01-24
draft: true
tags: ["eleventy", "automation"]
series: site-build
part: 4
translations:
  ru:
    title: "Одна страница — один файл: как инфраструктура выбрала модель контента"
    excerpt: "GitHub Pages не оставил сервера и базы: единственное состояние сайта — репозиторий. Отсюда модель «одна страница — один файл» и проверки, которые падают до деплоя."
  en:
    title: "One page, one file: how the infrastructure chose the content model"
    excerpt: "GitHub Pages left no server and no database: the only state of the site is the repository. Hence the one-page-one-file model and checks that fail before deploy."
  he:
    title: "עמוד אחד — קובץ אחד: איך התשתית בחרה את מודל התוכן"
    excerpt: "GitHub Pages לא השאיר שרת ומסד נתונים: המצב היחיד של האתר הוא המאגר. מכאן המודל «עמוד אחד — קובץ אחד» ובדיקות שנופלות לפני הפריסה."
---

<!-- lang:ru -->

## Хостинг выбрал половину решений

В третьей статье серии речь шла о трёх языках в одном документе. Здесь — о том, как этот документ вообще устроен, но начинать придётся не с него, а с хостинга. Модель контента я не выбирал из соображений вкуса. Её выбрала инфраструктура, и это, пожалуй, лучшее, что с ней случилось: у каждого решения есть причина, которую можно назвать вслух.

Хотелось конкретного: статического хостинга без сервера. Вариантов было два — GitHub Pages и GitLab Pages, и они почти одинаковы. Я взял GitHub Pages из-за более развитой интеграции с IDE и потому, что в сообществе он популярнее: чужие примеры, готовые конфигурации, ответы на вопросы находятся быстрее. Решение не пересматривалось: этот хостинг меня устраивает полностью.

Что это значит на практике: сайт — набор файлов, которые сборка кладёт в артефакт публикации. Ни сервера, ни базы, ни серверной сессии, ни кэша, который надо инвалидировать. {{Состояние | данные, которые система помнит между запросами; на статическом хостинге их негде хранить}} сайта — целиком репозиторий.

Это легко прочитать как ограничение. Мне оно выгодно: история правок, ревью и откат достаются бесплатно. Git здесь не «система контроля версий рядом с проектом», а единственное место, где проект существует.

## Следствия, которые стали требованиями

Из «нет сервера, нет базы, есть только репозиторий» вывелись следствия, и они стали моделью контента — не как замысел, а как вывод.

```mermaid
flowchart TD
    A["GitHub Pages: нет сервера и нет базы"]:::neutral --> B["Единственное состояние — репозиторий"]:::neutral
    B --> C["Всё, что нужно странице, лежит в файле"]:::neutral
    C --> D["Общее поле существует один раз"]:::good
    D --> E["Расхождение между языками невыразимо"]:::good
```

| Свойство инфраструктуры | Что из него следует для контента |
| --- | --- |
| Нет базы данных | Данные страницы читаются один раз, на сборке, из файла в репозитории |
| Сборка идёт по push, а не по запросу читателя | Ошибку в данных видно до деплоя — если её ловить на сборке |
| Единственный источник — Git | Правка это коммит, поэтому дублированное поле — будущий конфликт, который никто не заметит |
| Нет административной панели | Схема полей живёт в коде и в документации, а не в формах ввода |

## До перехода: три файла на одну страницу

Раньше страница была тремя файлами: `src/ru/posts/<slug>.md`, `src/en/posts/<slug>.md`, `src/he/posts/<slug>.md`. Пятьдесят четыре статьи давали сто шестьдесят два файла, три проекта — девять. Каждая языковая версия была отдельной записью, и сборка считала их независимыми страницами.

Проблема была не в количестве файлов. Проблема была в том, что у общего поля не было дома.

| Поле | Где жило | Что было бы при правке |
| --- | --- | --- |
| Дата публикации | В трёх файлах | Забыл одну ветвь — статья вышла бы в разные дни на разных языках |
| Метки | В трёх файлах | Слово в одной ветви, синоним в другой — облако меток разъехалось бы |
| Статус проекта | В трёх файлах | Бейдж «в работе» на двух языках и «готово» на третьем, и не заметит этого никто |
| `slug` и адрес | В трёх файлах | Адрес одного языка и имя файла разошлись бы — 404 ровно у одного читателя |

Заметных поломок у меня не было, и это довод, а не возражение. Речь не про аварию, которую надо было починить: три копии общего поля — сам класс ошибки, который ждёт своего момента. При чтении расхождение не видно: открываешь один файл, он выглядит правильным, а разница набирается между файлами. Обнаружилось бы это на собранной странице, то есть у читателя.

## Один файл: метаданные один раз, языки внутри

После перехода страница — один файл `content/{posts,projects}/<slug>.md`. Внутри три части, и у каждой своя роль.

```markdown
---
slug: container-image-consistency
view: dev
date: 2025-11-24
tags: ["containers", "ci-cd"]
translations:
  ru: { title: "…", excerpt: "…" }
  en: { title: "…", excerpt: "…" }
  he: { title: "…", excerpt: "…" }
---
<!-- lang:ru --> …
<!-- lang:en --> …
<!-- lang:he --> …
```

- **Метаданные** во {{front matter | блок метаданных в начале контент-файла, между двумя строками из трёх дефисов}} — то, что одинаково для всех языков: `slug`, `view`, `date`, `tags`, а для проекта ещё `order`, `icon` и необязательный `status`. Необязательные `draft` и `updated` тоже здесь.
- **Куст `translations`** — переводимые сущности: `title`, `excerpt`, при необходимости `description` и `points`.
- **Тело** — три раздела Markdown, каждый открывается маркером `<!-- lang:ru -->`, `<!-- lang:en -->` или `<!-- lang:he -->`.

Что стало невозможным: поле, у которого три разных значения. Дата, метки и статус существуют ровно один раз, поэтому правка общего поля — одна правка, а не три, и не «три, из которых одну забудут».

Языковые ветви остались обязательными: отсутствие ветви в `translations` или в теле — ошибка сборки, а не молчаливый пропуск. Единым стал не текст — три языковых раздела это три версии текста, — а то, что вокруг него.

Файлов стало пятьдесят четыре статьи и три проекта вместо ста шестидесяти двух и девяти: сто восемь копий статей и шесть проектных исчезли. Сейчас файлов больше — серия добавляет по одному с каждой статьёй, — но соотношение прежнее.

## Модель — это код, а не соглашение

Однажды решив, что файл первичен, я получил место, куда можно убрать всё производное. Поля `layout` и `permalink` в контенте не пишутся вообще.

```mermaid
flowchart TD
    A["content/posts/site-04-one-page-one-file.md"]:::neutral --> B["lib/content.js: разбор и проверки"]:::neutral
    B --> C["Модель: по странице на каждый язык"]:::neutral
    C --> D["src/content-page.njk"]:::neutral
    C --> E["Коллекции: posts_язык, projects_язык, tagPages_язык_вид"]:::neutral
    D --> F["HTML трёх языков и нужного вида"]:::good
    E --> G["Индекс блога, главная, страницы меток, ленты, sitemap"]:::good
```

{{Маршрут | адрес страницы на сайте, например `/ru/dev/blog/moya-statya/`}} собирает `lib/content.js` из вида и `slug`: в словаре `VIEW_DIRS` виду «Лидер» соответствует пустая строка, виду «Инженер» — `dev/`. Макет выбирает `src/content-page.11tydata.js` из вида и типа записи. Подробнее — во [второй статье серии](/ru/blog/dev/site-02-two-views-one-content/); здесь важен итог: раз вид и адрес выводятся из одного поля, страница с видом «Лидер» и адресом «Инженера» невыразима. Не «запрещена проверкой», а именно невыразима — для неё нет записи.

Страницы пишет один шаблон `src/content-page.njk`: он один раз обходит модель контента, и каждая запись модели — это одна страница одного языка. Коллекции `posts_<lang>`, `projects_<lang>` и `tagPages_<lang>_<view>` собираются из той же модели. Ни один список страниц не перечислен руками, поэтому новая статья не требует правки шаблонов, а переименование вида не требует правки контента.

В {{Eleventy | генератор статических сайтов: превращает шаблоны и данные в готовые HTML-файлы на сборке, без сервера}} модель уже не «данные для шаблонов», а маленькая программа с входом (каталог `content`), выходом и проверками. В этом и отличие от прежнего устройства: соглашение «держи три файла в трёх каталогах» жило в голове, а теперь живёт в коде, где его можно выполнить.

## Проверки, которые дешевле ревью

Проверки запускаются до Eleventy, до первой записи в каталог сборки. Модель отвергает:

- неизвестное поле метаданных — так ловится опечатка вроде `tag:` вместо `tags:`;
- отсутствующую, лишнюю или повторяющуюся языковую ветвь — и в `translations`, и в теле;
- `slug`, который не совпадает с именем файла или не соответствует шаблону `[a-z0-9-]+`;
- метку, которой нет в словаре, и число меток вне диапазона от одной до трёх;
- `excerpt` короче сорока или длиннее двухсот символов;
- повтор `order` у проектов и неверный `status`;
- отсутствующую или неразбираемую дату у статьи.

Сообщение называет файл и поле: сборка падает на моей машине, а не выдаёт читателю страницу без даты.

Там же, в модели, применяется шлюз публикации — при чтении файла, а не фильтром в шаблоне. Поэтому у отложенной статьи нет ни страницы, ни записи в коллекциях: она не попадает ни в индекс блога, ни на главную, ни на страницы меток, ни в ленты, ни в карту сайта. Подробнее — в шестой статье серии.

## Что модель стоит

Цена есть.

**У модели появился свой код.** Раньше контент был просто файлами, которые читает Eleventy. Теперь есть парсер, валидаторы и сообщения об ошибках, и этот код надо поддерживать: он трогает все страницы сразу, поэтому ошибка в нём заметнее, чем ошибка в одном файле.

**Редактор обязан помнить схему полей.** Нет формы, которая подскажет список допустимых ключей; есть документация, примеры и падение сборки с текстом ошибки. Для меня это приемлемо — я и есть редактор, — но это настоящий барьер для человека со стороны.

Взамен исчез целый класс дефектов, а не отдельные дефекты: расхождение между языками по общему полю больше не «надо не забыть», его негде записать. Побочно стало возможно проверять контент как данные, а не как текст, — отсюда проверка меток по словарю, длины `excerpt` и шлюз публикации.

## Что остаётся после четвёртой статьи

- Хостинг без сервера и базы — не фон, а причина: единственное состояние сайта лежит в репозитории, поэтому данные страницы читаются из файла на сборке.
- Модель «одна страница — один файл» отвечает не на аварию, а на класс поломок: у общего поля не было дома, и оно существовало в трёх копиях.
- Метаданные пишутся один раз, языковые ветви обязательны, а адрес и макет выводятся из `view` и `slug` — расхождение между видом и адресом невыразимо.
- Цена — свой код модели и обязанность помнить схему полей; выигрыш — сто восемь файлов-копий и класс ошибок, которого больше нет.

<!-- lang:en -->

## The hosting made half the decisions

The third article in the series was about three languages in one document. This one is about how that document is put together, but I have to start not with it but with the hosting. I did not choose the content model out of taste. The infrastructure chose it, and that is perhaps the best thing about it: every decision has a reason that can be named out loud.

I wanted something specific: static hosting with no server. There were two options, GitHub Pages and GitLab Pages, and they are almost identical. I took GitHub Pages for its richer IDE integration and because it is more popular in the community: other people's examples, ready-made configurations and answers to questions turn up faster. The decision was never revisited: this hosting suits me completely.

In practice it means this: the site is a set of files that the build puts into a publication artifact. No server, no database, no server-side session, no cache to invalidate. The {{state | the data a system remembers between requests; on static hosting there is nowhere to keep it}} of the site is the repository, entirely.

It is easy to read this as a limitation. To me it is an advantage: edit history, review and rollback come for free. Git here is not "a version control system next to the project" but the single place where the project exists.

## Consequences that became requirements

From "no server, no database, only a repository" a set of consequences followed, and they became the content model — not as a plan, but as a conclusion.

```mermaid
flowchart TD
    A["GitHub Pages: no server and no database"]:::neutral --> B["The only state is the repository"]:::neutral
    B --> C["Everything a page needs lives in its file"]:::neutral
    C --> D["A shared field exists exactly once"]:::good
    D --> E["A mismatch between languages cannot be expressed"]:::good
```

| Property of the infrastructure | What it implies for content |
| --- | --- |
| No database | Page data is read once, at build time, from a file in the repository |
| The build runs on push, not on a reader's request | An error in the data is visible before deploy — if it is caught at build time |
| The only source is Git | An edit is a commit, so a duplicated field is a future conflict that nobody will notice |
| No admin panel | The field schema lives in code and documentation, not in input forms |

## Before the move: three files per page

A page used to be three files: `src/ru/posts/<slug>.md`, `src/en/posts/<slug>.md`, `src/he/posts/<slug>.md`. Fifty-four articles made a hundred and sixty-two files, three projects made nine. Each language version was a separate entry, and the build treated them as independent pages.

The problem was not the number of files. The problem was that a shared field had no home.

| Field | Where it lived | What would happen on an edit |
| --- | --- | --- |
| Publication date | In three files | Forget one branch and the article would come out on different days in different languages |
| Tags | In three files | A word in one branch, a synonym in another — the tag cloud would drift apart |
| Project status | In three files | An "in progress" badge in two languages and "done" in the third, and nobody would notice |
| `slug` and address | In three files | One language's address and the file name would diverge — a 404 for exactly one reader |

I had no noticeable breakages, and that is an argument, not an objection. This is not about an accident that had to be fixed: three copies of a shared field are the class of error itself, waiting for its moment. The mismatch is invisible when reading: you open one file and it looks right, while the difference builds up between the files. It would have shown up on the built page, that is, in front of the reader.

## One file: metadata once, languages inside

After the move a page is a single file, `content/{posts,projects}/<slug>.md`. It has three parts, and each has its own role.

```markdown
---
slug: container-image-consistency
view: dev
date: 2025-11-24
tags: ["containers", "ci-cd"]
translations:
  ru: { title: "…", excerpt: "…" }
  en: { title: "…", excerpt: "…" }
  he: { title: "…", excerpt: "…" }
---
<!-- lang:ru --> …
<!-- lang:en --> …
<!-- lang:he --> …
```

- **Metadata** in the {{front matter | the block of metadata at the top of a content file, between two lines of three dashes}} — what is the same for all languages: `slug`, `view`, `date`, `tags`, and for a project also `order`, `icon` and the optional `status`. The optional `draft` and `updated` live here too.
- **The `translations` branch** — the translatable entities: `title`, `excerpt`, and, where needed, `description` and `points`.
- **The body** — three Markdown sections, each opened by the marker `<!-- lang:ru -->`, `<!-- lang:en -->` or `<!-- lang:he -->`.

What became impossible: a field with three different values. The date, tags and status exist exactly once, so editing a shared field is one edit, not three, and not "three, one of which will be forgotten".

The language branches stayed mandatory: a missing branch in `translations` or in the body is a build error, not a silent skip. What became single is not the text — three language sections are three versions of the text — but everything around it.

There are now fifty-four articles and three projects in files instead of a hundred and sixty-two and nine: a hundred and eight article copies and six project copies are gone. There are more files today — the series adds one with each article — but the ratio is the same.

## The model is code, not a convention

Once I had decided that the file is primary, I had a place where everything derived could be put away. The `layout` and `permalink` fields are not written in content at all.

```mermaid
flowchart TD
    A["content/posts/site-04-one-page-one-file.md"]:::neutral --> B["lib/content.js: parsing and checks"]:::neutral
    B --> C["Model: one page per language"]:::neutral
    C --> D["src/content-page.njk"]:::neutral
    C --> E["Collections: posts_lang, projects_lang, tagPages_lang_view"]:::neutral
    D --> F["HTML in three languages and the right view"]:::good
    E --> G["Blog index, home page, tag pages, feeds, sitemap"]:::good
```

The {{route | the address of a page on the site, for example `/en/dev/blog/my-article/`}} is assembled by `lib/content.js` from the view and the `slug`: in the `VIEW_DIRS` map the "Leader" view corresponds to an empty string and the "Engineer" view to `dev/`. The layout is chosen by `src/content-page.11tydata.js` from the view and the entry type. More in [the second article of the series](/en/blog/dev/site-02-two-views-one-content/); what matters here is the outcome: since the view and the address are derived from one field, a page with the "Leader" view and an "Engineer" address cannot be expressed. Not "forbidden by a check" but genuinely inexpressible — there is no entry for it.

The pages are written by a single template, `src/content-page.njk`: it walks the content model once, and every entry of the model is one page in one language. The collections `posts_<lang>`, `projects_<lang>` and `tagPages_<lang>_<view>` are built from the same model. No list of pages is spelled out by hand, so a new article requires no template edits, and renaming a view requires no content edits.

In {{Eleventy | a static site generator: turns templates and data into ready HTML files at build time, without a server}} the model is no longer "data for templates" but a small program with an input (the `content` directory), an output and checks. That is the difference from the old arrangement: the convention "keep three files in three directories" lived in my head, and now it lives in code, where it can be executed.

## Checks that are cheaper than review

The checks run before Eleventy, before anything is written to the build directory. The model rejects:

- an unknown metadata field — this is how a typo like `tag:` instead of `tags:` is caught;
- a missing, extra or duplicated language branch — both in `translations` and in the body;
- a `slug` that does not match the file name or the `[a-z0-9-]+` pattern;
- a tag that is not in the dictionary, and a tag count outside the range of one to three;
- an `excerpt` shorter than forty or longer than two hundred characters;
- a repeated `order` for projects and an invalid `status`;
- a missing or unparseable date on an article.

The message names the file and the field: the build fails on my machine instead of serving the reader a page with no date.

The publication gate is applied in the same place, in the model — when the file is read, not by a filter in a template. That is why a deferred article has neither a page nor an entry in the collections: it does not reach the blog index, the home page, the tag pages, the feeds or the sitemap. More in the sixth article of the series.

## What the model costs

There is a cost.

**The model has code of its own now.** Content used to be just files that Eleventy reads. Now there is a parser, validators and error messages, and that code has to be maintained: it touches every page at once, so a mistake in it is more visible than a mistake in a single file.

**The editor has to remember the field schema.** There is no form to suggest the list of allowed keys; there is documentation, examples and a build that fails with an error message. That is acceptable for me — I am the editor — but it is a real barrier for an outsider.

In return a whole class of defects is gone, not individual defects: a mismatch between languages in a shared field is no longer "something to remember not to do", there is nowhere to write it. As a side effect, content can be checked as data rather than as text — hence the check of tags against the dictionary, of `excerpt` length and the publication gate.

## What remains after the fourth article

- Hosting with no server and no database is not background but the reason: the only state of the site lives in the repository, so page data is read from a file at build time.
- The "one page, one file" model answers not an accident but a class of breakages: a shared field had no home and existed in three copies.
- Metadata is written once, language branches are mandatory, and the address and layout are derived from `view` and `slug` — a mismatch between the view and the address cannot be expressed.
- The cost is the model's own code and the duty to remember the field schema; the gain is a hundred and eight fewer copy files and a class of errors that no longer exists.

<!-- lang:he -->

## האחסון קבע חצי מההחלטות

המאמר השלישי בסדרה עסק בשלוש שפות במסמך אחד. כאן נדבר על איך המסמך הזה בנוי, אבל צריך להתחיל לא ממנו אלא מהאחסון. את מודל התוכן לא בחרתי מתוך טעם. התשתית בחרה אותו, וזה כנראה הדבר הכי טוב שקרה לו: לכל החלטה יש סיבה שאפשר לומר בקול.

רציתי משהו מוחשי: אחסון סטטי בלי שרת. היו שתי אפשרויות, GitHub Pages ו-GitLab Pages, והן כמעט זהות. בחרתי ב-GitHub Pages בגלל האינטגרציה העשירה יותר עם סביבות פיתוח, ובגלל שהוא פופולרי יותר בקהילה: דוגמאות של אחרים, הגדרות מוכנות ותשובות לשאלות נמצאות מהר יותר. ההחלטה לא נבחנה מחדש: האחסון הזה מתאים לי לגמרי.

בפועל זה אומר: האתר הוא קבוצת קבצים שהבנייה מניחה בארטיפקט הפרסום. אין שרת, אין מסד נתונים, אין סשן בצד השרת ואין מטמון שצריך לבטל. {{מצב | הנתונים שמערכת זוכרת בין בקשות; באחסון סטטי אין איפה לשמור אותם}} האתר הוא המאגר כולו.

קל לקרוא את זה כמגבלה. בעיניי זה יתרון: היסטוריית השינויים, הסקירה והחזרה לאחור מגיעות בחינם. Git כאן הוא לא «מערכת בקרת גרסאות לצד הפרויקט» אלא המקום היחיד שבו הפרויקט קיים.

## ההשלכות שהפכו לדרישות

מתוך «אין שרת, אין מסד נתונים, יש רק מאגר» נגזרו השלכות, והן הפכו למודל התוכן — לא כתוכנית אלא כמסקנה.

```mermaid
flowchart TD
    A["GitHub Pages: אין שרת ואין מסד נתונים"]:::neutral --> B["המצב היחיד הוא המאגר"]:::neutral
    B --> C["כל מה שעמוד צריך נמצא בקובץ שלו"]:::neutral
    C --> D["שדה משותף קיים פעם אחת"]:::good
    D --> E["אי אפשר לבטא פער בין שפות"]:::good
```

| תכונה של התשתית | מה נובע ממנה לתוכן |
| --- | --- |
| אין מסד נתונים | נתוני העמוד נקראים פעם אחת, בבנייה, מקובץ במאגר |
| הבנייה רצה ב-push ולא לפי בקשת קורא | שגיאה בנתונים נראית לפני הפריסה — אם תופסים אותה בבנייה |
| המקור היחיד הוא Git | עריכה היא קומיט, ולכן שדה כפול הוא התנגשות עתידית שאיש לא ישים לב אליה |
| אין לוח ניהול | סכמת השדות חיה בקוד ובתיעוד, ולא בטפסי קלט |

## לפני המעבר: שלושה קבצים לעמוד אחד

פעם עמוד היה שלושה קבצים: `src/ru/posts/<slug>.md`, ‏`src/en/posts/<slug>.md`, ‏`src/he/posts/<slug>.md`. חמישים וארבעה מאמרים יצרו מאה שישים ושניים קבצים, שלושה פרויקטים — תשעה. כל גרסת שפה הייתה רשומה נפרדת, והבנייה ראתה בהן עמודים בלתי תלויים.

הבעיה לא הייתה במספר הקבצים. הבעיה הייתה שלשדה משותף לא היה בית.

| שדה | איפה חי | מה היה קורה בעריכה |
| --- | --- | --- |
| תאריך פרסום | בשלושה קבצים | שוכחים ענף אחד — והמאמר היה יוצא בימים שונים בשפות שונות |
| תגיות | בשלושה קבצים | מילה בענף אחד, מילה נרדפת בענף אחר — ענן התגיות היה מתפצל |
| סטטוס פרויקט | בשלושה קבצים | תג «בעבודה» בשתי שפות ו«הושלם» בשלישית, ואיש לא היה מבחין |
| `slug` וכתובת | בשלושה קבצים | כתובת של שפה אחת ושם הקובץ היו נפרדים — 404 בדיוק אצל קורא אחד |

לא היו לי תקלות בולטות, וזה טיעון ולא התנגדות. לא מדובר בתקלה שהיה צריך לתקן: שלושה עותקים של שדה משותף הם עצמם סוג השגיאה, שמחכה לרגעו. בקריאה הפער לא נראה: פותחים קובץ אחד, הוא נראה תקין, וההפרש מצטבר בין הקבצים. הוא היה מתגלה בעמוד הבנוי, כלומר אצל הקורא.

## קובץ אחד: מטא־נתונים פעם אחת, שפות בפנים

אחרי המעבר עמוד הוא קובץ אחד, `content/{posts,projects}/<slug>.md`. בפנים שלושה חלקים, ולכל אחד תפקיד משלו.

```markdown
---
slug: container-image-consistency
view: dev
date: 2025-11-24
tags: ["containers", "ci-cd"]
translations:
  ru: { title: "…", excerpt: "…" }
  en: { title: "…", excerpt: "…" }
  he: { title: "…", excerpt: "…" }
---
<!-- lang:ru --> …
<!-- lang:en --> …
<!-- lang:he --> …
```

- **מטא־נתונים** ב{{front matter | גוש מטא־נתונים בראש קובץ התוכן, בין שתי שורות של שלושה מקפים}} — מה שזהה בכל השפות: `slug`, ‏`view`, ‏`date`, ‏`tags`, ובפרויקט גם `order`, ‏`icon` ו-`status` אופציונלי. גם `draft` ו-`updated` האופציונליים נמצאים כאן.
- **הענף `translations`** — הישויות הניתנות לתרגום: `title`, ‏`excerpt`, ובמידת הצורך `description` ו-`points`.
- **הגוף** — שלושה חלקי Markdown, וכל אחד נפתח בסמן `<!-- lang:ru -->`, ‏`<!-- lang:en -->` או `<!-- lang:he -->`.

מה שהפך לבלתי אפשרי: שדה עם שלושה ערכים שונים. התאריך, התגיות והסטטוס קיימים פעם אחת בדיוק, ולכן עריכת שדה משותף היא עריכה אחת ולא שלוש, ולא «שלוש, שאחת מהן תישכח».

ענפי השפה נשארו חובה: ענף חסר ב-`translations` או בגוף הוא שגיאת בנייה, ולא דילוג שקט. מה שהפך לאחד הוא לא הטקסט — שלושה חלקי שפה הם שלוש גרסאות של הטקסט — אלא מה שמסביבו.

הקבצים הם עכשיו חמישים וארבעה מאמרים ושלושה פרויקטים במקום מאה שישים ושניים ותשעה: מאה ושמונה עותקי מאמרים ושישה עותקי פרויקטים נעלמו. כיום יש יותר קבצים — הסדרה מוסיפה קובץ עם כל מאמר — אבל היחס נשאר.

## המודל הוא קוד, לא מוסכמה

ברגע שהחלטתי שהקובץ הוא הראשי, קיבלתי מקום שאפשר להניח בו כל מה שנגזר. השדות `layout` ו-`permalink` לא נכתבים בתוכן בכלל.

```mermaid
flowchart TD
    A["content/posts/site-04-one-page-one-file.md"]:::neutral --> B["lib/content.js: ניתוח ובדיקות"]:::neutral
    B --> C["מודל: עמוד לכל שפה"]:::neutral
    C --> D["src/content-page.njk"]:::neutral
    C --> E["אוספים: posts_שפה, projects_שפה, tagPages_שפה_תצוגה"]:::neutral
    D --> F["HTML בשלוש שפות ובתצוגה הנכונה"]:::good
    E --> G["אינדקס הבלוג, עמוד הבית, עמודי תגיות, פידים, sitemap"]:::good
```

את ה{{מסלול | כתובת של עמוד באתר, למשל `/he/dev/blog/ha-maamar-sheli/`}} מרכיב `lib/content.js` מהתצוגה ומה-`slug`: במילון `VIEW_DIRS` לתצוגה «מנהל» מתאימה מחרוזת ריקה, ולתצוגה «מהנדס» — `dev/`. את המבנה בוחר `src/content-page.11tydata.js` לפי התצוגה וסוג הרשומה. פירוט נוסף — ב[מאמר השני בסדרה](/he/blog/dev/site-02-two-views-one-content/); כאן חשובה התוצאה: מכיוון שהתצוגה והכתובת נגזרות משדה אחד, עמוד עם תצוגת «מנהל» וכתובת של «מהנדס» אי אפשר לבטא. לא «אסור לפי בדיקה», אלא ממש בלתי ניתן לביטוי — אין לו רשומה.

את העמודים כותבת תבנית אחת, `src/content-page.njk`: היא עוברת פעם אחת על מודל התוכן, וכל רשומה במודל היא עמוד אחד בשפה אחת. האוספים `posts_<lang>`, ‏`projects_<lang>` ו-`tagPages_<lang>_<view>` נבנים מאותו מודל. אף רשימת עמודים לא מופיעה ידנית, ולכן מאמר חדש לא דורש עריכת תבניות, ושינוי שם של תצוגה לא דורש עריכת תוכן.

ב{{Eleventy | מחולל אתרים סטטיים: הופך תבניות ונתונים לקבצי HTML מוכנים בזמן בנייה, בלי שרת}} המודל כבר אינו «נתונים לתבניות» אלא תוכנה קטנה עם קלט (התיקייה `content`), פלט ובדיקות. זה ההבדל מהמבנה הקודם: המוסכמה «שמור שלושה קבצים בשלוש תיקיות» חיה בראש שלי, ועכשיו היא חיה בקוד, שאפשר להריץ אותו.

## בדיקות שזולות מסקירה

הבדיקות רצות לפני Eleventy, לפני הכתיבה הראשונה לתיקיית הבנייה. המודל דוחה:

- שדה מטא־נתונים לא מוכר — כך נתפסת שגיאת כתיב כמו `tag:` במקום `tags:`;
- ענף שפה חסר, עודף או כפול — גם ב-`translations` וגם בגוף;
- `slug` שאינו תואם לשם הקובץ או לתבנית `[a-z0-9-]+`;
- תגית שאינה במילון, ומספר תגיות מחוץ לטווח של אחת עד שלוש;
- `excerpt` קצר מארבעים תווים או ארוך ממאתיים;
- `order` חוזר בפרויקטים ו-`status` שגוי;
- תאריך חסר או שאי אפשר לנתח במאמר.

ההודעה מציינת את הקובץ ואת השדה: הבנייה נופלת במחשב שלי, ולא מגישה לקורא עמוד בלי תאריך.

שם, במודל, מופעל גם שער הפרסום — בקריאת הקובץ ולא במסנן בתבנית. לכן למאמר דחוי אין עמוד ואין רשומה באוספים: הוא לא מגיע לאינדקס הבלוג, לעמוד הבית, לעמודי התגיות, לפידים או למפת האתר. פירוט נוסף — במאמר השישי בסדרה.

## כמה המודל עולה

יש מחיר.

**למודל יש עכשיו קוד משלו.** פעם התוכן היה סתם קבצים ש-Eleventy קורא. עכשיו יש מנתח, מאמתים והודעות שגיאה, ואת הקוד הזה צריך לתחזק: הוא נוגע בכל העמודים בבת אחת, ולכן טעות בו בולטת יותר מטעות בקובץ בודד.

**העורך חייב לזכור את סכמת השדות.** אין טופס שיציע את רשימת המפתחות המותרים; יש תיעוד, דוגמאות ובנייה שנופלת עם הודעת שגיאה. בשבילי זה סביר — אני העורך — אבל זה מחסום אמיתי לאדם מבחוץ.

בתמורה נעלם סוג שלם של פגמים, לא פגמים בודדים: פער בין שפות בשדה משותף כבר אינו «צריך לא לשכוח», אין איפה לכתוב אותו. כתוצאה לוואי אפשר לבדוק תוכן כנתונים ולא כטקסט — מכאן בדיקת התגיות מול המילון, אורך ה-`excerpt` ושער הפרסום.

## מה נשאר אחרי המאמר הרביעי

- אחסון בלי שרת ובלי מסד נתונים אינו רקע אלא סיבה: המצב היחיד של האתר שוכן במאגר, ולכן נתוני העמוד נקראים מקובץ בזמן הבנייה.
- המודל «עמוד אחד — קובץ אחד» עונה לא על תקלה אלא על סוג של תקלות: לשדה משותף לא היה בית, והוא התקיים בשלושה עותקים.
- המטא־נתונים נכתבים פעם אחת, ענפי השפה הם חובה, והכתובת והמבנה נגזרים מ-`view` ומ-`slug` — פער בין התצוגה לכתובת אי אפשר לבטא.
- המחיר הוא הקוד של המודל והחובה לזכור את סכמת השדות; התמורה היא מאה ושמונה קבצי עותקים פחות וסוג שגיאות שכבר אינו קיים.
