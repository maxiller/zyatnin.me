---
slug: site-07-build-that-fails
view: dev
date: 2027-02-05
draft: true
tags: ["ci-cd", "automation"]
series: site-build
part: 7
translations:
  ru:
    title: "Сборка, которая падает раньше читателя"
    excerpt: "Проверки стоят по обе стороны генератора: до Eleventy — модель, словарь и CSS, после — собранный HTML. Требование без такой проверки живёт до первого срочного дела."
  en:
    title: "A build that fails before the reader does"
    excerpt: "Checks stand on both sides of the generator: before Eleventy the model, dictionary and CSS, after it the built HTML. A requirement without one lives until the next urgent task."
  he:
    title: "בנייה שנופלת לפני הקורא"
    excerpt: "הבדיקות עומדות משני צדי המחולל: לפני Eleventy — המודל, המילון וה־CSS, ואחריו — ה־HTML הבנוי. דרישה בלי בדיקה כזו חיה עד המשימה הדחופה הבאה."
---

<!-- lang:ru -->

## Требование без проверки живёт хуже

В спецификации моего сайта несколько сотен требований, и я давно заметил закономерность: требование, у которого нет исполняемой проверки, живёт примерно до следующего срочного дела. Не потому, что я забывчив, а потому, что требование — это текст, а текст не сопротивляется. Забыть строку в документе ничего не стоит: сборка проходит, страницы открываются, и только через месяц выясняется, что в ивритской ветви не хватает ключа.

Поэтому проверки у меня стоят не «когда-нибудь в CI», а внутри `npm run build`, в жёстком порядке. Сборка без них — генератор, который выпустит страницу-пустышку: HTML валидный, ссылки рабочие, просто документ не соответствует требованиям собственного сайта. Сборка с ними — исполняемая часть спецификации: пока требование не выполнено, артефакта не существует.

## Порядок шагов важнее самих проверок

В `package.json` сборка — одна строка, и читается как оглавление:

| Шаг | Когда | Что проверяет или делает |
| --- | --- | --- |
| `check-content.js` | до генератора | модель контента, словарь i18n, ветви вида, структуру CSS |
| `make-covers.js check` | до генератора | исходник обложки существует у каждой статьи |
| `clean` | — | убирает прошлую сборку |
| `make-covers.js png` | — | рисует PNG обложек из SVG |
| `eleventy` | генератор | собирает страницы из шаблонов и контента |
| `check-seo.js` | после генератора | собранный HTML, sitemap, ленты, JSON-LD, обложки |

Всё, что можно узнать о данных, проверяется до того, как {{Eleventy | генератор статических страниц: превращает шаблоны и контент-файлы в готовый HTML}}. Всё, что можно узнать только о результате, — после. Каждая проверка закрывает свой класс ошибок, и ни одна не дублирует соседнюю: словарь и ветви вида — у контента, метаданные и производные артефакты — у собранных страниц.

```mermaid
flowchart TD
    A["Правка контента, шаблона или стилей"]:::neutral --> B["check-content.js: модель, словарь, ветви, CSS"]:::neutral
    B -->|"ошибка"| X["Сборка остановлена до генератора"]:::bad
    B -->|"ок"| C["make-covers check: исходник обложки на месте"]:::neutral
    C -->|"ошибка"| X
    C -->|"ок"| D["clean, PNG обложек, Eleventy"]:::neutral
    D --> E["check-seo.js: собранный HTML, sitemap, ленты"]:::neutral
    E -->|"ошибка"| Y["Сборка упала после генератора"]:::bad
    E -->|"ок"| F["Деплой на GitHub Pages"]:::good
```

Упав до генератора, я не получаю ни одной новой страницы: читатель видит предыдущую версию, которую кто-то уже проверил. Упав после, я получаю каталог `_site` с подозрительным содержимым — и обязан его не выкатывать. Оба исхода лучше третьего: тихо выпустить то, чего в спецификации нет.

