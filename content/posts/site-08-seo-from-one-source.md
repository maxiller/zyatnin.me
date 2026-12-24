---
slug: site-08-seo-from-one-source
view: dev
date: 2027-02-09
draft: true
tags: ["seo", "eleventy"]
series: site-build
part: 8
translations:
  ru:
    title: "SEO как производная контента: sitemap, ленты и JSON-LD из тех же данных"
    excerpt: "Карта сайта, шесть Atom-лент, JSON-LD и OG-метки собираются из тех же коллекций, что и страницы, а проверка на сборке падает, если артефакт разошёлся с контентом."
  en:
    title: "SEO as a derivative of content: sitemap, feeds and JSON-LD from the same data"
    excerpt: "The sitemap, six Atom feeds, JSON-LD and OG tags are built from the same collections as the pages, and the build fails if an artifact drifts away from the content."
  he:
    title: "SEO כנגזרת של התוכן: sitemap, פידים ו־JSON-LD מאותם נתונים"
    excerpt: "מפת האתר, שישה פידי Atom, JSON-LD ותגיות OG נבנים מאותם אוספים כמו העמודים, והבנייה נופלת אם תוצר סוטה מהתוכן."
---

<!-- lang:ru -->

## Двести адресов, которые не удержать в голове

Я долго вёл SEO как список дел. Правишь заголовок статьи — вспомни про карту сайта. Добавил язык — добавь ленту. Сдвинул дату — поправь `lastmod`. Каждое такое «не забыть» держится в голове, а голова занята текстом.

Задач немного, но они неустранимы: у сайта больше двухсот адресов на трёх языках и в двух видах, и любая правка контента касается части из них. Ручной список такой длины, который никто не обновляет, — это не поисковая оптимизация, а медленно растущий разрыв между сайтом и тем, что о нём известно машинам.

{{SEO | search engine optimization — оптимизация сайта под поисковые системы и превью в соцсетях}} на этом сайте перестало быть отдельным этапом работы. Всё, что читают роботы, я вывожу из тех же данных, из которых собираются страницы, а расхождение ловит сборка. Про то, как из одного поля в данных выросли два вида сайта, была [вторая статья серии](/ru/blog/dev/site-02-two-views-one-content/); здесь та же мысль доходит до поисковой выдачи.

## Один источник, шесть артефактов

Источник один: контент-файлы и шаблоны. Eleventy строит из них коллекции — по языку, по виду, по метке, — и из этих коллекций рендерятся страницы. Из них же рендерится всё остальное: карта сайта, ленты, метаданные в `head`, структурированные данные.

```mermaid
flowchart TD
    A["Контент-файлы и шаблоны"]:::neutral --> B["Коллекции Eleventy"]:::neutral
    B --> C["sitemap.xml и robots.txt"]:::neutral
    B --> D["Шесть Atom-лент"]:::neutral
    B --> E["Head страницы: canonical, hreflang, Open Graph"]:::neutral
    B --> F["JSON-LD Article и BreadcrumbList"]:::neutral
    C --> G["check-seo.js читает собранный _site"]:::neutral
    D --> G
    E --> G
    F --> G
    G -->|"разошлось"| H["Сборка падает"]:::bad
    G -->|"совпало"| I["Деплой на GitHub Pages"]:::good
```

Каждый артефакт — второй вывод того же правила, а не отдельный список. Пока правило живёт в одном месте, артефакт и страница не расходятся по построению, а проверка нужна не для того, чтобы найти ошибку, а для того, чтобы её нельзя было внести молча. Это требование FR-117 в спецификации проекта — и, пожалуй, самое полезное из всего раздела про выдачу.

### Карта сайта: список, который обновляется сам

`src/sitemap.njk` — двенадцать строк. Обход `collections.all`, для каждого адреса `lastmod` из поля `updated`, а если его нет — из `date`. Всё остальное решается не фильтром в шаблоне, а тем, попала ли страница в коллекцию: страница ошибки, корневой редирект по языку, заглушки перемещённых статей и снимки прошлых версий сайта помечены `noindex` и исключены из коллекций — значит, в карте их нет. Проверка смотрит на то же с другой стороны: если `noindex`-страница всё-таки оказалась в карте, сборка падает. Одно правило, два независимых исполнения — шаблон и проверка.

