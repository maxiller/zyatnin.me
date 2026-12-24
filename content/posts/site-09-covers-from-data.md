---
slug: site-09-covers-from-data
view: dev
date: 2027-02-13
draft: true
tags: ["eleventy", "seo"]
series: site-build
part: 9
translations:
  ru:
    title: "Обложки из данных: SVG-исходник и PNG на сборке"
    excerpt: "Обложка статьи — такая же производная контента, как страница: заголовок, дата, метки и палитра берутся из тех же данных, а PNG рендерится на каждой сборке."
  en:
    title: "Covers from data: an SVG source and a PNG rendered at build time"
    excerpt: "An article cover is as much a derivative of content as a page: title, date, tags and palette come from the same data, and the PNG is rendered on every build."
  he:
    title: "כרטיסים מנתונים: מקור SVG ו־PNG שמרונדר בבנייה"
    excerpt: "כרטיס מאמר הוא נגזרת של התוכן בדיוק כמו עמוד: כותרת, תאריך, תוויות וערכת צבעים נלקחים מאותם נתונים, וה־PNG מרונדר בכל בנייה."
---


<!-- lang:ru -->

## Картинка, которую видно раньше заголовка

Ссылку на статью редко открывают в блоге. Её присылают в чат, показывают в ленте, сохраняют в закладки — и первым делом видно не текст, а карточку 1200×630. Это {{обложка Open Graph | изображение, которое соцсеть или мессенджер показывает в превью ссылки; путь к нему объявлен в теге og:image}}.

До появления генератора обложек у статей их не было вовсе: превью любой страницы показывало один общий файл `assets/og-image.png` — тот же, что у главной и у индекса блога. Проблемы в этом не было — общая картинка ничего не утверждает, — но и статьи она не показывает: по ней видно домен, а не тему. Своя обложка начинает утверждать, и сразу возникает вопрос, откуда она берёт слова. Заголовок, дата, метки, название вида, адрес — каждая надпись живёт в контенте и меняется без предупреждения: дату переносят, заголовок правят, метку уточняют. Надпись, скопированная в картинку, об этом не узнает; узнает читатель — в чужой ленте, где рядом с новым заголовком стоит старая дата.

## Обложка — производная контента

Тезис скучный: обложка — такая же производная контента, как страница. Поэтому я её не рисовал и отдельного источника данных не заводил: она вычисляется. Страница не хранит свой HTML, у неё нет второй копии заголовка в шаблоне; обложка устроена так же — своих слов и своих цветов у неё нет.

| Что видно на обложке | Откуда берётся |
| --- | --- |
| Заголовок | Ветвь `translations.<lang>.title` того же контент-файла |
| Дата в углу | Поле `date` через `lib/dates.js` — тот же формат, что у страницы |
| Метки в чипах | Поле `tags` плюс словарь `tags.names` из i18n |
| Название вида сверху | Ключ `views.<view>` из i18n |
| Палитра | Токены своего вида, выписанные из `style.css` и `dev.css` |
| Адрес внизу | `slug`, `view` и язык — те же, из которых собран URL |

`lib/dates.js` кормит и фильтр `dateDisplay`, который печатает дату на странице, и генератор обложек. Одна функция, три локали, UTC — чтобы `2027-02-13` не съезжало на соседний день и на картинке стояло то же, что под заголовком статьи.

Метки и название вида берутся из словаря интерфейса: подпись существует в одном месте на язык, поэтому обложка не может показать подпись, которой на странице уже нет.

Единственное место, где значения скопированы, — палитра. SVG не умеет читать CSS-переменные, поэтому цвета видов выписаны в `scripts/make-covers.js` из тех же файлов стилей. Копию надо править вместе с токенами; о том, откуда взялись две палитры, — во [второй статье серии](/ru/blog/dev/site-02-two-views-one-content/). Цена терпимая: палитра меняется редко, а обложка в старом цвете видна сразу.

## Две стадии: исходник и артефакт

Дальше — конфликт, знакомый всем, кто хранит картинки в git: исходник хочется держать в репозитории, он должен быть в диффе. Но готовый PNG в репозитории — плохой жилец: это двоичный файл, который либо перезаписывается при каждой правке заголовка, либо устаревает незаметно, потому что никто не смотрит на бинарный дифф.

Разрешение — развести два вопроса: что человек проверяет и что производит машина.

- **Исходник** — `covers/<slug>-<lang>.svg`, коммитится. Переписывается командой `npm run covers:svg` при работе над статьёй — она же удаляет исходники, которых контент больше не требует. Это текст: в диффе видно, что изменился заголовок, как он переразбился на строки, какие метки попали в чипы. Проверка не требует ни рендерера, ни шрифтов — она живёт на самом дешёвом шаге сборки.
- **Артефакт** — `src/assets/covers/<slug>-<lang>.png`, не коммитится. {{Растеризация | превращение векторного SVG в растровую сетку пикселей}} происходит на каждой сборке командой `npm run covers:png`; для неё нужен нативный рендерер `@resvg/resvg-js` и шрифты.