## До генератора: то, чего генератор не замечает

### Словарь в трёх языках

Строки интерфейса лежат в `src/_data/i18n/` тремя файлами. Скрипт обходит деревья ключей и сравнивает их: `ru.json` — эталон, `en.json` и `he.json` обязаны совпадать с ним по набору листьев. Каждый ключ есть везде, лишних нет.

Потом он читает сами шаблоны. Регулярное выражение вылавливает каждое обращение вида `i18n.hero.title`, и для каждого проверяется, что строка существует во всех трёх языках. Это ловит ошибку, невидимую в браузере: страница собралась, подпись просто исчезла.

Третье правило — дисциплина ветвей, разделение строк по видам из [второй статьи серии](/ru/blog/dev/site-02-two-views-one-content/): шаблон вида «Инженер» не имеет права читать `leader.*`, а шаблон «Лидера» — `dev.*`. Без него поломка тихая: страница собирается с подписью соседнего вида, и заметить это можно только глазами в нужной комбинации языка и маршрута. Оговорка: у `/` без JavaScript и `/404.html` языкового контекста нет, а подписи нужны. Скрипт понимает запись `i18n.ru.views.dev` и проверяет её как ключ `views.dev` во всех трёх файлах, так что паритет и запрет на чужую ветвь действуют и там.

### CSS, который ломается молча

Браузер не сообщает о сломанном CSS: он молча отбрасывает все правила после незакрытого блока. Страница остаётся рабочей, ссылки ведут куда надо, а оформление части интерфейса просто исчезает.

У меня это случилось по-настоящему: при разбиении словаря по ветвям видов незакрытый блок в стилях снял оформление иконок в футере. Ни одна проверка того времени не заметила: HTML оставался корректным.

Теперь `check-content.js` считает скобки в каждом CSS-файле, а кроме баланса ловит характерный почерк незакрытого блока: строку-селектор, за которой сразу идёт другая строка-селектор. Второе правило нужно потому, что лишняя скобка может и не встретиться: блок поглотил следующее правило и закрылся чужой.

Четвёртая часть работы — валидатор модели контента из `lib/content.js`. Он запускается здесь же, до Eleventy: контент-файл без одной из трёх языковых ветвей, с меткой не из словаря или с `excerpt` вне 40–200 символов роняет сборку до того, как генератор начнёт писать страницы.

## После генератора: что видно только в готовом HTML

`check-seo.js` работает по `_site` — файлам, которые уедут на хостинг.

{{sitemap | карта сайта: XML-файл со списком страниц, которые нужно индексировать}} и ленты генерируются из тех же коллекций Eleventy, что и страницы, — значит, разойтись по построению не могут. Скрипт не верит в это, а доказывает на собранном каталоге: каждая индексируемая страница имеет {{canonical | ссылку на основной адрес страницы, чтобы поисковик не считал копии разными страницами}} и он совпадает с записью в карте; ни одна noindex-страница в карту не попала; все шесть Atom-лент существуют и не оборваны; каждый адрес из карты соответствует файлу.

Дальше — метаданные: у каждой страницы непустой и уникальный `title`, уникальное описание длиннее десяти символов, `og:image` разрешается в файл. Размер обложки скрипт читает не из тега, а из заголовка PNG — ему нужны 1200×630, а неверный размер виден только в превью соцсети, куда я иначе не загляну. {{JSON-LD | блок данных в JSON внутри страницы, по которому поисковик понимает, что это статья, кто автор и когда она опубликована}} разбирается как JSON: сломанный JSON — сломанная страница, а не пропущенная проверка. У статьи сверяются обязательные поля, адрес, совпадающий с её собственным, наличие картинки и последняя крошка навигации, ведущая ровно на эту страницу.

Обложки проверяются и с другой стороны: любой PNG в сборке обязан принадлежать опубликованной статье. Файл от предпросмотра или от статьи, вернувшейся на будущую дату, достижим по прямой ссылке, хотя на него ничего не ведёт.

