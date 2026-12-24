---
slug: site-05-tags-as-navigation
view: dev
date: 2027-01-28
draft: true
tags: ["eleventy", "process"]
series: site-build
part: 5
translations:
  ru:
    title: "Метки вместо категорий: одно облако для статей и проектов"
    excerpt: "Категория дублировала метки и расходилась с ними: одна ось фильтрации, один словарь на три языка и страницы меток, которые появляются из данных сами."
  en:
    title: "Tags instead of categories: one cloud for articles and projects"
    excerpt: "The category duplicated the tags and drifted from them: one filtering axis, one dictionary for three languages, and tag pages that appear from the data on their own."
  he:
    title: "תגיות במקום קטגוריות: ענן אחד למאמרים ולפרויקטים"
    excerpt: "הקטגוריה שכפלה את התגיות והתרחקה מהן: ציר סינון אחד, מילון אחד לשלוש שפות ועמודי תגיות שמופיעים מהנתונים מעצמם."
---

<!-- lang:ru -->

## Категория, которая спорила с метками

Какое-то время в блоге жили две разметки одной и той же мысли. Была тематическая категория: поле `topic` в метаданных статьи со значением из шести ключей `t1`–`t6`, подписи лежали в отдельной группе словарей локализации. И были метки: одна-три штуки, ближе к содержанию. На карточке статьи рядом стояли чип категории и метки, в шапке статьи — то же самое.

Проблема была не в лишней подписи. Проблема в том, что две разметки про одно и то же расходятся, и расходятся молча. Категорию я ставил по инерции — «это инфраструктура», — а метки ставил точнее: «Podman», «Контейнеры», «SSH». Через месяц карточка сообщала одно, метки другое, и читателю приходилось решать, какой из двух подписей верить. Пока таких подписей две, у записи две оси: «главная тема» и «темы поменьше». Фильтровать по двум осям неудобно и мне, и читателю.

Поэтому категория ушла целиком: поле `topic` — из метаданных всех статей и из схемы контента, группа ключей `topics` — из словарей, чипы — с карточек главной и индекса блога и из шапок статей, стили `.blog-card__topic` и `.article__topic` — из CSS. Осталась одна ось: `tags`.

Удаление прошло без поломок: технически категория ничего не держала — ни навигации, ни адресов. Вся её цена была редакционной, а не технической.

Это пятая статья серии. В предыдущих речь шла о спецификации как рамке проекта, о двух видах на одном контенте, о трёх языках и о модели «одна страница — один файл». Метки — решение той же природы: убрать вторую разметку, чтобы первой можно было верить.

## Одна ось вместо двух

{{Метка | короткий ключ из общего словаря, который ставится в метаданные записи; подпись к нему существует только в словарях локализации}} — это не украшение карточки, а способ фильтрации. Категория отвечала на вопрос «к какому разделу относится запись», метка отвечает на вопрос «что в этой записи». Первый вопрос при трёх языках, двух видах сайта и двух типах записей почти бесполезен: разделов и так мало, и они видны в навигации. Второй вопрос читатель задаёт себе постоянно.

| Вопрос | Категория (было) | Метка (стало) |
| --- | --- | --- |
| Сколько разметки у записи | Ровно одна | От одной до трёх |
| Где живёт ключ | Поле `topic` в контенте | Поле `tags` в метаданных |
| Откуда подпись | Группа `topics` в словарях | Группа `tags.names` в словарях |
| Куда ведёт подпись | Никуда: просто текст на карточке | На страницу со всеми записями этой метки |
| Что видит читатель | Две подписи о теме на одной карточке | Одну |

Убирая категорию, я не пытался следовать моде на «теги вместо рубрик». Решение было про механику: одна разметка не может противоречить сама себе, а две могут — и обязательно начнут.

## Словарь, а не свободный ввод

Свободные метки в персональном блоге живут недолго. Появляются «podman», «Podman», «контейнеры», «container»: четыре метки об одном, и ни одна не связана с другой. Поэтому метка здесь — не строка, а ключ из закрытого словаря `tags.names` в `src/_data/i18n/*.json`, то есть в трёх файлах сразу: `ru.json`, `en.json`, `he.json`.

В контенте стоит только ключ, подпись — в словарях. Это значит, что у метки нет перевода в контент-файле: она одинакова во всех трёх языках по построению, и править её в трёх ветвях не нужно.