```mermaid
flowchart TD
    A["Контент статьи: заголовок, дата, метки, вид"]:::neutral --> B["npm run covers:svg"]:::neutral
    B --> C["covers/slug-lang.svg — исходник в git"]:::good
    C --> D{"npm run check:covers: исходник совпадает с контентом?"}:::neutral
    D -->|"нет"| E["Сборка падает: исходник отстал"]:::bad
    D -->|"да"| F["npm run covers:png: рендер в PNG 1200×630"]:::neutral
    F --> G["src/assets/covers/slug-lang.png — артефакт сборки"]:::good
    G --> H["og:image и JSON-LD статьи"]:::good
```

Шрифты Inter и Noto Sans Hebrew лежат в `scripts/fonts/`, а не берутся из системы: обложка должна выглядеть одинаково у меня, в CI и через год, когда в системе окажется другая версия Inter. Лицензия OFL 1.1 такое вложение разрешает, и её текст лежит рядом со шрифтами; сам каталог — около мегабайта — не попадает ни в сборку, ни на сайт.

Почему не одна стадия? С PNG в репозитории от расхождения защищают только глаза в превью. Без SVG любая правка раскладки молча перерисует все обложки, и в диффе будет виден генератор, а не статья.

## Какие обложки существуют

Те же две стадии решают и второй вопрос: не «как нарисовать», а «для чего». Набор PNG берётся не из каталога `covers/`, а из модели контента — той же, что строит страницы.

```mermaid
flowchart TD
    A["covers/ хранит исходники всех статей, включая отложенные"]:::neutral --> B{"Статья опубликована в этой сборке?"}:::neutral
    B -->|"да"| C["PNG рендерится в src/assets/covers/"]:::good
    B -->|"нет"| D["PNG нет: у отложенной статьи картинка появится вместе со страницей"]:::good
```

У статьи с датой в будущем исходник есть — иначе нечего было бы проверять, — а PNG не существует, пока её не опубликует сборка. Каталог артефактов очищается перед рендером, поэтому обложка статьи, которую вернули в будущее или скрыли флагом `draft`, исчезает со следующим деплоем — а не остаётся доступной по прямому адресу. Картинка, страница, запись в sitemap и запись в ленте появляются одним и тем же действием, потому что у них один источник.

## Путь не хранится в контенте

Как и с `layout` и адресом страницы, поля `cover` в контент-файле нет. `lib/content.js` вычисляет его из `slug` и языка — `/assets/covers/<slug>-<lang>.png` — и передаёт странице. Это не экономия строки, а запрет на класс ошибок: обложку от другой статьи или другого языка нечем выразить. Опечатка в имени файла невозможна: имя не пишется руками.

Адрес внизу обложки собирается по тому же правилу: `/ru/dev/blog/site-09-covers-from-data/`. Совпадение с адресом страницы — не забота автора, а следствие: оба берут `view` и `slug` из одного места.

## Иврит: зеркало и изолированная дата

Иврит пишется справа налево — {{RTL | right-to-left, направление письма от правого поля к левому}} — и ломает любую раскладку, написанную «слева направо по умолчанию». Обложка не исключение, и второго шаблона нет: в генераторе есть флаг языка, который меняет сторону. Точка отсчёта переезжает с левого поля на правое, текст прижимается к правому краю, чипы меток и линейка — тоже.

Отдельная тонкость — дата. Она начинается с цифры, поэтому {{базовое направление строки | base direction, сторона, с которой начинается текст; у строки, начинающейся с цифры, она левая, даже если остальное написано ивритом}} получается левым, и месяц оказывается не с той стороны от числа. Лечится это не перестановкой слов, а невидимыми управляющими символами: дата оборачивается в RLE и PDF, которые говорят рендереру «этот фрагмент читается справа налево целиком». В исходнике видно ровно это — `‫12 בינואר 2027‬`, и второго формата даты для иврита не нужно.

## Проверка вместо доверия

Ошибка обложки видна не в браузере, а в чужом мессенджере, куда я не загляну. За всё время, что обложки живут на сайте, мне об этом не написали ни разу — и молчание я не принимаю за проверку. Поэтому обе стадии заканчиваются проверками.