### Архив, который обязан не совпадать

Снимки прошлых версий сайта — `/archive/` — проверяются почти так же строго, с одним исключением: у них не проверяются внутренние ссылки. Снимок хранит маршруты своей эпохи, которых сегодняшняя сборка не обязана обслуживать; именно это и делает его снимком. Всё остальное — noindex вне карты, ленты, разбор JSON-LD — действует и для них.

## Проверка должна быть узкой

Самое полезное, что я вынес из этих скриптов, — правило не про код, а про формулировку проверки: она должна быть узкой и объяснимой.

| Проверка | Что с ней происходит |
| --- | --- |
| «Запретить слово developer на сайте» | поймала бы десятки легитимных текстов, где это роль человека, и её пришлось бы отключать |
| «На страницах, описывающих вид, подпись вида не стареет» | держится годами и находит ровно то, ради чего заведена |

Второй вариант — это требование FR-135. Вид когда-то назывался иначе, и старое имя осталось в описаниях страниц меток и в ярлыке секции. Глазами такое не находится: страницы выглядят нормально, просто называют себя прежним именем. Проверка читает только страницы, которые описывают сам вид, — главные вида, индекс блога, страницы меток, `/` и `/404.html`, — и только `title`, описание, `og:title`, `og:description` и подписи переключателя. Проза статей и описания проектов не читаются: там эти слова обозначают человека, и широкий запрет ловил бы законный текст.

Список вышедших из употребления имён живёт в одном месте и различается по языкам. Проверено негативным тестом: возврат старой подписи в описание страниц меток роняет сборку, а то же слово в тексте статьи — нет.

## Что проверки не делают

Граница честная: скрипты покрывают контент и метаданные, но не качество кода и не веб-показатели. Линтеров, форматирования, юнит-тестов и Lighthouse в сборке нет — это этап P2 в дорожной карте, и он не закрыт. Значит, синтаксическая ошибка в JavaScript дойдёт до браузера, а медленная страница не остановит деплой.

Проверка имеет смысл там, где ошибка невидима и повторяема: расхождение словаря, чужая ветвь, незакрытый CSS, устаревшая подпись. Стиль кода и скорость страницы видны и без сборки.

## Итог седьмой статьи

- Требование без исполняемой проверки живёт до следующего срочного дела: текст не сопротивляется.
- Проверки стоят по обе стороны генератора: до Eleventy — то, что известно о данных, после — то, что видно только в собранном HTML.
- Порядок шагов даёт разные точки падения, и обе лучше тихого выпуска страницы, которой нет в спецификации.
- Узкое правило переживает широкое: проверка, которую не объяснить одной фразой, рано или поздно отключается.
- Линтеры, тесты и Lighthouse остаются незакрытым этапом — проверки отвечают за контент, а не за качество кода.

<!-- lang:en -->

## A requirement without a check lives worse

The specification of my site holds several hundred requirements, and I noticed a pattern long ago: a requirement with no executable check lives roughly until the next urgent task. Not because I am forgetful, but because a requirement is text, and text does not resist. Forgetting a line in a document costs nothing: the build passes, the pages open, and only a month later it turns out the Hebrew branch is missing a key.

That is why my checks live not "somewhere in CI, someday" but inside `npm run build`, in a strict order. A build without them is a generator that will ship a hollow page: the HTML is valid, the links work, the document just does not meet the requirements of its own site. A build with them is the executable part of the specification: until the requirement is met, the artifact does not exist.

## The order of steps matters more than the checks

In `package.json` the build is a single line, and it reads like a table of contents:

| Step | When | What it checks or does |
| --- | --- | --- |
| `check-content.js` | before the generator | content model, i18n dictionary, view branches, CSS structure |
| `make-covers.js check` | before the generator | a cover source exists for every article |
| `clean` | — | removes the previous build |
| `make-covers.js png` | — | renders cover PNGs from SVG |
| `eleventy` | the generator | builds pages from templates and content |
| `check-seo.js` | after the generator | built HTML, sitemap, feeds, JSON-LD, covers |