И это не «шаблон, подкреплённый проверкой»: это два места, где одно правило обязано совпасть. Разница видна на первом же изменении маршрута — правишь имя раздела и получаешь красную строку вместо приглаженной, но устаревшей карты.

### Шесть лент вместо одной

`src/feed.njk` вместе с `src/_data/feeds.js` даёт шесть лент — по одной на пару «язык × вид»: `/{lang}/feed.xml` и `/{lang}/dev/feed.xml`. Записи берутся из тех же коллекций статей, отфильтрованных по виду; заголовок и `excerpt` — из контента, дата — из метаданных. Шесть, а не одна: у «Инженера» свой вход `/{lang}/dev/` и своя аудитория, и подписка на всё сразу не нужна никому из них. Заголовок ленты собирается из того же словаря, что и подпись ссылки на подписку в шапке страницы, — чтобы имя ленты и имя ссылки на неё не разъехались.

### Служебный минимум вокруг

`robots.txt` — три строки: разрешить всё, указать карту сайта. Проверка требует, чтобы строка `Sitemap:` была, и падает, если её вычеркнули. Страница ошибки сделана отдельно от остальных: свой минимальный CSS, без зависимости от общего оформления, с навигацией по всем видам и языкам и `noindex`. Человек на битом адресе — чаще всего человек со старой ссылкой; отправлять его в пустоту невежливо, а отдавать поисковику ещё одну индексируемую страницу-клон — вредно. Поэтому навигация есть, индексации нет.

## Метаданные, которые читают не люди

У статьи полный набор полей для машин, и каждое поле выводится, а не вписывается.

| Поле в `head` | Что означает | Откуда берётся |
| --- | --- | --- |
| `og:type` | `article` у поста, `website` у остальных страниц | тип страницы в модели контента |
| `article:published_time` | дата публикации | `date` из метаданных |
| `article:modified_time` | дата изменения | `updated`, а без него — `date` |
| `article:tag` | по одной строке на метку, подписями из словаря | `tags` и `tags.names` |
| `og:locale`, `og:locale:alternate` | язык страницы и каждый существующий перевод | список `hreflang`-альтернатив |
| `og:image` | обложка статьи 1200×630 | путь выводится из `slug` и языка |

Одна деталь важнее остальных: `og:locale:alternate` печатается не из захардкоженного списка языков, а из тех же альтернатив, что и `hreflang`. Три языка в проекте есть всегда, но перевод конкретной статьи может отсутствовать, и обещать соцсети несуществующую страницу нельзя. Проверка сравнивает число `og:locale:alternate` с числом переводов и падает на расхождении.

### JSON-LD: главная → блог → статья

На каждой статье два блока: `Article` и `BreadcrumbList`. В первом — заголовок, описание, изображение, даты публикации и изменения, язык, адрес, автор и издатель. В крошках три элемента: имя владельца, подпись «Блог», заголовок статьи; последний ведёт на саму страницу.

Блок вынесен в общий `partials/article-structured-data.njk`. Причина простая: макетов два, «Лидер» и «Инженер», и структурированные данные в них обязаны быть одинаковыми — общий партиал делает расхождение невозможным, а не маловероятным. Все адреса внутри абсолютные: поисковик читает `url`, `image` и элементы крошек как самостоятельные идентификаторы, а не как относительные к странице, и относительный путь в этом месте означал бы «неизвестный объект».

## Проверка читает не шаблон, а сборку

`scripts/check-seo.js` запускается после Eleventy и открывает `_site` как чужой сайт: разбирает HTML, читает XML и PNG. Что он сверяет:

- каждый `canonical` ведёт на адрес, который есть в карте сайта;
- ни один адрес из карты не остался без файла в сборке, и ни одна `noindex`-страница в карту не попала;
- `robots.txt` ссылается на карту;
- все шесть лент существуют, содержат записи и закрыты;
- каждый блок JSON-LD разбирается как JSON, `url` статьи совпадает с её адресом, `image` существует в сборке, последняя крошка ведёт на саму страницу;
- `og:type` соответствует типу страницы, у статьи есть `article:published_time`, обязательные поля `Article` заполнены;
- каждое изображение из `og:image` — настоящий PNG 1200×630;
- внутренние ссылки разрешаются, заголовки и описания не дублируются.

Размер изображения читается из заголовка файла, а не из метатега рядом, — и это самая показательная проверка из списка. Метка `og:image:width` может врать, потому что её пишет человек; заголовок PNG врать не может, потому что его пишет код, отрендеривший картинку. Правило «верю файлу, а не настройке рядом с ним» стоит двадцать четыре прочитанных байта.

### Почему не в модели контента

Модель контента проверяет вход: есть ли три языковые ветви, известна ли метка, укладывается ли `excerpt` в допустимую длину. Она не видит результата — а половина интересного живёт именно в результате: собранный HTML, имя файла обложки, число альтернатив на странице. Поэтому проверок две, и они не заменяют друг друга: одна охраняет данные, вторая — сборку. Об этом была отдельная статья серии — про сборку, которая падает раньше читателя; здесь важно только разделение труда.

## Что это стоит

Цена честная, и она не в строках кода. Проверка — вторая реализация части правил: шаблон печатает `og:type`, скрипт ищет его в готовом HTML.

```mermaid
flowchart TD
    A["Одно правило: у статьи og:type = article"]:::neutral --> B["Шаблон печатает метку"]:::neutral
    A --> C["check-seo.js проверяет метку в сборке"]:::neutral
    A -->|"правка правила"| F["Правило изменилось — правь оба места"]:::bad
    B --> D["Страница для соцсетей"]:::good
    C --> E["Расхождение роняет сборку"]:::good
```

Это не дублирование ради дублирования: шаблон производит, проверка не доверяет произведённому. Но и не бесплатно — оба места сопровождаются вместе, и «добавить поле в шапку» здесь означает «добавить поле и проверку».

Вторая половина цены в том, что проверка не оценивает качество. Она отвечает на вопрос «артефакт соответствует странице», а не «страница хороша для поиска». Заголовок, попадающий в запросы, структура текста, осмысленные внутренние ссылки — всё это вне сборки. Проверка ловит арифметику, а не редактуру, и подменять одно другим было бы самообманом. И это всё, что я могу о ней сказать: она держит соответствие артефактов странице, и на этом её ответственность заканчивается.

## Что осталось

Формулировка, которая работает для меня: если артефакт можно вывести — выводи; если вывел — проверь на расхождение. После этого карта сайта, ленты, JSON-LD и OG-разметка перестали быть задачами и стали побочным эффектом сборки. Двести адресов больше не нужно помнить: их не помнит никто, их считает `npm run build`.

Следующая статья серии — про обложки, которые тоже собираются из данных: SVG из заголовка, даты и меток, PNG на каждой сборке. Она выйдет позже, поэтому здесь только упоминание, без ссылки.

<!-- lang:en -->

## Two hundred addresses nobody can keep in their head

For a long time I ran SEO as a to-do list. Edit an article title — remember the sitemap. Add a language — add a feed. Move a date — fix `lastmod`. Every such "don't forget" lives in my head, and my head is busy with the text.

There are not many tasks, but they never go away: the site has more than two hundred addresses in three languages and two views, and any content edit touches some of them. A hand-kept list that long, which nobody updates, is not search optimization but a slowly widening gap between the site and what machines know about it.

{{SEO | search engine optimization — tuning a site for search engines and for social-network previews}} has stopped being a separate stage of work on this site. Everything robots read I derive from the same data the pages are built from, and the build catches any divergence. How two views of the site grew out of a single data field was covered in the [second article of the series](/en/blog/dev/site-02-two-views-one-content/); here the same idea reaches search results.

## One source, six artifacts