| Что проверяется | Чем | Типичная причина срабатывания |
| --- | --- | --- |
| Исходник соответствует контенту и существует | `npm run check:covers` — первый шаг сборки | Поправил заголовок без `npm run covers:svg`; забыл исходник новой статьи |
| PNG именно 1200×630 и именно PNG | `scripts/check-seo.js` читает заголовок файла | Чужой рендерер, испорченный файл, обрезанная картинка |
| У каждой обложки есть опубликованная статья | тот же `scripts/check-seo.js` | Осталась от статьи, которую вернули в будущее |

Размер проверяется по {{IHDR | первый блок данных PNG, где записаны ширина и высота изображения}}, а не по метатегу рядом с ним: метатег сообщает желаемое, а заголовок файла — то, что действительно отрендерилось. Поэтому `og:image:width` и `og:image:height` объявляются у каждой статьи, и они же обязаны совпасть с файлом.

Проверка исходников сделана без нативного рендерера. `npm run check:covers` сравнивает вычисленный SVG с тем, что лежит в `covers/`, побайтово, и падает с подсказкой «Обновите исходники: npm run covers:svg». Расхождение ловится до того, как сборка потратит время на рендер сотни картинок, и на любом шаге CI, где нет ни Chromium, ни `resvg`.

## Что это стоит

- Исходников в git много: на момент написания в `covers/` лежит 180 SVG общим весом 724 КБ — по три на каждую из шестидесяти статей, включая отложенные. Правка одного заголовка — три файла в коммите, и в диффе меняется не только слово, но и перенос строк.
- Шум в диффе заметнее количества файлов. С 12 ноября 2026 года, когда обложки появились, `covers/` трогали девять коммитов — и ни один merge-коммит: файлы генерирует команда, поэтому сливать в них нечего. Зато смена подписей меток, коммит `4933e88`, переписала 144 исходника из 180: в истории это большая правка, хотя изменилось одно слово в словаре.
- Рендер — самая дорогая часть сборки: по замерам 8 декабря 2026 года `npm run covers:png` занимает 3,3 секунды из 3,5 у всей `npm run build`. В CI это терпимо — шаг сборки целиком укладывается в пятнадцать секунд, деплой добавляет около одиннадцати, — но длительность сборки определяет рендер, а не контент.
- Шрифты и рендерер — зависимость сборки, а не контента: около мегабайта шрифтов и нативный модуль `@resvg/resvg-js`; локальная сборка обязана их поставить.

Взамен на момент написания — 132 PNG общим весом 5,6 МБ и ни одной картинки, которую надо обновлять отдельно от текста. Обложка не может показать вчерашний заголовок, дату или метку, которой больше нет в словаре. Правка текста и правка картинки — одно действие: забыть второе сборка не даст.

## Итог девятой статьи

- Обложка — производная контента: заголовок и дата из контент-файла, метки и название вида из словаря, палитра из токенов вида. Своих данных у неё нет.
- Две стадии делят работу по природе: SVG-исходник коммитится и проверяется как текст, PNG рендерится на каждой сборке и остаётся артефактом.
- Набор PNG определяет модель контента, поэтому обложка неопубликованной статьи не существует, а исчезнувшая статья теряет картинку со следующим деплоем.
- Путь обложки не пишется в контенте: он выводится из `slug` и языка, как макет и URL.
- Ошибки ловит не глаз, а проверка: отставший или пропавший исходник — `npm run check:covers`, чужой размер и лишняя обложка — `scripts/check-seo.js`.

<!-- lang:en -->

## The picture people see before the title

A link to an article is rarely opened on the blog itself. It gets sent in a chat, shown in a feed, saved to bookmarks — and what people see first is not the text but a 1200×630 card. This is the {{Open Graph cover | the image a social network or messenger shows in a link preview; its path is declared in the og:image tag}}.

Before the cover generator, articles had none: the preview of any page showed one shared file, `assets/og-image.png` — the same as on the home page and the blog index. That was not a problem — a shared picture claims nothing — but it does not show the article either: it shows the domain, not the topic. A cover of its own starts to make claims, and the question comes at once: where does it get its words? The title, date, tags, view name, address — every caption lives in the content and changes without warning: a date is moved, a title is edited, a tag is made more precise. A caption copied into a picture never learns of it; the reader does — in someone else's feed, where an old date sits next to the new title.

## A cover is derived from content

The thesis is dull: a cover is as much a derivative of content as a page is. So I did not draw it and did not create a separate source of data for it: it is computed. A page does not store its HTML, and there is no second copy of the title in a template; a cover works the same way — it has no words and no colors of its own.

| What is visible on the cover | Where it comes from |
| --- | --- |
| Title | The `translations.<lang>.title` branch of the same content file |
| Date in the corner | The `date` field via `lib/dates.js` — the same format as on the page |
| Tags in the chips | The `tags` field plus the `tags.names` dictionary from i18n |
| View name at the top | The `views.<view>` key from i18n |
| Palette | The tokens of its own view, copied from `style.css` and `dev.css` |
| Address at the bottom | `slug`, `view` and language — the same ones the URL is built from |