| Ключ | `ru` | `en` | `he` |
| --- | --- | --- | --- |
| `eleventy` | Eleventy | Eleventy | Eleventy |
| `process` | Процессы | Processes | תהליכים |
| `containers` | Контейнеры | Containers | מכולות |
| `vdi` | VDI | VDI | VDI |

Проверка одна для статей и проектов и живёт в `lib/content.js`: от одной до трёх меток, каждая — существующий ключ словаря. Неизвестный ключ или число меток вне диапазона роняют сборку до того, как Eleventy начнёт писать страницы. Это дешевле, чем искать опечатку в метке через месяц по пустой странице.

Предел в одну-три метки выбран из читаемости: облако должно читаться как набор чипов, а не превращаться в список. Четвёртая метка на карточке уже не уточняет запись, а размывает её.

```mermaid
flowchart TD
    A["Автор ставит ключ в tags"]:::neutral --> B{"Ключ есть в tags.names во всех трёх языках?"}:::neutral
    B -->|"нет"| C["Сборка падает до Eleventy"]:::bad
    B -->|"да"| D{"Меток от одной до трёх?"}:::neutral
    D -->|"нет"| C
    D -->|"да"| E["Коллекция tagPages_язык_вид"]:::neutral
    E --> F["Страница метки: заголовок из шаблона i18n, записи по убыванию даты"]:::good
    F --> G["Панель меток в индексе блога ведёт на неё же"]:::good
```

## Страница у каждой метки

Главное следствие выбора: метка не требует отдельной работы над навигацией. Страница появляется сама из данных — коллекция `tagPages_<lang>_<view>` собирается из меток, которые реально стоят у опубликованных статей этого языка и вида. Никакого ручного списка разделов и никаких пустых страниц.

Адреса тоже выводятся, а не пишутся руками: `/ru/dev/tags/containers/` для вида «Инженер», `/ru/tags/support-management/` для «Лидера», `/ru/projects/tags/vdi/` для проектов и dev-вариант для проектов «Инженера». Ссылки строят фильтры `tagUrl` и `projectTagUrl`, записи для списка отбирает `byTag`.

Одна из таких страниц — [«Контейнеры» в «Инженере»](/ru/blog/dev/tags/containers/). В её списке нет ни статей «Лидера», ни чужого языка: это не общая рубрика, а фильтр по одной оси в одном разделе.

Что на такой странице: заголовок и описание из локализованного шаблона с подстановкой подписи — в «Инженере» это «Заметки с меткой «{tag}»», для проектов — «Проекты с меткой «{tag}»». Дальше список всех записей этого языка и вида с этой меткой по убыванию даты и ссылка назад в индекс блога. Страница попадает в `sitemap.xml` как обычная индексируемая: это не служебная страница, а точка входа.

Вторая половина навигации — панель меток. Индекс блога каждого вида показывает метки, которые встречаются в его статьях, и каждая — ссылка. Текущая метка на странице метки помечена через `aria-current`, так что видно, где ты находишься. Порядок в панели — по ключу, а не по частоте: облако не переставляется от того, что вышла новая статья.

Итого одна метка появляется сразу в нескольких местах: чип в шапке статьи, метка на карточке, элемент панели, страница метки и подпись на исходнике обложки. Все они читают одно поле `tags`, и ни одному из этих мест не нужна отдельная работа.

Сколько людей приходит в статью через метку, я не знаю: аналитики на сайте нет. Оцениваю по устройству, а не по счётчикам. Метки добавляют удобства в трёх местах: панель даёт переход по теме из индекса, страница метки — готовый срез блога, а мне не нужно вести руками список разделов и следить, чтобы он не разошёлся с записями.

```mermaid
mindmap
  root(("Одна метка"))
    "Чип в шапке статьи"
    "Метка на карточке"
    "Панель меток индекса"
    "Страница метки"
    "Подпись на обложке"
```

## Одно облако на статьи и проекты

Долго правила были разные: у статьи метка — ключ из словаря с переводом в трёх файлах, у проекта — переводимая подпись технологии прямо в контенте. В интерфейсе это читалось как два разных мира: «VDI» и «Телеком» с одной стороны, «Linux» и «Podman» с другой, при том что проекты и статьи говорят об одном.