There is one source: content files and templates. Eleventy builds collections from them — by language, by view, by tag — and the pages are rendered from those collections. Everything else is rendered from them too: the sitemap, the feeds, the metadata in `head`, the structured data.

```mermaid
flowchart TD
    A["Content files and templates"]:::neutral --> B["Eleventy collections"]:::neutral
    B --> C["sitemap.xml and robots.txt"]:::neutral
    B --> D["Six Atom feeds"]:::neutral
    B --> E["Page head: canonical, hreflang, Open Graph"]:::neutral
    B --> F["JSON-LD Article and BreadcrumbList"]:::neutral
    C --> G["check-seo.js reads the built _site"]:::neutral
    D --> G
    E --> G
    F --> G
    G -->|"diverged"| H["The build fails"]:::bad
    G -->|"matches"| I["Deploy to GitHub Pages"]:::good
```

Each artifact is a second output of the same rule, not a separate list. As long as the rule lives in one place, the artifact and the page cannot drift apart by construction, and the check exists not to find a mistake but to make sure none can be introduced silently. That is requirement FR-117 in the project specification — and, perhaps, the most useful thing in the whole search-visibility section.

### The sitemap: a list that updates itself

`src/sitemap.njk` is twelve lines. It walks `collections.all` and, for each address, takes `lastmod` from the `updated` field, or from `date` if there is none. Everything else is decided not by a filter in the template but by whether the page made it into a collection: the error page, the root language redirect, stubs of moved articles and snapshots of past site versions are marked `noindex` and excluded from collections — so they are not in the sitemap. The check looks at the same thing from the other side: if a `noindex` page ends up in the sitemap anyway, the build fails. One rule, two independent executions — the template and the check.

And this is not "a template backed up by a check": these are two places where one rule has to agree. The difference shows on the very first route change — you rename a section and get a red line instead of a smooth but stale sitemap.

### Six feeds instead of one

`src/feed.njk` together with `src/_data/feeds.js` produces six feeds — one per "language × view" pair: `/{lang}/feed.xml` and `/{lang}/dev/feed.xml`. Entries come from the same article collections, filtered by view; the title and `excerpt` come from the content, the date from the metadata. Six, not one: "Engineer" has its own entrance `/{lang}/dev/` and its own audience, and a subscription to everything at once suits neither of them. The feed title is built from the same dictionary as the label of the subscribe link in the page header, so that the name of the feed and the name of the link to it do not drift apart.

### The service minimum around it

`robots.txt` is three lines: allow everything, point to the sitemap. The check requires the `Sitemap:` line to be there and fails if it is struck out. The error page is built separately from the rest: its own minimal CSS, no dependence on the shared styling, with navigation across all views and languages, and `noindex`. A person on a broken address is most often a person with an old link; sending them into the void is impolite, and handing a search engine yet another indexable clone page is harmful. So there is navigation and no indexing.

## Metadata that is not read by people

An article has a full set of fields for machines, and every field is derived, not typed in.

| Field in `head` | What it means | Where it comes from |
| --- | --- | --- |
| `og:type` | `article` for a post, `website` for other pages | the page type in the content model |
| `article:published_time` | publication date | `date` from the metadata |
| `article:modified_time` | modification date | `updated`, or `date` without it |
| `article:tag` | one line per tag, with labels from the dictionary | `tags` and `tags.names` |
| `og:locale`, `og:locale:alternate` | the page language and every existing translation | the list of `hreflang` alternates |
| `og:image` | the article cover, 1200×630 | the path derived from `slug` and language |

One detail matters more than the rest: `og:locale:alternate` is printed not from a hard-coded list of languages but from the same alternates as `hreflang`. The project always has three languages, but a particular article's translation may be missing, and you cannot promise a social network a page that does not exist. The check compares the number of `og:locale:alternate` tags with the number of translations and fails on a mismatch.

### JSON-LD: home → blog → article

Every article has two blocks: `Article` and `BreadcrumbList`. The first holds the title, description, image, publication and modification dates, language, address, author and publisher. The breadcrumb has three items: the owner's name, the label "Blog", the article title; the last one leads to the page itself.