`lib/dates.js` feeds both the `dateDisplay` filter, which prints the date on the page, and the cover generator. One function, three locales, UTC — so that `2027-02-13` does not slip to the neighboring day and the picture shows the same as what stands under the article title.

Tags and the view name come from the interface dictionary: a label exists in one place per language, so a cover cannot show a label that the page no longer has.

The one place where values are copied is the palette. SVG cannot read CSS variables, so the view colors are copied into `scripts/make-covers.js` from the same style files. The copy has to be edited together with the tokens; where the two palettes came from is covered in the [second article of the series](/en/blog/dev/site-02-two-views-one-content/). The price is tolerable: the palette changes rarely, and a cover in an old color is noticed at once.

## Two stages: source and artifact

Next comes a conflict familiar to anyone who keeps pictures in git: the source should live in the repository and show up in the diff. But a finished PNG is a bad tenant there: it is a binary file that is either rewritten on every title edit or goes stale unnoticed, because nobody looks at a binary diff.

The way out is to separate two questions: what a person checks and what a machine produces.

- **Source** — `covers/<slug>-<lang>.svg`, committed. It is rewritten by `npm run covers:svg` while working on an article — the same command deletes sources the content no longer needs. It is text: the diff shows that the title changed, how it was re-wrapped into lines, which tags made it into the chips. The check needs neither a renderer nor fonts — it lives at the cheapest step of the build.
- **Artifact** — `src/assets/covers/<slug>-<lang>.png`, not committed. {{Rasterization | turning a vector SVG into a raster grid of pixels}} happens on every build with `npm run covers:png`; it needs the native renderer `@resvg/resvg-js` and fonts.

```mermaid
flowchart TD
    A["Article content: title, date, tags, view"]:::neutral --> B["npm run covers:svg"]:::neutral
    B --> C["covers/slug-lang.svg — source in git"]:::good
    C --> D{"npm run check:covers: does the source match the content?"}:::neutral
    D -->|"no"| E["Build fails: the source is stale"]:::bad
    D -->|"yes"| F["npm run covers:png: render to PNG 1200×630"]:::neutral
    F --> G["src/assets/covers/slug-lang.png — build artifact"]:::good
    G --> H["og:image and the article's JSON-LD"]:::good
```

The Inter and Noto Sans Hebrew fonts live in `scripts/fonts/` rather than being taken from the system: a cover should look the same on my machine, in CI, and a year from now, when the system has a different version of Inter. The OFL 1.1 license permits such bundling, and its text sits next to the fonts; the directory itself — about a megabyte — ends up neither in the build nor on the site.

Why not one stage? With the PNG in the repository, only human eyes in the preview guard against drift. Without the SVG, any layout tweak silently redraws all the covers, and the diff shows the generator, not the article.

## Which covers exist

The same two stages settle a second question: not "how to draw" but "what for". The set of PNGs comes not from the `covers/` directory but from the content model — the same one that builds the pages.

```mermaid
flowchart TD
    A["covers/ holds the sources of all articles, including deferred ones"]:::neutral --> B{"Is the article published in this build?"}:::neutral
    B -->|"yes"| C["The PNG is rendered into src/assets/covers/"]:::good
    B -->|"no"| D["No PNG: a deferred article gets its picture together with its page"]:::good
```

An article with a future date has a source — otherwise there would be nothing to check — but no PNG until the build publishes it. The artifact directory is cleaned before rendering, so the cover of an article that was moved back into the future or hidden with the `draft` flag disappears with the next deploy — instead of staying reachable at a direct address. The picture, the page, the sitemap entry and the feed entry appear by one and the same action, because they have one source.

## The path is not stored in the content

As with `layout` and a page's address, the content file has no `cover` field. `lib/content.js` computes it from `slug` and language — `/assets/covers/<slug>-<lang>.png` — and passes it to the page. This is not about saving a line but about forbidding a class of errors: a cover from another article or another language cannot be expressed. A typo in the file name is impossible: the name is never typed by hand.

The address at the bottom of the cover is built by the same rule: `/en/dev/blog/site-09-covers-from-data/`. That it matches the page address is not the author's concern but a consequence: both take `view` and `slug` from one place.

## Hebrew: a mirror and an isolated date

Hebrew is written right to left — {{RTL | right-to-left, the writing direction from the right margin to the left}} — and breaks any layout written as "left to right by default". A cover is no exception, and there is no second template: the generator has a language flag that flips the side. The starting point moves from the left margin to the right, the text is pressed to the right edge, and so are the tag chips and the rule.