Сейчас словарь один. Метки проекта переехали из переводимых подписей в метаданные контент-файла: один ключ одинаков во всех языках и годится в обе коллекции. Словарь пополнился ключами, которые нужны были проектам, — `vdi`, `l2`, `telecom`, `streaming`, `onboarding`, `handover`, `vendor`, `knowledge`, `process`.

Подписи пришлось сократить до одного слова или аббревиатуры: «Управление поддержкой» → «Поддержка», «Spec-Driven Development» → «SDD». Причина простая: облако должно читаться как набор чипов, а не как список должностей.

Секция проектов на главной выводит облако меток проектов этого языка и вида, метки карточки и страницы проекта ведут на страницу метки проектов — например, [«VDI»](/ru/projects/lead/tags/vdi/). Отдельных коллекций при этом две — `tagPages_<lang>_<view>` и `projectTagPages_<lang>_<view>`, — но подписи берутся из одного словаря: метка называется одинаково на карточке статьи и на карточке проекта, хотя ведёт в свой раздел.

## Карточка, которая перестала быть ссылкой

Одна мелочь стоила отдельного решения. Карточка проекта была ссылкой целиком, и после того как метки на ней тоже стали ссылками, получилась ссылка внутри ссылки — невалидная разметка, по которой нельзя нормально пройти с клавиатуры.

Карточка перестала быть ссылкой. Ссылкой остался заголовок, растянутый на всю карточку через `::after`: клик по пустому месту по-прежнему открывает проект, а метки остаются самостоятельными ссылками со своим фокусом. Это тот случай, когда требование доступности и требование навигации совпали, а не подрались.

## Что это стоит

Дешёвым решение не было, и цена у него не техническая, а редакционная.

- Словарь надо пополнять в трёх файлах сразу. Забытый язык ловится проверкой паритета ключей, но подпись всё равно придумываешь трижды.
- «Правильная» метка — редакционное решение, а не автоматика: сборка скажет, что ключ существует, но не скажет, что «Десктоп» и «Linux» у одной записи пересекаются.
- При одной-трёх метках облако со временем требует чистки: часть меток становится слишком общей, часть — слишком узкой. Сокращение подписей до одного слова было первым таким проходом, но не последним.
- Порядок панели по ключу — компромисс: облако не подсказывает, чего на сайте больше. Зато оно не переставляется от новой статьи.

## Итог пятой статьи

- Метки вместо категорий — это про фильтрацию, а не про моду: одна ось не может противоречить сама себе, две расходятся.
- Метка — ключ закрытого словаря в метаданных, подпись живёт в трёх файлах локализации; неизвестный ключ и число меток вне 1–3 роняют сборку.
- Страницы меток не пишутся руками: адрес выводится из языка, вида и ключа, список — из данных, заголовок — из шаблона.
- Словарь общий для статей и проектов, поэтому облако на главной читается как один набор чипов, а подписи сокращены до одного слова.
- Цена — редакционная дисциплина: три файла на новую метку и регулярная чистка словаря.

<!-- lang:en -->

## The category that argued with the tags

For a while the blog carried two markups of the same idea. There was a thematic category: a `topic` field in the article's metadata with a value from six keys, `t1`–`t6`, whose labels lived in a separate group of the localization dictionaries. And there were tags: one to three of them, closer to the content. On an article card the category chip stood next to the tags, and the article header did the same.

The problem was not the extra label. The problem is that two markups of the same thing drift apart, and they drift silently. I set the category out of habit — “this is infrastructure” — while I set the tags more precisely: “Podman”, “Containers”, “SSH”. A month later the card said one thing and the tags another, and the reader had to decide which of the two labels to believe. As long as there are two such labels, an entry has two axes: “the main topic” and “the smaller topics”. Filtering along two axes is inconvenient for me and for the reader alike.

So the category went away entirely: the `topic` field from the metadata of every article and from the content schema, the `topics` key group from the dictionaries, the chips from the cards on the home page and the blog index and from the article headers, and the `.blog-card__topic` and `.article__topic` styles from the CSS. One axis remained: `tags`.

The removal went without breakage: technically the category held nothing up — no navigation, no addresses. Its whole cost was editorial, not technical.

This is the fifth article in the series. The earlier ones covered the spec as the project's frame, two views on one body of content, three languages, and the “one page — one file” model. Tags are a decision of the same nature: remove the second markup so that the first can be trusted.

## One axis instead of two