The block lives in the shared `partials/article-structured-data.njk`. The reason is simple: there are two layouts, "Leader" and "Engineer", and the structured data in them must be identical — a shared partial makes divergence impossible rather than merely unlikely. All addresses inside are absolute: a search engine reads `url`, `image` and breadcrumb items as standalone identifiers, not as relative to the page, and a relative path here would mean "unknown object".

## The check reads the build, not the template

`scripts/check-seo.js` runs after Eleventy and opens `_site` like somebody else's site: it parses HTML, reads XML and PNG. What it verifies:

- every `canonical` points to an address present in the sitemap;
- no address in the sitemap is left without a file in the build, and no `noindex` page got into the sitemap;
- `robots.txt` links to the sitemap;
- all six feeds exist, contain entries and are properly closed;
- every JSON-LD block parses as JSON, the article's `url` matches its address, `image` exists in the build, the last breadcrumb leads to the page itself;
- `og:type` matches the page type, an article has `article:published_time`, the required `Article` fields are filled;
- every image from `og:image` is a genuine 1200×630 PNG;
- internal links resolve, titles and descriptions are not duplicated.

The image size is read from the file header, not from the neighboring meta tag — and that is the most telling check on the list. The `og:image:width` tag can lie, because a person writes it; the PNG header cannot lie, because it is written by the code that rendered the picture. The rule "I trust the file, not the setting next to it" costs twenty-four bytes of reading.

### Why not in the content model

The content model checks the input: are there three language branches, is the tag known, does the `excerpt` fit the allowed length. It does not see the result — and half of what matters lives exactly in the result: the built HTML, the cover file name, the number of alternates on a page. So there are two checks, and they do not replace each other: one guards the data, the other guards the build. There was a separate article in the series about this — about the build that fails before the reader does; here only the division of labor matters.

## What it costs

The price is honest, and it is not in lines of code. The check is a second implementation of part of the rules: the template prints `og:type`, the script looks for it in the finished HTML.

```mermaid
flowchart TD
    A["One rule: an article has og:type = article"]:::neutral --> B["The template prints the tag"]:::neutral
    A --> C["check-seo.js verifies the tag in the build"]:::neutral
    A -->|"rule edit"| F["The rule changed — edit both places"]:::bad
    B --> D["A page ready for social networks"]:::good
    C --> E["A divergence fails the build"]:::good
```

This is not duplication for duplication's sake: the template produces, the check does not trust what was produced. But it is not free either — both places are maintained together, and "add a field to the head" here means "add the field and its check".

The second half of the price is that the check does not judge quality. It answers the question "does the artifact match the page", not "is the page good for search". A title that hits queries, the structure of the text, meaningful internal links — all of that is outside the build. The check catches arithmetic, not editing, and substituting one for the other would be self-deception. And that is all I can say about it: it keeps the artifacts consistent with the page, and its responsibility ends there.

## What is left

The formulation that works for me: if an artifact can be derived, derive it; if you derived it, check it for divergence. After that the sitemap, feeds, JSON-LD and OG markup stopped being tasks and became a side effect of the build. The two hundred addresses no longer need to be remembered: nobody remembers them, `npm run build` counts them.

The next article in the series is about covers, which are also built from data: an SVG from the title, date and tags, a PNG on every build. It comes out later, so here it is only a mention, without a link.

<!-- lang:he -->

## מאתיים כתובות שאי אפשר לשמור בראש

זמן רב ניהלתי את ה־SEO כרשימת משימות. מתקנים כותרת של מאמר — צריך לזכור את מפת האתר. הוספת שפה — מוסיפים פיד. הזזת תאריך — מתקנים `lastmod`. כל «לא לשכוח» כזה נשמר בראש, והראש תפוס בטקסט.

המשימות מעטות, אבל אי אפשר להיפטר מהן: באתר יותר ממאתיים כתובות בשלוש שפות ובשתי תצוגות, וכל עריכת תוכן נוגעת בחלק מהן. רשימה ידנית באורך כזה, שאיש לא מעדכן, היא לא אופטימיזציה למנועי חיפוש אלא פער הולך וגדל בין האתר לבין מה שמכונות יודעות עליו.