The date is a separate subtlety. It begins with a digit, so the {{base direction of the line | the side a text starts from; for a line that begins with a digit it is the left one, even if the rest is written in Hebrew}} comes out left-to-right, and the month ends up on the wrong side of the number. The cure is not rearranging words but invisible control characters: the date is wrapped in RLE and PDF, which tell the renderer "read this fragment right to left as a whole". That is exactly what the source shows — `‫12 בינואר 2027‬` — and Hebrew needs no second date format.

## Verification instead of trust

A cover's error shows not in the browser but in someone else's messenger, where I will not look. In all the time covers have lived on the site, nobody has written to me about one — and I do not take silence for a check. So both stages end with checks.

| What is checked | By what | Typical cause of a failure |
| --- | --- | --- |
| The source matches the content and exists | `npm run check:covers` — the first build step | Edited a title without `npm run covers:svg`; forgot the source of a new article |
| The PNG is exactly 1200×630 and exactly a PNG | `scripts/check-seo.js` reads the file header | A foreign renderer, a corrupted file, a cropped picture |
| Every cover has a published article | the same `scripts/check-seo.js` | Left over from an article moved back into the future |

The size is checked against the {{IHDR | the first data block of a PNG, where the image width and height are stored}}, not against the meta tag next to it: the meta tag states what is wanted, while the file header states what was actually rendered. That is why `og:image:width` and `og:image:height` are declared for every article, and they have to match the file.

The source check is built without a native renderer. `npm run check:covers` compares the computed SVG with what lies in `covers/`, byte for byte, and fails with the hint "Update the sources: npm run covers:svg". The mismatch is caught before the build spends time rendering a hundred pictures, and on any CI step that has neither Chromium nor `resvg`.

## What it costs

- There are many sources in git: at the time of writing `covers/` holds 180 SVGs weighing 724 KB in total — three for each of sixty articles, deferred ones included. Editing one title means three files in a commit, and the diff changes not only the word but also the line breaks.
- The noise in the diff is more noticeable than the file count. Since 12 November 2026, when covers appeared, nine commits have touched `covers/` — and not one merge commit: the files are generated by a command, so there is nothing to merge in them. Yet the change of tag labels, commit `4933e88`, rewrote 144 sources out of 180: in the history it is a big edit, although a single word in the dictionary changed.
- Rendering is the most expensive part of the build: by measurements of 8 December 2026, `npm run covers:png` takes 3.3 seconds out of the 3.5 of the whole `npm run build`. In CI this is tolerable — the whole build step fits in fifteen seconds, and the deploy adds about eleven — but the build duration is set by the rendering, not by the content.
- The fonts and the renderer are a dependency of the build, not of the content: about a megabyte of fonts and the native module `@resvg/resvg-js`; a local build has to install them.

In return, at the time of writing, there are 132 PNGs weighing 5.6 MB in total and not one picture that has to be updated separately from the text. A cover cannot show yesterday's title, a date, or a tag that is no longer in the dictionary. Editing the text and editing the picture are one action: the build will not let you forget the second.

## Summary of the ninth article

- A cover is derived from content: the title and date from the content file, the tags and view name from the dictionary, the palette from the view's tokens. It has no data of its own.
- The two stages split the work by its nature: the SVG source is committed and checked as text, the PNG is rendered on every build and stays an artifact.
- The set of PNGs is decided by the content model, so the cover of an unpublished article does not exist, and a vanished article loses its picture with the next deploy.
- The cover path is not written in the content: it is derived from `slug` and language, like the layout and the URL.
- Errors are caught not by the eye but by a check: a stale or missing source — `npm run check:covers`, a foreign size and a surplus cover — `scripts/check-seo.js`.

<!-- lang:he -->

## התמונה שרואים לפני הכותרת

לקישור למאמר רק לעיתים נדירות נכנסים דרך הבלוג עצמו. שולחים אותו בצ'אט, מציגים בפיד, שומרים בסימניות — ומה שרואים קודם הוא לא הטקסט אלא כרטיס בגודל 1200×630. זהו {{כרטיס Open Graph | התמונה שרשת חברתית או מסנג'ר מציגים בתצוגה המקדימה של קישור; הנתיב אליה מוצהר בתג og:image}}.

לפני שהיה מחולל כרטיסים, למאמרים לא היו כרטיסים בכלל: התצוגה המקדימה של כל עמוד הציגה קובץ משותף אחד, `assets/og-image.png` — אותו קובץ כמו בעמוד הראשי ובאינדקס הבלוג. זו לא הייתה בעיה — תמונה משותפת לא טוענת דבר — אבל היא גם לא מראה את המאמר: רואים בה את הדומיין ולא את הנושא. כרטיס משלו כבר טוען דברים, ומיד עולה השאלה מאיפה הוא לוקח את המילים. הכותרת, התאריך, התוויות, שם התצוגה, הכתובת — כל כיתוב חי בתוכן ומשתנה בלי התראה: מזיזים תאריך, מתקנים כותרת, מחדדים תווית. כיתוב שהועתק לתמונה לא ידע על כך; הקורא כן — בפיד של מישהו אחר, שבו ליד הכותרת החדשה עומד התאריך הישן.