A {{tag | a short key from the shared dictionary that is set in an entry's metadata; its label exists only in the localization dictionaries}} is not decoration for a card but a way to filter. The category answered the question “which section does this entry belong to”; the tag answers the question “what is in this entry”. With three languages, two views of the site and two kinds of entries, the first question is nearly useless: there are few sections anyway, and they are visible in the navigation. The second question is one the reader asks constantly.

| Question | Category (before) | Tag (after) |
| --- | --- | --- |
| How many markups an entry has | Exactly one | One to three |
| Where the key lives | The `topic` field in the content | The `tags` field in the metadata |
| Where the label comes from | The `topics` group in the dictionaries | The `tags.names` group in the dictionaries |
| Where the label leads | Nowhere: just text on the card | To a page with all entries carrying this tag |
| What the reader sees | Two labels about the topic on one card | One |

In removing the category I was not trying to follow the fashion of “tags instead of sections”. The decision was about mechanics: one markup cannot contradict itself, while two can — and inevitably will.

## A dictionary, not free input

Free-form tags in a personal blog do not live long. “podman”, “Podman”, “контейнеры”, “container” appear: four tags about one thing, none linked to another. So a tag here is not a string but a key from the closed dictionary `tags.names` in `src/_data/i18n/*.json` — that is, in three files at once: `ru.json`, `en.json`, `he.json`.

Only the key sits in the content; the label sits in the dictionaries. That means a tag has no translation in the content file: it is the same in all three languages by construction, and there is no need to edit it in three branches.

| Key | `ru` | `en` | `he` |
| --- | --- | --- | --- |
| `eleventy` | Eleventy | Eleventy | Eleventy |
| `process` | Процессы | Processes | תהליכים |
| `containers` | Контейнеры | Containers | מכולות |
| `vdi` | VDI | VDI | VDI |

There is one check for articles and projects, and it lives in `lib/content.js`: one to three tags, each an existing dictionary key. An unknown key or a tag count outside the range fails the build before Eleventy starts writing pages. That is cheaper than hunting down a typo in a tag a month later on an empty page.

The limit of one to three tags was chosen for readability: the cloud should read as a set of chips rather than turn into a list. A fourth tag on a card no longer refines the entry but blurs it.

```mermaid
flowchart TD
    A["The author sets a key in tags"]:::neutral --> B{"Is the key in tags.names in all three languages?"}:::neutral
    B -->|"no"| C["The build fails before Eleventy"]:::bad
    B -->|"yes"| D{"One to three tags?"}:::neutral
    D -->|"no"| C
    D -->|"yes"| E["Collection tagPages_language_view"]:::neutral
    E --> F["Tag page: title from the i18n template, entries by date descending"]:::good
    F --> G["The tag panel in the blog index leads to it"]:::good
```

## A page for every tag

The main consequence of this choice: a tag needs no separate navigation work. The page appears on its own from the data — the `tagPages_<lang>_<view>` collection is built from the tags that actually appear on published articles of that language and view. No hand-kept list of sections and no empty pages.

Addresses are derived too, not written by hand: `/en/dev/tags/containers/` for the Engineer view, `/en/tags/support-management/` for the Leader view, `/en/projects/tags/vdi/` for projects, and a dev variant for the Engineer's projects. The `tagUrl` and `projectTagUrl` filters build the links, and the `byTag` filter selects the entries for the list.

One such page is [“Containers” in the Engineer view](/en/blog/dev/tags/containers/). Its list has neither Leader articles nor another language: it is not a general section of the site but a filter along one axis within one section.

What is on such a page: a title and description from a localized template with the label substituted — in the Engineer view it is “Notes tagged “{tag}””, for projects “Projects tagged “{tag}””. Then a list of all entries of this language and view with this tag, by date descending, and a link back to the blog index. The page lands in `sitemap.xml` as an ordinary indexable page: it is not a service page but an entry point.

The second half of the navigation is the tag panel. The blog index of each view shows the tags that occur in its articles, and each one is a link. The current tag on a tag page is marked with `aria-current`, so you can see where you are. The panel is ordered by key, not by frequency: the cloud does not reshuffle just because a new article came out.

So one tag shows up in several places at once: a chip in the article header, a tag on the card, a panel item, a tag page, and a label on the cover source. All of them read the single `tags` field, and none of them needs separate work.

How many people reach an article through a tag, I do not know: the site has no analytics. I judge by the design, not by counters. Tags add convenience in three places: the panel gives a jump by topic from the index, the tag page gives a ready-made slice of the blog, and I do not have to maintain a list of sections by hand and watch that it does not drift from the entries.

```mermaid
mindmap
  root(("One tag"))
    "Chip in the article header"
    "Tag on the card"
    "Index tag panel"
    "Tag page"
    "Label on the cover"
```

## One cloud for articles and projects

For a long time the rules were different: an article's tag was a key from the dictionary with a translation in three files, while a project's tag was a translatable technology label right in the content. In the interface this read as two different worlds: “VDI” and “Telecom” on one side, “Linux” and “Podman” on the other, even though projects and articles talk about the same things.

Now there is one dictionary. A project's tags moved from translatable labels into the content file's metadata: one key is the same in all languages and fits both collections. The dictionary gained the keys the projects needed — `vdi`, `l2`, `telecom`, `streaming`, `onboarding`, `handover`, `vendor`, `knowledge`, `process`.

The labels had to be shortened to one word or an abbreviation: “Support management” → “Support”, “Spec-Driven Development” → “SDD”. The reason is simple: the cloud should read as a set of chips, not as a list of job titles.

The projects section on the home page shows the cloud of project tags for that language and view, and the tags on a card and on a project page lead to a project tag page — for example [“VDI”](/en/projects/lead/tags/vdi/). There are two separate collections — `tagPages_<lang>_<view>` and `projectTagPages_<lang>_<view>` — but the labels come from a single dictionary: a tag is named the same on an article card and on a project card, even though it leads to its own section.

## The card that stopped being a link

One small thing needed a decision of its own. The project card was a link as a whole, and after the tags on it became links too, the result was a link inside a link — invalid markup that cannot be traversed properly from the keyboard.

The card stopped being a link. The link remained the heading, stretched over the whole card through `::after`: a click on an empty spot still opens the project, while the tags stay independent links with their own focus. This is a case where the accessibility requirement and the navigation requirement coincided instead of fighting.

## What it costs

The decision was not cheap, and its price is editorial, not technical.

- The dictionary has to be extended in three files at once. A forgotten language is caught by the key parity check, but you still invent the label three times.
- The “right” tag is an editorial decision, not automation: the build will say that a key exists, but it will not say that “Desktop” and “Linux” overlap on one entry.
- With one to three tags, the cloud needs pruning over time: some tags become too general, some too narrow. Shortening the labels to one word was the first such pass, but not the last.
- Ordering the panel by key is a compromise: the cloud does not hint at what the site has more of. In return it does not reshuffle with a new article.

## Takeaways of the fifth article

- Tags instead of categories is about filtering, not fashion: one axis cannot contradict itself, two drift apart.
- A tag is a key of a closed dictionary in the metadata, its label lives in three localization files; an unknown key or a tag count outside 1–3 fails the build.
- Tag pages are not written by hand: the address is derived from language, view and key, the list from the data, the title from a template.
- The dictionary is shared by articles and projects, so the cloud on the home page reads as one set of chips, and the labels are shortened to one word.
- The price is editorial discipline: three files for every new tag and regular pruning of the dictionary.

<!-- lang:he -->

## הקטגוריה שהתווכחה עם התגיות

במשך זמן מה חיו בבלוג שני סימונים של אותו רעיון. הייתה קטגוריה נושאית: שדה `topic` במטא־נתוני המאמר עם ערך משישה מפתחות, `t1`–`t6`, והתוויות שלהם שכנו בקבוצה נפרדת במילוני הלוקליזציה. והיו תגיות: אחת עד שלוש, קרובות יותר לתוכן. על כרטיס המאמר עמד צ׳יפ הקטגוריה לצד התגיות, ובכותרת המאמר — אותו דבר.

הבעיה לא הייתה בתווית המיותרת. הבעיה היא ששני סימונים של אותו דבר מתרחקים זה מזה, ומתרחקים בשקט. את הקטגוריה קבעתי מתוך הרגל — «זו תשתית» — ואת התגיות קבעתי בדיוק רב יותר: «Podman», «קונטיינרים», «SSH». כעבור חודש הכרטיס אמר דבר אחד והתגיות דבר אחר, והקורא נאלץ להחליט לאיזו משתי התוויות להאמין. כל עוד יש שתי תוויות כאלה, לרשומה יש שני צירים: «הנושא הראשי» ו«נושאים קטנים יותר». לסנן לפי שני צירים לא נוח לי ולא לקורא.

לכן הקטגוריה הלכה כולה: שדה `topic` — ממטא־נתוני כל המאמרים ומסכמת התוכן, קבוצת המפתחות `topics` — מהמילונים, הצ׳יפים — מכרטיסי העמוד הראשי ואינדקס הבלוג ומכותרות המאמרים, והסגנונות `.blog-card__topic` ו־`.article__topic` — מה־CSS. נשאר ציר אחד: `tags`.

ההסרה עברה בלי תקלות: מבחינה טכנית הקטגוריה לא החזיקה דבר — לא ניווט ולא כתובות. כל מחירה היה עריכתי, לא טכני.

זה המאמר החמישי בסדרה. הקודמים עסקו במפרט כמסגרת הפרויקט, בשתי תצוגות על תוכן אחד, בשלוש שפות ובמודל «עמוד אחד — קובץ אחד». התגיות הן החלטה מאותו סוג: להסיר את הסימון השני כדי שאפשר יהיה להאמין לראשון.

## ציר אחד במקום שניים

{{תגית | מפתח קצר מהמילון המשותף שנקבע במטא־נתוני הרשומה; התווית שלו קיימת רק במילוני הלוקליזציה}} היא לא קישוט לכרטיס אלא דרך לסנן. הקטגוריה ענתה על השאלה «לאיזה מדור שייכת הרשומה», והתגית עונה על השאלה «מה יש ברשומה». השאלה הראשונה, בשלוש שפות, שתי תצוגות של האתר ושני סוגי רשומות, כמעט חסרת תועלת: המדורים ממילא מעטים, והם נראים בניווט. את השאלה השנייה הקורא שואל את עצמו כל הזמן.

| שאלה | קטגוריה (לפני) | תגית (אחרי) |
| --- | --- | --- |
| כמה סימונים יש לרשומה | בדיוק אחד | אחד עד שלושה |
| איפה חי המפתח | השדה `topic` בתוכן | השדה `tags` במטא־נתונים |
| מאיפה התווית | הקבוצה `topics` במילונים | הקבוצה `tags.names` במילונים |
| לאן מובילה התווית | לשום מקום: סתם טקסט על הכרטיס | לעמוד עם כל הרשומות של התגית הזו |
| מה הקורא רואה | שתי תוויות על הנושא בכרטיס אחד | אחת |

כשהסרתי את הקטגוריה לא ניסיתי ללכת אחרי האופנה של «תגיות במקום מדורים». ההחלטה הייתה על המכניקה: סימון אחד לא יכול לסתור את עצמו, ושניים יכולים — ובהכרח יתחילו.

## מילון, לא הקלדה חופשית

תגיות חופשיות בבלוג אישי לא חיות הרבה זמן. מופיעות «podman», «Podman», «контейнеры», «container»: ארבע תגיות על אותו דבר, ואף אחת לא קשורה לאחרת. לכן תגית כאן היא לא מחרוזת אלא מפתח מהמילון הסגור `tags.names` ב־`src/_data/i18n/*.json`, כלומר בשלושה קבצים בבת אחת: `ru.json`, `en.json`, `he.json`.

בתוכן עומד רק המפתח, והתווית — במילונים. כלומר לתגית אין תרגום בקובץ התוכן: היא זהה בכל שלוש השפות מעצם הבנייה, ואין צורך לערוך אותה בשלושה ענפים.

| מפתח | `ru` | `en` | `he` |
| --- | --- | --- | --- |
| `eleventy` | Eleventy | Eleventy | Eleventy |
| `process` | Процессы | Processes | תהליכים |
| `containers` | Контейнеры | Containers | קונטיינרים |
| `vdi` | VDI | VDI | VDI |

הבדיקה אחת למאמרים ולפרויקטים, והיא חיה ב־`lib/content.js`: אחת עד שלוש תגיות, וכל אחת מפתח קיים במילון. מפתח לא מוכר או מספר תגיות מחוץ לטווח מפילים את הבנייה עוד לפני ש־Eleventy מתחיל לכתוב עמודים. זה זול יותר מלחפש שגיאת כתיב בתגית כעבור חודש לפי עמוד ריק.

הגבלה של אחת עד שלוש תגיות נבחרה בשם הקריאות: הענן צריך להיקרא כמו אוסף צ׳יפים ולא להפוך לרשימה. תגית רביעית על כרטיס כבר לא מדייקת את הרשומה אלא מטשטשת אותה.

```mermaid
flowchart TD
    A["הכותב קובע מפתח ב־tags"]:::neutral --> B{"האם המפתח קיים ב־tags.names בכל שלוש השפות?"}:::neutral
    B -->|"לא"| C["הבנייה נופלת לפני Eleventy"]:::bad
    B -->|"כן"| D{"אחת עד שלוש תגיות?"}:::neutral
    D -->|"לא"| C
    D -->|"כן"| E["האוסף tagPages_שפה_תצוגה"]:::neutral
    E --> F["עמוד תגית: כותרת מתבנית i18n, רשומות לפי תאריך יורד"]:::good
    F --> G["לוח התגיות באינדקס הבלוג מוביל אליו"]:::good
```

## עמוד לכל תגית

התוצאה העיקרית של הבחירה: תגית לא דורשת עבודת ניווט נפרדת. העמוד מופיע מעצמו מהנתונים — האוסף `tagPages_<lang>_<view>` נבנה מהתגיות שבפועל מופיעות במאמרים שפורסמו בשפה ובתצוגה האלה. בלי רשימה ידנית של מדורים ובלי עמודים ריקים.

גם הכתובות נגזרות ולא נכתבות ביד: `/he/dev/tags/containers/` לתצוגת «מהנדס», `/he/tags/support-management/` ל«מנהל», `/he/projects/tags/vdi/` לפרויקטים ווריאנט dev לפרויקטים של «מהנדס». את הקישורים בונים המסננים `tagUrl` ו־`projectTagUrl`, ואת הרשומות לרשימה בוחר `byTag`.

אחד מהעמודים האלה הוא [«קונטיינרים» בתצוגת «מהנדס»](/he/blog/dev/tags/containers/). ברשימה שלו אין מאמרים של «מנהל» ואין שפה אחרת: זה לא מדור כללי של האתר אלא מסנן לפי ציר אחד בתוך מדור אחד.

מה יש בעמוד כזה: כותרת ותיאור מתבנית מתורגמת עם הצבת התווית — ב«מהנדס» זה «רשומות עם התגית «{tag}»», לפרויקטים — «פרויקטים עם התגית «{tag}»». אחר כך רשימת כל הרשומות בשפה ובתצוגה האלה עם התגית, לפי תאריך יורד, וקישור חזרה לאינדקס הבלוג. העמוד נכנס ל־`sitemap.xml` כעמוד רגיל לאינדוקס: זה לא עמוד שירות אלא נקודת כניסה.

החצי השני של הניווט הוא לוח התגיות. אינדקס הבלוג של כל תצוגה מציג את התגיות שמופיעות במאמריה, וכל אחת מהן היא קישור. התגית הנוכחית בעמוד תגית מסומנת באמצעות `aria-current`, כך שרואים איפה אתה נמצא. הסדר בלוח הוא לפי מפתח ולא לפי שכיחות: הענן לא מסתדר מחדש רק בגלל שיצא מאמר חדש.

סך הכול תגית אחת מופיעה בכמה מקומות בבת אחת: צ׳יפ בכותרת המאמר, תגית על הכרטיס, פריט בלוח, עמוד התגית ותווית על מקור העטיפה. כולם קוראים את השדה `tags` האחד, ואף אחד מהמקומות האלה לא צריך עבודה נפרדת.

כמה אנשים מגיעים למאמר דרך תגית — אני לא יודע: באתר אין אנליטיקה. אני מעריך לפי התכנון ולא לפי מונים. התגיות מוסיפות נוחות בשלושה מקומות: הלוח נותן מעבר לפי נושא מהאינדקס, עמוד התגית הוא חתך מוכן של הבלוג, ואני לא צריך לנהל ביד רשימת מדורים ולדאוג שלא תתרחק מהרשומות.

```mermaid
mindmap
  root(("תגית אחת"))
    "צ׳יפ בכותרת המאמר"
    "תגית על הכרטיס"
    "לוח התגיות באינדקס"
    "עמוד התגית"
    "תווית על העטיפה"
```

## ענן אחד למאמרים ולפרויקטים

זמן רב הכללים היו שונים: תגית של מאמר הייתה מפתח מהמילון עם תרגום בשלושה קבצים, ותגית של פרויקט — תווית טכנולוגיה מתורגמת ישירות בתוכן. בממשק זה נקרא כשני עולמות שונים: «VDI» ו«טלקום» מצד אחד, «Linux» ו־«Podman» מצד שני, אף שהפרויקטים והמאמרים מדברים על אותו דבר.

עכשיו המילון אחד. תגיות הפרויקט עברו מתוויות מתורגמות למטא־נתונים של קובץ התוכן: מפתח אחד זהה בכל השפות ומתאים לשני האוספים. המילון התעשר במפתחות שהפרויקטים היו זקוקים להם — `vdi`, `l2`, `telecom`, `streaming`, `onboarding`, `handover`, `vendor`, `knowledge`, `process`.

התוויות נאלצו להתקצר למילה אחת או לראשי תיבות: «ניהול תמיכה» ← «תמיכה», «Spec-Driven Development» ← «SDD». הסיבה פשוטה: הענן צריך להיקרא כאוסף צ׳יפים ולא כרשימת תפקידים.

מדור הפרויקטים בעמוד הראשי מציג את ענן תגיות הפרויקטים של השפה והתצוגה, ותגיות בכרטיס ובעמוד הפרויקט מובילות לעמוד תגית של פרויקטים — למשל [«VDI»](/he/projects/lead/tags/vdi/). האוספים הנפרדים הם שניים — `tagPages_<lang>_<view>` ו־`projectTagPages_<lang>_<view>` — אבל התוויות נלקחות ממילון אחד: התגית נקראת אותו דבר על כרטיס מאמר ועל כרטיס פרויקט, אף שהיא מובילה למדור משלה.

## הכרטיס שהפסיק להיות קישור

פרט קטן אחד הצדיק החלטה משלו. כרטיס הפרויקט היה קישור שלם, ואחרי שגם התגיות עליו הפכו לקישורים התקבל קישור בתוך קישור — סימון לא תקין שאי אפשר לעבור בו כראוי מהמקלדת.

הכרטיס הפסיק להיות קישור. הקישור נשאר הכותרת, מתוחה על כל הכרטיס באמצעות `::after`: לחיצה על מקום ריק עדיין פותחת את הפרויקט, והתגיות נשארות קישורים עצמאיים עם פוקוס משלהם. זה מקרה שבו דרישת הנגישות ודרישת הניווט התיישבו ולא רבו.

## כמה זה עולה

ההחלטה לא הייתה זולה, ומחירה לא טכני אלא עריכתי.

- את המילון צריך להרחיב בשלושה קבצים בבת אחת. שפה שנשכחה נתפסת בבדיקת השוויון של המפתחות, אבל את התווית ממציאים בכל זאת שלוש פעמים.
- התגית ה«נכונה» היא החלטה עריכתית ולא אוטומציה: הבנייה תגיד שהמפתח קיים, אבל לא תגיד ש«שולחן עבודה» ו־«Linux» חופפים ברשומה אחת.
- עם אחת עד שלוש תגיות הענן דורש גיזום עם הזמן: חלק מהתגיות נעשות כלליות מדי, חלק צרות מדי. קיצור התוויות למילה אחת היה המעבר הראשון כזה, אבל לא האחרון.
- סדר הלוח לפי מפתח הוא פשרה: הענן לא רומז במה יש באתר יותר. אבל הוא לא מסתדר מחדש בגלל מאמר חדש.

## סיכום המאמר החמישי

- תגיות במקום קטגוריות — זה עניין של סינון ולא של אופנה: ציר אחד לא יכול לסתור את עצמו, שניים מתרחקים.
- תגית היא מפתח של מילון סגור במטא־נתונים, והתווית שלה חיה בשלושה קבצי לוקליזציה; מפתח לא מוכר ומספר תגיות מחוץ ל־1–3 מפילים את הבנייה.
- עמודי תגיות לא נכתבים ביד: הכתובת נגזרת משפה, תצוגה ומפתח, הרשימה — מהנתונים, הכותרת — מתבנית.
- המילון משותף למאמרים ולפרויקטים, ולכן הענן בעמוד הראשי נקרא כאוסף צ׳יפים אחד, והתוויות מקוצרות למילה אחת.
- המחיר הוא משמעת עריכתית: שלושה קבצים לכל תגית חדשה וגיזום קבוע של המילון.