Everything that can be known about the data is checked before {{Eleventy | a static site generator: turns templates and content files into ready HTML}} runs. Everything that can only be known about the result is checked after. Each check closes its own class of errors, and none duplicates its neighbor: the dictionary and view branches belong to the content, metadata and derived artifacts belong to the built pages.

```mermaid
flowchart TD
    A["Edit to content, a template or styles"]:::neutral --> B["check-content.js: model, dictionary, branches, CSS"]:::neutral
    B -->|"error"| X["Build stopped before the generator"]:::bad
    B -->|"ok"| C["make-covers check: cover source in place"]:::neutral
    C -->|"error"| X
    C -->|"ok"| D["clean, cover PNGs, Eleventy"]:::neutral
    D --> E["check-seo.js: built HTML, sitemap, feeds"]:::neutral
    E -->|"error"| Y["Build failed after the generator"]:::bad
    E -->|"ok"| F["Deploy to GitHub Pages"]:::good
```

If it fails before the generator, I get no new pages at all: the reader sees the previous version, which somebody has already checked. If it fails after, I get a `_site` directory with suspicious contents — and I must not ship it. Both outcomes beat the third one: quietly releasing something the specification does not describe.

## Before the generator: what the generator does not notice

### The dictionary in three languages

Interface strings live in `src/_data/i18n/` as three files. The script walks the key trees and compares them: `ru.json` is the reference, and `en.json` and `he.json` must match it leaf for leaf. Every key exists everywhere, with no extras.

Then it reads the templates themselves. A regular expression picks up every reference like `i18n.hero.title`, and each one is checked to exist in all three languages. This catches an error invisible in the browser: the page built, the label simply vanished.

The third rule is branch discipline, the split of strings by view from [the second article of the series](/en/blog/dev/site-02-two-views-one-content/): a template of the "Engineer" view has no right to read `leader.*`, and a "Leader" template has none to read `dev.*`. Without it the failure is silent: the page builds with the label of the neighboring view, and you can only notice it by eye in the right combination of language and route. One caveat: `/` without JavaScript and `/404.html` have no language context, yet they need labels. The script understands the form `i18n.ru.views.dev` and checks it as the key `views.dev` in all three files, so parity and the ban on a foreign branch apply there too.

### CSS that breaks silently

The browser does not report broken CSS: it silently drops every rule after an unclosed block. The page keeps working, the links lead where they should, and the styling of part of the interface simply disappears.

It really happened to me: when the dictionary was split into view branches, an unclosed block in the styles stripped the footer icons of their styling. No check at the time noticed it: the HTML stayed correct.

Now `check-content.js` counts the braces in every CSS file, and besides the balance it catches the telltale sign of an unclosed block: a selector line immediately followed by another selector line. The second rule is needed because the stray brace may never turn up: the block swallowed the next rule and was closed by someone else's.

The fourth part of the job is the content model validator from `lib/content.js`. It runs here too, before Eleventy: a content file missing one of the three language branches, with a tag outside the dictionary, or with an `excerpt` outside 40–200 characters fails the build before the generator starts writing pages.

## After the generator: what is only visible in the finished HTML

`check-seo.js` works on `_site` — the files that will go to hosting.