## הכרטיס נגזר מהתוכן

התזה משעממת: כרטיס הוא נגזרת של התוכן בדיוק כמו העמוד. לכן לא ציירתי אותו ולא יצרתי לו מקור נתונים נפרד: הוא מחושב. עמוד לא שומר את ה־HTML שלו, ואין בתבנית עותק שני של הכותרת; הכרטיס בנוי באותו אופן — אין לו מילים משלו וצבעים משלו.

| מה רואים בכרטיס | מאיפה זה בא |
| --- | --- |
| כותרת | ענף `translations.<lang>.title` של אותו קובץ תוכן |
| תאריך בפינה | השדה `date` דרך `lib/dates.js` — אותו פורמט כמו בעמוד |
| תוויות בצ'יפים | השדה `tags` ועוד המילון `tags.names` מה־i18n |
| שם התצוגה בראש | המפתח `views.<view>` מה־i18n |
| ערכת צבעים | האסימונים של התצוגה, שהועתקו מ־`style.css` ומ־`dev.css` |
| כתובת בתחתית | `slug`, `view` ושפה — אותם נתונים שמהם נבנית ה־URL |

`lib/dates.js` מזין גם את המסנן `dateDisplay`, שמדפיס את התאריך בעמוד, וגם את מחולל הכרטיסים. פונקציה אחת, שלוש שפות, UTC — כדי ש־`2027-02-13` לא יחליק ליום השכן ושבתמונה יופיע אותו דבר כמו מתחת לכותרת המאמר.

התוויות ושם התצוגה נלקחים ממילון הממשק: כיתוב קיים במקום אחד לכל שפה, ולכן הכרטיס לא יכול להציג כיתוב שכבר אין בעמוד.

המקום היחיד שבו ערכים מועתקים הוא ערכת הצבעים. ‏SVG לא יודע לקרוא משתני CSS, ולכן צבעי התצוגות הועתקו אל `scripts/make-covers.js` מאותם קבצי עיצוב. את ההעתק צריך לעדכן יחד עם האסימונים; מאיפה באו שתי הערכות — ב[מאמר השני בסדרה](/he/blog/dev/site-02-two-views-one-content/). המחיר נסבל: הערכה משתנה לעיתים רחוקות, וכרטיס בצבע ישן בולט מיד.

## שני שלבים: מקור וארטיפקט

אחר כך בא קונפליקט מוכר לכל מי ששומר תמונות ב־git: את המקור רוצים לשמור במאגר, והוא צריך להופיע ב־diff. אבל PNG מוגמר הוא דייר גרוע במאגר: זה קובץ בינארי שנכתב מחדש בכל תיקון כותרת, או שהוא מתיישן בלי שמבחינים, כי אף אחד לא מסתכל על diff בינארי.

הפתרון הוא להפריד בין שתי שאלות: מה אדם בודק ומה מכונה מייצרת.

- **מקור** — `covers/<slug>-<lang>.svg`, נכנס ל־commit. הוא נכתב מחדש בפקודה `npm run covers:svg` בזמן העבודה על המאמר — והיא גם מוחקת מקורות שהתוכן כבר לא דורש. זה טקסט: ב־diff רואים שהכותרת השתנתה, איך היא חולקה מחדש לשורות, אילו תוויות נכנסו לצ'יפים. הבדיקה לא דורשת לא רנדרר ולא גופנים — היא חיה בשלב הזול ביותר של הבנייה.
- **ארטיפקט** — `src/assets/covers/<slug>-<lang>.png`, לא נכנס ל־commit. {{רסטור | הפיכת SVG וקטורי לרשת פיקסלים רסטרית}} מתבצע בכל בנייה בפקודה `npm run covers:png`; הוא דורש את הרנדרר המקומי `@resvg/resvg-js` וגופנים.

```mermaid
flowchart TD
    A["תוכן המאמר: כותרת, תאריך, תוויות, תצוגה"]:::neutral --> B["npm run covers:svg"]:::neutral
    B --> C["covers/slug-lang.svg — מקור ב-git"]:::good
    C --> D{"npm run check:covers: האם המקור תואם לתוכן?"}:::neutral
    D -->|"לא"| E["הבנייה נכשלת: המקור התיישן"]:::bad
    D -->|"כן"| F["npm run covers:png: רינדור ל-PNG בגודל 1200×630"]:::neutral
    F --> G["src/assets/covers/slug-lang.png — ארטיפקט בנייה"]:::good
    G --> H["og:image ו-JSON-LD של המאמר"]:::good
```