{{SEO | search engine optimization — אופטימיזציה של האתר למנועי חיפוש ולתצוגות מקדימות ברשתות חברתיות}} חדל להיות שלב עבודה נפרד באתר הזה. כל מה שרובוטים קוראים אני גוזר מאותם נתונים שמהם נבנים העמודים, וסטייה נתפסת בבנייה. על כך שמשדה אחד בנתונים צמחו שתי תצוגות של האתר סיפר [המאמר השני בסדרה](/he/blog/dev/site-02-two-views-one-content/); כאן אותו רעיון מגיע לתוצאות החיפוש.

## מקור אחד, שישה תוצרים

המקור אחד: קובצי תוכן ותבניות. Eleventy בונה מהם אוספים — לפי שפה, לפי תצוגה, לפי תגית — ומהאוספים האלה מורנדרים העמודים. מהם מורנדר גם כל השאר: מפת האתר, הפידים, המטא־נתונים ב־`head`, הנתונים המובְנים.

```mermaid
flowchart TD
    A["קובצי תוכן ותבניות"]:::neutral --> B["אוספי Eleventy"]:::neutral
    B --> C["sitemap.xml ו־robots.txt"]:::neutral
    B --> D["שישה פידי Atom"]:::neutral
    B --> E["head של העמוד: canonical, hreflang, Open Graph"]:::neutral
    B --> F["JSON-LD מסוג Article ו־BreadcrumbList"]:::neutral
    C --> G["check-seo.js קורא את _site שנבנה"]:::neutral
    D --> G
    E --> G
    F --> G
    G -->|"סטייה"| H["הבנייה נופלת"]:::bad
    G -->|"התאמה"| I["פריסה ל־GitHub Pages"]:::good
```

כל תוצר הוא פלט שני של אותו כלל, ולא רשימה נפרדת. כל עוד הכלל חי במקום אחד, התוצר והעמוד לא סוטים זה מזה מעצם הבנייה, והבדיקה נחוצה לא כדי למצוא שגיאה אלא כדי שאי אפשר יהיה להכניס אותה בשקט. זו דרישה FR-117 במפרט הפרויקט — ואולי הדבר המועיל ביותר בכל החלק על החשיפה בחיפוש.

### מפת האתר: רשימה שמתעדכנת מעצמה

`src/sitemap.njk` הוא שתים־עשרה שורות. מעבר על `collections.all`, ולכל כתובת `lastmod` מהשדה `updated`, ואם אין כזה — מ־`date`. כל השאר נקבע לא במסנן בתבנית אלא בשאלה אם העמוד נכנס לאוסף: עמוד השגיאה, ההפניה השורשית לפי שפה, שרידי מאמרים שהועברו וצילומי מצב של גרסאות קודמות של האתר מסומנים `noindex` ומוחרגים מהאוספים — ולכן אינם במפה. הבדיקה מסתכלת על אותו עניין מהצד השני: אם עמוד `noindex` בכל זאת הגיע למפה, הבנייה נופלת. כלל אחד, שני ביצועים בלתי תלויים — התבנית והבדיקה.

וזה לא «תבנית שנתמכת בבדיקה»: אלה שני מקומות שבהם כלל אחד חייב להתיישב. ההבדל נראה כבר בשינוי הראשון במסלול — משנים שם של מדור ומקבלים שורה אדומה במקום מפה חלקה אבל מיושנת.

### שישה פידים במקום אחד

`src/feed.njk` יחד עם `src/_data/feeds.js` מפיקים שישה פידים — אחד לכל זוג «שפה × תצוגה»: `/{lang}/feed.xml` ו־`/{lang}/dev/feed.xml`. הרשומות נלקחות מאותם אוספי מאמרים, מסוננים לפי תצוגה; הכותרת וה־`excerpt` מהתוכן, התאריך מהמטא־נתונים. שישה ולא אחד: ל«מהנדס» יש כניסה משלו `/{lang}/dev/` וקהל משלו, ומנוי על הכול בבת אחת לא נחוץ לאף אחד מהם. כותרת הפיד נבנית מאותו מילון שממנו בא תוויו של קישור המנוי בראש העמוד — כדי ששם הפיד ושם הקישור אליו לא יתפצלו.