The {{sitemap | a site map: an XML file listing the pages that should be indexed}} and the feeds are generated from the same Eleventy collections as the pages, so by construction they cannot drift apart. The script does not take that on faith but proves it on the built directory: every indexable page has a {{canonical | a link to the page's primary address, so a search engine does not treat copies as different pages}} that matches its entry in the sitemap; no noindex page got into the sitemap; all six Atom feeds exist and are not truncated; every address in the sitemap corresponds to a file.

Next, metadata: every page has a non-empty, unique `title`, a unique description longer than ten characters, and an `og:image` that resolves to a file. The script reads the cover size not from the tag but from the PNG header — it needs 1200×630, and a wrong size shows only in a social-network preview I would not otherwise look at. {{JSON-LD | a block of JSON data inside the page that tells a search engine it is an article, who wrote it and when it was published}} is parsed as JSON: broken JSON is a broken page, not a skipped check. For an article the script verifies the required fields, an address matching its own, the presence of an image, and the last breadcrumb pointing exactly at this page.

Covers are checked from the other side as well: any PNG in the build must belong to a published article. A file left over from a preview, or from an article that went back to a future date, is reachable by a direct link even though nothing links to it.

### The archive that must not match

Snapshots of past versions of the site — `/archive/` — are checked almost as strictly, with one exception: their internal links are not checked. A snapshot keeps the routes of its own era, which today's build is not obliged to serve; that is exactly what makes it a snapshot. Everything else — noindex outside the sitemap, feeds, JSON-LD parsing — applies to them too.

## A check must be narrow

The most useful thing I took from these scripts is a rule not about code but about how a check is worded: it must be narrow and explainable.

| Check | What happens to it |
| --- | --- |
| "Ban the word developer across the site" | would catch dozens of legitimate texts where it names a person's role, and would have to be switched off |
| "On pages that describe a view, the view's label does not go stale" | holds for years and finds exactly what it was created for |

The second variant is requirement FR-135. The view used to be named differently, and the old name stayed in the descriptions of tag pages and in a section label. You do not find that by eye: the pages look fine, they just call themselves by the former name. The check reads only the pages that describe the view itself — the view's home pages, the blog index, tag pages, `/` and `/404.html` — and only the `title`, the description, `og:title`, `og:description` and the switcher labels. Article prose and project descriptions are not read: there those words name a person, and a broad ban would catch legitimate text.

The list of retired names lives in one place and differs by language. It is verified by a negative test: putting the old label back into the description of tag pages fails the build, while the same word in an article body does not.

## What the checks do not do

The boundary is an honest one: the scripts cover content and metadata, but not code quality or web performance. There are no linters, formatting, unit tests or Lighthouse in the build — that is stage P2 in the roadmap, and it is not closed. So a syntax error in JavaScript will reach the browser, and a slow page will not stop a deploy.

A check makes sense where an error is invisible and repeatable: a dictionary mismatch, a foreign branch, unclosed CSS, a stale label. Code style and page speed are visible without a build.

## The upshot of the seventh article

- A requirement without an executable check lives until the next urgent task: text does not resist.
- Checks stand on both sides of the generator: before Eleventy, what is known about the data; after it, what is only visible in the built HTML.
- The order of steps gives different points of failure, and both beat quietly releasing a page the specification does not describe.
- A narrow rule outlives a broad one: a check that cannot be explained in one sentence sooner or later gets switched off.
- Linters, tests and Lighthouse remain an open stage — the checks answer for content, not for code quality.

<!-- lang:he -->

## דרישה בלי בדיקה חיה פחות

במפרט של האתר שלי כמה מאות דרישות, ומזמן שמתי לב לחוקיות: דרישה שאין לה בדיקה ברת הרצה חיה בערך עד המשימה הדחופה הבאה. לא כי אני שכחן, אלא כי דרישה היא טקסט, וטקסט לא מתנגד. לשכוח שורה במסמך לא עולה כלום: הבנייה עוברת, העמודים נפתחים, ורק אחרי חודש מתברר שבענף העברי חסר מפתח.

לכן הבדיקות אצלי עומדות לא «איפשהו ב־CI, יום אחד», אלא בתוך `npm run build`, בסדר קשיח. בנייה בלעדיהן היא מחולל שיוציא עמוד ריק: ה־HTML תקין, הקישורים עובדים, פשוט המסמך לא עומד בדרישות האתר של עצמו. בנייה איתן היא החלק הניתן להרצה של המפרט: כל עוד הדרישה לא מתקיימת, התוצר לא קיים.

## סדר הצעדים חשוב יותר מהבדיקות עצמן

ב־`package.json` הבנייה היא שורה אחת, והיא נקראת כמו תוכן עניינים:

| צעד | מתי | מה בודק או עושה |
| --- | --- | --- |
| `check-content.js` | לפני המחולל | מודל התוכן, מילון i18n, ענפי התצוגה, מבנה ה־CSS |
| `make-covers.js check` | לפני המחולל | לכל מאמר קיים מקור של עטיפה |
| `clean` | — | מסיר את הבנייה הקודמת |
| `make-covers.js png` | — | מצייר PNG של העטיפות מ־SVG |
| `eleventy` | המחולל | בונה עמודים מתבניות ומתוכן |
| `check-seo.js` | אחרי המחולל | ה־HTML הבנוי, sitemap, פידים, JSON-LD, עטיפות |

כל מה שאפשר לדעת על הנתונים נבדק לפני ש־{{Eleventy | מחולל אתרים סטטיים: הופך תבניות וקבצי תוכן ל־HTML מוכן}} רץ. כל מה שאפשר לדעת רק על התוצאה — אחרי. כל בדיקה סוגרת סוג שגיאות משלה, ואף אחת לא משכפלת את שכנתה: המילון וענפי התצוגה שייכים לתוכן, המטא־נתונים והתוצרים הנגזרים שייכים לעמודים הבנויים.

```mermaid
flowchart TD
    A["עריכת תוכן, תבנית או עיצוב"]:::neutral --> B["check-content.js: מודל, מילון, ענפים, CSS"]:::neutral
    B -->|"שגיאה"| X["הבנייה נעצרה לפני המחולל"]:::bad
    B -->|"תקין"| C["make-covers check: מקור העטיפה במקומו"]:::neutral
    C -->|"שגיאה"| X
    C -->|"תקין"| D["clean, PNG של עטיפות, Eleventy"]:::neutral
    D --> E["check-seo.js: HTML בנוי, sitemap, פידים"]:::neutral
    E -->|"שגיאה"| Y["הבנייה נפלה אחרי המחולל"]:::bad
    E -->|"תקין"| F["פריסה ל־GitHub Pages"]:::good
```

אם הבנייה נופלת לפני המחולל, אני לא מקבל אף עמוד חדש: הקורא רואה את הגרסה הקודמת, שמישהו כבר בדק. אם היא נופלת אחרי, אני מקבל תיקיית `_site` עם תוכן חשוד — וחייב לא להעלות אותה. שתי התוצאות טובות מהשלישית: להוציא בשקט משהו שאין במפרט.

## לפני המחולל: מה שהמחולל לא מבחין בו

### מילון בשלוש שפות

מחרוזות הממשק נמצאות ב־`src/_data/i18n/` בשלושה קבצים. הסקריפט עובר על עצי המפתחות ומשווה ביניהם: `ru.json` הוא הייחוס, ו־`en.json` ו־`he.json` חייבים להתאים לו בקבוצת העלים. כל מפתח קיים בכל מקום, ואין מפתחות עודפים.

אחר כך הוא קורא את התבניות עצמן. ביטוי רגולרי אוסף כל פנייה מהצורה `i18n.hero.title`, ולכל אחת נבדק שהמחרוזת קיימת בשלוש השפות. זה תופס שגיאה שלא נראית בדפדפן: העמוד נבנה, הכיתוב פשוט נעלם.

הכלל השלישי הוא משמעת ענפים, חלוקת המחרוזות לפי תצוגות מ[המאמר השני בסדרה](/he/blog/dev/site-02-two-views-one-content/): תבנית של תצוגת «מהנדס» אינה רשאית לקרוא `leader.*`, ותבנית של «מנהל» — `dev.*`. בלעדיו התקלה שקטה: העמוד נבנה עם כיתוב של התצוגה השכנה, ואפשר להבחין בכך רק בעין, בשילוב הנכון של שפה ומסלול. הסתייגות: ל־`/` בלי JavaScript ול־`/404.html` אין הקשר שפה, אבל הם צריכים כיתובים. הסקריפט מבין את הרישום `i18n.ru.views.dev` ובודק אותו כמפתח `views.dev` בשלושת הקבצים, כך שהשוויון והאיסור על ענף זר חלים גם שם.

### CSS שנשבר בשקט

הדפדפן לא מדווח על CSS שבור: הוא משליך בשקט את כל הכללים שאחרי גוש לא סגור. העמוד ממשיך לעבוד, הקישורים מובילים לאן שצריך, והעיצוב של חלק מהממשק פשוט נעלם.

אצלי זה קרה באמת: כשפיצלתי את המילון לענפי תצוגות, גוש לא סגור בסגנונות הסיר את עיצוב האייקונים בכותרת התחתונה. אף בדיקה של אותה תקופה לא שמה לב: ה־HTML נשאר תקין.

עכשיו `check-content.js` סופר סוגריים בכל קובץ CSS, ומעבר לאיזון הוא תופס את החתימה האופיינית של גוש לא סגור: שורת סלקטור שאחריה מיד שורת סלקטור אחרת. הכלל השני נחוץ כי סוגר עודף אולי לא יופיע בכלל: הגוש בלע את הכלל הבא ונסגר בסוגר של אחר.

החלק הרביעי של העבודה הוא מאמת מודל התוכן מ־`lib/content.js`. הוא רץ כאן, לפני Eleventy: קובץ תוכן בלי אחד משלושת ענפי השפה, עם תגית שאינה במילון או עם `excerpt` מחוץ ל־40–200 תווים מפיל את הבנייה לפני שהמחולל מתחיל לכתוב עמודים.

## אחרי המחולל: מה שנראה רק ב־HTML הגמור

`check-seo.js` עובד על `_site` — הקבצים שיעלו לאחסון.

ה{{sitemap | מפת אתר: קובץ XML עם רשימת העמודים שיש לאנדקס}} והפידים נוצרים מאותם אוספי Eleventy כמו העמודים, ולכן מעצם בנייתם הם לא יכולים להתפצל. הסקריפט לא מאמין בכך על סמך אמונה אלא מוכיח זאת על התיקייה הבנויה: לכל עמוד שמאונדקס יש {{canonical | קישור לכתובת הראשית של העמוד, כדי שמנוע חיפוש לא יראה בעותקים עמודים שונים}} והוא תואם לרשומה במפה; אף עמוד noindex לא נכנס למפה; כל ששת פידי ה־Atom קיימים ולא קטועים; כל כתובת במפה מתאימה לקובץ.

אחר כך — מטא־נתונים: לכל עמוד `title` לא ריק וייחודי, תיאור ייחודי באורך של יותר מעשרה תווים, ו־`og:image` שמתפענח לקובץ. את גודל העטיפה הסקריפט קורא לא מהתג אלא מכותרת ה־PNG — הוא צריך 1200×630, וגודל שגוי נראה רק בתצוגה מקדימה ברשת חברתית, שבה לא הייתי מציץ אחרת. {{JSON-LD | גוש נתוני JSON בתוך העמוד, שלפיו מנוע חיפוש מבין שזה מאמר, מי הכותב ומתי פורסם}} מפוענח כ־JSON: JSON שבור הוא עמוד שבור, לא בדיקה שדולגה. במאמר נבדקים השדות החובה, כתובת שתואמת לכתובתו שלו, קיום תמונה, ופירור הניווט האחרון שמוביל בדיוק לעמוד הזה.

העטיפות נבדקות גם מהצד השני: כל PNG בבנייה חייב להשתייך למאמר שפורסם. קובץ משאריות של תצוגה מקדימה, או ממאמר שחזר לתאריך עתידי, נגיש בקישור ישיר אף שדבר לא מקשר אליו.

### ארכיון שחייב לא להתאים

צילומים של גרסאות קודמות של האתר — `/archive/` — נבדקים כמעט באותה חומרה, עם חריג אחד: קישורים פנימיים שלהם לא נבדקים. הצילום שומר מסלולים של התקופה שלו, שהבנייה של היום לא חייבת לשרת; זה בדיוק מה שהופך אותו לצילום. כל השאר — noindex מחוץ למפה, פידים, פענוח JSON-LD — חל גם עליהם.

## בדיקה צריכה להיות צרה

הדבר המועיל ביותר שלמדתי מהסקריפטים האלה הוא כלל לא על קוד אלא על ניסוח הבדיקה: היא חייבת להיות צרה וברת הסבר.

| בדיקה | מה קורה לה |
| --- | --- |
| «לאסור את המילה developer בכל האתר» | הייתה תופסת עשרות טקסטים לגיטימיים שבהם היא תפקיד של אדם, והיה צריך לכבות אותה |
| «בעמודים שמתארים תצוגה, כיתוב התצוגה לא מתיישן» | מחזיקה שנים ומוצאת בדיוק את מה שבשבילו נוצרה |

הגרסה השנייה היא דרישה FR-135. התצוגה נקראה בעבר אחרת, והשם הישן נשאר בתיאורי עמודי התגיות ובתווית של מדור. בעין לא מוצאים דבר כזה: העמודים נראים תקינים, פשוט קוראים לעצמם בשם הקודם. הבדיקה קוראת רק עמודים שמתארים את התצוגה עצמה — עמודי הבית של התצוגה, אינדקס הבלוג, עמודי תגיות, `/` ו־`/404.html` — ורק את `title`, התיאור, `og:title`, `og:description` ואת כיתובי המחליף. פרוזה של מאמרים ותיאורי פרויקטים לא נקראים: שם המילים האלה מציינות אדם, ואיסור רחב היה תופס טקסט לגיטימי.

רשימת השמות שיצאו משימוש חיה במקום אחד ושונה לפי שפה. היא נבדקה במבחן שלילי: החזרת הכיתוב הישן לתיאור עמודי התגיות מפילה את הבנייה, ואילו אותה מילה בגוף מאמר — לא.

## מה הבדיקות לא עושות

הגבול הוגן: הסקריפטים מכסים תוכן ומטא־נתונים, אבל לא איכות קוד ולא מדדי ביצועי רשת. אין בבנייה לינטרים, עיצוב קוד, בדיקות יחידה או Lighthouse — זה שלב P2 במפת הדרכים, והוא לא סגור. לכן שגיאת תחביר ב־JavaScript תגיע לדפדפן, ועמוד איטי לא יעצור פריסה.

בדיקה הגיונית היכן ששגיאה בלתי נראית וחוזרת: אי־התאמה במילון, ענף זר, CSS לא סגור, כיתוב מיושן. סגנון קוד ומהירות עמוד נראים גם בלי בנייה.

## סיכום המאמר השביעי

- דרישה בלי בדיקה ברת הרצה חיה עד המשימה הדחופה הבאה: טקסט לא מתנגד.
- הבדיקות עומדות משני צדי המחולל: לפני Eleventy — מה שידוע על הנתונים, אחריו — מה שנראה רק ב־HTML הבנוי.
- סדר הצעדים נותן נקודות נפילה שונות, ושתיהן טובות מהוצאה שקטה של עמוד שאין במפרט.
- כלל צר שורד כלל רחב: בדיקה שאי אפשר להסביר במשפט אחד מכובה במוקדם או במאוחר.
- לינטרים, בדיקות ו־Lighthouse נשארים שלב פתוח — הבדיקות אחראיות לתוכן, לא לאיכות הקוד.