הגופנים Inter ו־Noto Sans Hebrew נמצאים ב־`scripts/fonts/` ולא נלקחים מהמערכת: הכרטיס צריך להיראות אותו דבר אצלי, ב־CI ובעוד שנה, כשבמערכת תהיה גרסה אחרת של Inter. רישיון OFL 1.1 מתיר הטמעה כזו, והטקסט שלו מונח ליד הגופנים; התיקייה עצמה — בערך מגה־בייט — לא נכנסת לבנייה ולא לאתר.

למה לא שלב אחד? כשה־PNG במאגר, מפני סטייה מגנות רק עיניים בתצוגה מקדימה. בלי ה־SVG כל תיקון פריסה מצייר מחדש את כל הכרטיסים בשקט, וב־diff רואים את המחולל ולא את המאמר.

## אילו כרטיסים קיימים

אותם שני שלבים פותרים גם שאלה שנייה: לא «איך לצייר» אלא «בשביל מה». קבוצת ה־PNG נקבעת לא לפי התיקייה `covers/` אלא לפי מודל התוכן — אותו מודל שבונה את העמודים.

```mermaid
flowchart TD
    A["covers/ שומרת את המקורות של כל המאמרים, כולל דחויים"]:::neutral --> B{"האם המאמר פורסם בבנייה הזו?"}:::neutral
    B -->|"כן"| C["ה-PNG מרונדר אל src/assets/covers/"]:::good
    B -->|"לא"| D["אין PNG: למאמר דחוי התמונה תופיע יחד עם העמוד"]:::good
```

למאמר עם תאריך עתידי יש מקור — אחרת לא היה מה לבדוק — אבל אין PNG עד שהבנייה מפרסמת אותו. תיקיית הארטיפקטים מנוקה לפני הרינדור, ולכן כרטיס של מאמר שהוחזר לעתיד או הוסתר בדגל `draft` נעלם עם הפריסה הבאה — ולא נשאר זמין בכתובת ישירה. התמונה, העמוד, הרשומה ב־sitemap והרשומה בפיד מופיעים באותה פעולה, כי יש להם מקור אחד.

## הנתיב לא נשמר בתוכן

כמו עם `layout` וכתובת העמוד, בקובץ התוכן אין שדה `cover`. את הנתיב מחשב `lib/content.js` מתוך `slug` והשפה — `/assets/covers/<slug>-<lang>.png` — ומעביר לעמוד. זה לא חיסכון בשורה אלא איסור על סוג שלם של שגיאות: כרטיס ממאמר אחר או משפה אחרת אי אפשר לבטא. שגיאת הקלדה בשם הקובץ אינה אפשרית: את השם לא כותבים ביד.

הכתובת בתחתית הכרטיס נבנית באותו כלל: `/he/dev/blog/site-09-covers-from-data/`. ההתאמה לכתובת העמוד אינה דאגה של הכותב אלא תוצאה: שניהם לוקחים `view` ו־`slug` מאותו מקום.

## עברית: מראה ותאריך מבודד

עברית נכתבת מימין לשמאל — {{RTL | right-to-left, כיוון כתיבה מהשוליים הימניים אל השמאליים}} — ושוברת כל פריסה שנכתבה בהנחה של «משמאל לימין כברירת מחדל». הכרטיס אינו יוצא מן הכלל, ואין תבנית שנייה: במחולל יש דגל שפה שהופך את הצד. נקודת הייחוס עוברת מהשוליים השמאליים לימניים, הטקסט נצמד לקצה הימני, וכך גם צ'יפי התוויות והקו.

התאריך הוא דקות נפרדת. הוא מתחיל בספרה, ולכן {{כיוון הבסיס של השורה | הצד שממנו טקסט מתחיל; בשורה שמתחילה בספרה זה הצד השמאלי, גם אם השאר כתוב בעברית}} יוצא שמאלי, והחודש נמצא בצד הלא נכון של המספר. התרופה אינה סידור מחדש של מילים אלא תווי בקרה בלתי נראים: התאריך עטוף ב־RLE וב־PDF, שאומרים לרנדרר «קרא את הקטע הזה מימין לשמאל כולו». זה בדיוק מה שרואים במקור — `‫12 בינואר 2027‬` — ועברית לא צריכה פורמט תאריך שני.

## בדיקה במקום אמון

טעות בכרטיס לא נראית בדפדפן אלא במסנג'ר של מישהו אחר, שאליו אני לא אציץ. בכל הזמן שהכרטיסים חיים באתר לא כתבו לי על כך אף פעם — ואת השתיקה אני לא מקבל כבדיקה. לכן שני השלבים מסתיימים בבדיקות.