### המינימום השירותי מסביב

`robots.txt` הוא שלוש שורות: לאפשר הכול, להצביע על מפת האתר. הבדיקה דורשת שהשורה `Sitemap:` תהיה שם ונופלת אם מחקו אותה. עמוד השגיאה בנוי בנפרד משאר העמודים: CSS מינימלי משלו, בלי תלות בעיצוב המשותף, עם ניווט בין כל התצוגות והשפות, ו־`noindex`. אדם בכתובת שבורה הוא לרוב אדם עם קישור ישן; לשלוח אותו אל הריק זה לא מנומס, ולהגיש למנוע חיפוש עוד עמוד־שכפול שניתן לאינדוקס זה מזיק. לכן יש ניווט ואין אינדוקס.

## מטא־נתונים שלא בני אדם קוראים

למאמר יש סט שלם של שדות למכונות, וכל שדה נגזר ולא מוקלד.

| שדה ב־`head` | מה פירושו | מאיפה הוא בא |
| --- | --- | --- |
| `og:type` | `article` לפוסט, `website` לשאר העמודים | סוג העמוד במודל התוכן |
| `article:published_time` | תאריך פרסום | `date` מהמטא־נתונים |
| `article:modified_time` | תאריך שינוי | `updated`, ובלעדיו — `date` |
| `article:tag` | שורה אחת לכל תגית, בתוויות מהמילון | `tags` ו־`tags.names` |
| `og:locale`, `og:locale:alternate` | שפת העמוד וכל תרגום קיים | רשימת חלופות ה־`hreflang` |
| `og:image` | עטיפת המאמר, 1200×630 | הנתיב נגזר מ־`slug` ומהשפה |

פרט אחד חשוב מהשאר: `og:locale:alternate` מודפס לא מרשימת שפות קבועה בקוד אלא מאותן חלופות כמו `hreflang`. שלוש שפות יש בפרויקט תמיד, אבל תרגום של מאמר מסוים עלול להיות חסר, ואי אפשר להבטיח לרשת חברתית עמוד שאינו קיים. הבדיקה משווה את מספר ה־`og:locale:alternate` למספר התרגומים ונופלת על אי־התאמה.

### JSON-LD: ראשי ← בלוג ← מאמר

בכל מאמר שני בלוקים: `Article` ו־`BreadcrumbList`. בראשון — כותרת, תיאור, תמונה, תאריכי פרסום ושינוי, שפה, כתובת, מחבר ומפרסם. בפירורי הלחם שלושה פריטים: שם הבעלים, התווית «בלוג», כותרת המאמר; האחרון מוביל אל העמוד עצמו.

הבלוק הוצא ל־`partials/article-structured-data.njk` משותף. הסיבה פשוטה: יש שני מבנים, «מנהל» ו«מהנדס», והנתונים המובנים בהם חייבים להיות זהים — פרטיאל משותף הופך סטייה לבלתי אפשרית ולא רק לבלתי סבירה. כל הכתובות בפנים מוחלטות: מנוע חיפוש קורא את `url`, `image` ופריטי הפירורים כמזהים עצמאיים ולא כיחסיים לעמוד, ונתיב יחסי במקום הזה פירושו «אובייקט לא ידוע».

## הבדיקה קוראת את הבנייה, לא את התבנית

`scripts/check-seo.js` רץ אחרי Eleventy ופותח את `_site` כמו אתר זר: מפענח HTML, קורא XML ו־PNG. מה הוא מצליב:

- כל `canonical` מוביל לכתובת שנמצאת במפת האתר;
- אף כתובת במפה לא נשארה בלי קובץ בבנייה, ואף עמוד `noindex` לא נכנס למפה;
- `robots.txt` מפנה למפת האתר;
- כל ששת הפידים קיימים, מכילים רשומות וסגורים כראוי;
- כל בלוק JSON-LD מתפענח כ־JSON, ה־`url` של המאמר תואם לכתובתו, ה־`image` קיים בבנייה, פירור הלחם האחרון מוביל אל העמוד עצמו;
- `og:type` תואם לסוג העמוד, למאמר יש `article:published_time`, השדות החובה של `Article` מלאים;
- כל תמונה מ־`og:image` היא PNG אמיתי בגודל 1200×630;
- קישורים פנימיים נפתרים, כותרות ותיאורים אינם כפולים.

גודל התמונה נקרא מכותרת הקובץ ולא מתגית ה־meta שלידו — וזו הבדיקה המאלפת ביותר ברשימה. התגית `og:image:width` יכולה לשקר, כי אדם כותב אותה; כותרת ה־PNG לא יכולה לשקר, כי את הקוד שרינדר את התמונה כתב הוא עצמו. הכלל «מאמין לקובץ ולא להגדרה שלידו» עולה עשרים וארבעה בייטים של קריאה.

### למה לא במודל התוכן

מודל התוכן בודק את הקלט: האם יש שלושה ענפי שפה, האם התגית מוכרת, האם ה־`excerpt` נכנס באורך המותר. הוא לא רואה את התוצאה — וחצי ממה שמעניין חי דווקא בתוצאה: ה־HTML שנבנה, שם קובץ העטיפה, מספר החלופות בעמוד. לכן יש שתי בדיקות, והן לא מחליפות זו את זו: אחת שומרת על הנתונים, השנייה — על הבנייה. על כך היה מאמר נפרד בסדרה — על בנייה שנופלת לפני הקורא; כאן חשובה רק חלוקת העבודה.

## כמה זה עולה

המחיר כן, והוא לא בשורות קוד. הבדיקה היא מימוש שני של חלק מהכללים: התבנית מדפיסה `og:type`, והסקריפט מחפש אותו ב־HTML המוגמר.

```mermaid
flowchart TD
    A["כלל אחד: למאמר יש og:type = article"]:::neutral --> B["התבנית מדפיסה את התגית"]:::neutral
    A --> C["check-seo.js בודק את התגית בבנייה"]:::neutral
    A -->|"עריכת הכלל"| F["הכלל השתנה — לערוך את שני המקומות"]:::bad
    B --> D["עמוד מוכן לרשתות חברתיות"]:::good
    C --> E["סטייה מפילה את הבנייה"]:::good
```

זו לא כפילות לשם כפילות: התבנית מייצרת, והבדיקה לא סומכת על מה שיוצר. אבל גם לא בחינם — שני המקומות מתוחזקים יחד, ו«להוסיף שדה לראש העמוד» פירושו כאן «להוסיף שדה ובדיקה».

החצי השני של המחיר הוא שהבדיקה לא מעריכה איכות. היא עונה על השאלה «התוצר תואם לעמוד», ולא על «העמוד טוב לחיפוש». כותרת שפוגעת בשאילתות, מבנה הטקסט, קישורים פנימיים בעלי משמעות — כל זה מחוץ לבנייה. הבדיקה תופסת חשבון, לא עריכה, והחלפת האחד בשני תהיה הונאה עצמית. וזה כל מה שאני יכול לומר עליה: היא שומרת על התאמת התוצרים לעמוד, ובזה האחריות שלה מסתיימת.

## מה נשאר

הניסוח שעובד אצלי: אם אפשר לגזור תוצר — גוזרים; אם גזרת — בודקים סטייה. אחרי זה מפת האתר, הפידים, JSON-LD ותגיות OG חדלו להיות משימות והפכו לתופעת לוואי של הבנייה. את מאתיים הכתובות כבר לא צריך לזכור: איש לא זוכר אותן, `npm run build` סופר אותן.

המאמר הבא בסדרה עוסק בעטיפות, שגם הן נבנות מנתונים: SVG מהכותרת, מהתאריך ומהתגיות, ו־PNG בכל בנייה. הוא יראה אור מאוחר יותר, ולכן כאן רק אזכור, בלי קישור.