| מה נבדק | במה | סיבה אופיינית לכשל |
| --- | --- | --- |
| המקור תואם לתוכן וקיים | `npm run check:covers` — הצעד הראשון בבנייה | תיקנתי כותרת בלי `npm run covers:svg`; שכחתי את המקור של מאמר חדש |
| ה־PNG בדיוק 1200×630 ובדיוק PNG | `scripts/check-seo.js` קורא את כותרת הקובץ | רנדרר זר, קובץ פגום, תמונה חתוכה |
| לכל כרטיס יש מאמר שפורסם | אותו `scripts/check-seo.js` | נשאר ממאמר שהוחזר לעתיד |

הגודל נבדק לפי ה־{{IHDR | בלוק הנתונים הראשון ב־PNG, שבו נשמרים רוחב וגובה התמונה}} ולא לפי תג ה־meta שלידו: תג ה־meta מצהיר על הרצוי, וכותרת הקובץ — על מה שרונדר בפועל. לכן `og:image:width` ו־`og:image:height` מוצהרים בכל מאמר, והם חייבים להתאים לקובץ.

בדיקת המקורות נעשית בלי רנדרר מקומי. `npm run check:covers` משווה את ה־SVG המחושב לזה שנמצא ב־`covers/`, בית אחר בית, ונכשלת עם הרמז «עדכנו את המקורות: npm run covers:svg». אי־ההתאמה נתפסת לפני שהבנייה מבזבזת זמן על רינדור של מאה תמונות, ובכל שלב ב־CI שאין בו Chromium ולא `resvg`.

## כמה זה עולה

- במקורות ב־git יש הרבה: בזמן הכתיבה ב־`covers/` נמצאים 180 קובצי SVG במשקל כולל של 724 KB — שלושה לכל אחד מששים המאמרים, כולל הדחויים. תיקון כותרת אחת הוא שלושה קבצים ב־commit, וב־diff משתנה לא רק המילה אלא גם שבירות השורה.
- הרעש ב־diff בולט יותר ממספר הקבצים. מאז 12 בנובמבר 2026, כשהכרטיסים הופיעו, נגעו ב־`covers/` תשעה commits — ואף לא merge commit אחד: את הקבצים מייצרת פקודה, ולכן אין מה למזג בהם. ועם זאת, שינוי כיתובי התוויות, ה־commit ‏`4933e88`, כתב מחדש 144 מקורות מתוך 180: בהיסטוריה זה תיקון גדול, אף שבמילון השתנתה מילה אחת.
- הרינדור הוא החלק היקר ביותר בבנייה: לפי מדידות מ־8 בדצמבר 2026, `npm run covers:png` לוקח 3.3 שניות מתוך 3.5 של `npm run build` כולו. ב־CI זה נסבל — שלב הבנייה כולו נכנס בחמש־עשרה שניות, והפריסה מוסיפה כאחת־עשרה — אבל משך הבנייה נקבע על ידי הרינדור ולא על ידי התוכן.
- הגופנים והרנדרר הם תלות של הבנייה ולא של התוכן: בערך מגה־בייט של גופנים והמודול המקומי `@resvg/resvg-js`; בנייה מקומית חייבת להתקין אותם.

בתמורה, בזמן הכתיבה — 132 קובצי PNG במשקל כולל של 5.6 MB ואף תמונה אחת שצריך לעדכן בנפרד מהטקסט. כרטיס לא יכול להציג כותרת של אתמול, תאריך או תווית שכבר אין במילון. תיקון הטקסט ותיקון התמונה הם פעולה אחת: את השנייה הבנייה לא תיתן לשכוח.

## סיכום המאמר התשיעי

- כרטיס נגזר מהתוכן: הכותרת והתאריך מקובץ התוכן, התוויות ושם התצוגה מהמילון, ערכת הצבעים מאסימוני התצוגה. אין לו נתונים משלו.
- שני השלבים מחלקים את העבודה לפי טבעה: מקור ה־SVG נכנס ל־commit ונבדק כטקסט, ה־PNG מרונדר בכל בנייה ונשאר ארטיפקט.
- קבוצת ה־PNG נקבעת לפי מודל התוכן, ולכן כרטיס של מאמר שלא פורסם לא קיים, ומאמר שנעלם מאבד את התמונה עם הפריסה הבאה.
- נתיב הכרטיס לא נכתב בתוכן: הוא נגזר מ־`slug` והשפה, כמו המבנה וה־URL.
- שגיאות תופסת לא העין אלא בדיקה: מקור שהתיישן או חסר — `npm run check:covers`, גודל זר וכרטיס מיותר — `scripts/check-seo.js`.
