---
slug: site-03-three-languages-rtl
view: dev
date: 2027-01-20
draft: true
tags: ["i18n", "eleventy"]
series: site-build
part: 3
translations:
  ru:
    title: "Три языка — не три копии: словарь ключей и зеркальный иврит"
    excerpt: "Один контент-файл с тремя ветвями, словарь ключей с обязательным паритетом и RTL как свойство языка: как сайт говорит на трёх языках и что это стоит."
  en:
    title: "Three languages are not three copies: a key dictionary and a mirrored Hebrew"
    excerpt: "One content file with three branches, a key dictionary with enforced parity and RTL as a property of the language: how the site speaks three languages and what it costs."
  he:
    title: "שלוש שפות אינן שלושה עותקים: מילון מפתחות ועברית במראה"
    excerpt: "קובץ תוכן אחד עם שלושה ענפים, מילון מפתחות עם שוויון חובה ו־RTL כתכונה של השפה: איך האתר מדבר בשלוש שפות וכמה זה עולה."
---

<!-- lang:ru -->

## Три языка, две аудитории, один автор

Сайт двуязычен по аудитории и трёхъязычен по исполнению. Русский — язык, на котором я думаю и разговариваю с заказчиками. Английский — язык рынка, на который я выхожу. Иврит — под конкретный целевой рынок, Израиль: это моё решение под задачу, а не внешнее требование, спущенное сверху. Иврит — письмо {{RTL | right-to-left, справа налево: направление письма, при котором строка начинается у правого края}}, и это проверка вёрстки без снисхождения: страница, у которой направление зашито в разметке, выдаёт себя сразу.

Что эти языки должны дать, сформулировано коротко: поисковую выдачу для целевого рынка. Что они дали на самом деле, я не измерял — обратную связь не собирал, метрики не снимал. Задача поставлена и записана, измерение — отдельная работа, которой ещё не было. Это честнее, чем отчитываться о результатах, которых не считал.

«Перевести сайт на три языка» описывает работу, но не решение. Решение звучит иначе: у каждой страницы три языковые ветви, у интерфейса — один словарь на три языка, а совпадение между ними проверяет сборка. Это структура, и стоит она дисциплины.

В [первой статье серии](/ru/blog/dev/site-01-spec-before-code/) речь шла о спецификации как рамке проекта, во [второй](/ru/blog/dev/site-02-two-views-one-content/) — о том, как вид стал полем в данных. Три языка — третье решение из той же рамки, и оно тоже начинается с модели данных, а не с перевода.

## Один контент-файл, три ветви

Страница живёт в одном файле `content/posts/<slug>.md`. Внутри — три части: метаданные во {{front matter | блок метаданных в начале файла, между строками из трёх дефисов}}, словарный куст `translations` с ветвями `ru`, `en`, `he` (для статьи это `title` и `excerpt`) и тело, разрезанное маркерами `<!-- lang:ru -->`, `<!-- lang:en -->`, `<!-- lang:he -->`.

```mermaid
flowchart TD
    F["content/posts/site-03-three-languages-rtl.md"]:::neutral
    M["Метаданные: slug, view, date, tags — один раз на все языки"]:::neutral
    R["translations.ru и тело раздела ru"]:::neutral
    E["translations.en и тело раздела en"]:::neutral
    H["translations.he и тело раздела he"]:::neutral
    F --> M
    M --> R
    M --> E
    M --> H
    R --> P1["/ru/dev/blog/site-03-three-languages-rtl/"]:::good
    E --> P2["/en/dev/blog/site-03-three-languages-rtl/"]:::good
    H --> P3["/he/dev/blog/site-03-three-languages-rtl/, dir=rtl"]:::good
```

То, что одинаково во всех языках, — дата, вид, метки, `slug` — записано ровно один раз. То, что переводится, лежит рядом: три ветви видны в одном экране редактора, и расхождение между ними не спрятано за переключением файлов.

Ветвь обязательна. Нет `translations.he` или нет раздела `he` в теле — сборка падает до Eleventy с сообщением о файле и поле, а не выпускает страницу без половины содержания (FR-85, FR-125, `lib/content.js`). Текст, случайно оставшийся перед первым маркером, — тоже ошибка: он не относится ни к одному языку, и угадывать, куда он должен был попасть, скрипт не станет.

Соблазн был взять CMS. Причина отказа проще, чем кажется: CMS не даёт гибкости в настройке дизайна — сайт получается в тех формах, которые предусмотрел чужой шаблон, а всё, что сверх них, приходится обходить. Мне дешевле держать сайт кодом в репозитории, где разметку, стили и структуру правит агент, а не настройки чужой панели.

Вторая развилка того же выбора — переводы в отдельных ветках репозитория. Они расходятся молча: правка в русской ветке живёт своей жизнью, слияние переводов становится ручной работой, а «где английская версия этой фразы» — вопросом без ответа. Контент-файл с тремя ветвями — то же решение, что «одна страница — один файл»; о нём будет отдельная статья серии, здесь важно только, что языки — не исключение из принципа.

## Словарь ключей: паритет или упавшая сборка

Тексты интерфейса в контенте не лежат. Они в трёх JSON-файлах `src/_data/i18n/ru.json`, `en.json`, `he.json` — это и есть {{i18n | internationalization, интернационализация: вынос всех строк интерфейса в словарь, отдельный от шаблонов}}.

Структура словаря не плоская, и это не украшение:

- в корне — строки, общие для обоих видов: `name`, `nav.*`, `views.*`, `a11y.*`, `footer.*`, `projects.*`, `tags.*`;
- в ветвях `leader` и `dev` — строки своего вида, с одинаковым набором групп: `hero`, `about`, `blog`, `tags`.

Правило «строка вида не выходит за пределы своей ветви» звучит бюрократически, пока не вспомнишь, как выглядит ошибка без него: dev-страница собирается, просто с подписью от «Лидера». Ни исключения, ни красного текста — просто чужая строка в знакомом месте. Поэтому строка не дублируется в корне «на всякий случай», а переезжает туда, когда её действительно читают оба вида.

Паритет проверяется машинно. Первым шагом `npm run build` идёт `scripts/check-content.js`, и он делает четыре вещи:

| Что проверяет | Что ловит |
| --- | --- |
| Одинаковое дерево ключей в `ru`, `en`, `he` | Ключ, добавленный только в один язык |
| Существование каждой строки, которую читает шаблон | `i18n.footer.contacts`, которого нет в словаре |
| Чужую ветвь вида | dev-шаблон, читающий `leader.*`, и наоборот |
| Запись `i18n.<lang>.key` на страницах без языкового контекста | Корневую страницу и `/404.html`, которые берут подписи из словаря конкретного языка |

Последний пункт — про страницы, у которых нет «своего» языка: `/` и страница 404. Они обращаются к словарю по имени языка, `i18n.ru.views.dev`, а проверка читает это как обычный ключ `views.dev` — и требует его во всех трёх файлах. Иначе подпись на служебной странице тихо отстаёт от интерфейса; у меня так и случилось: вид переименовали 5 ноября, а подписи на `/` и `/404.html` называли его старым именем до 3 декабря.

Сейчас самопроверка печатает «113 ключей i18n × 3 языка». Это единственная цифра в статье, за которую я спокоен: её считает скрипт, а не я.

## Что обычно забывают перевести

Перевести заголовки и описания — самая простая часть. Дальше начинается то, что не бросается в глаза в русской версии.

| Строка | Где живёт | Как выглядит в трёх языках |
| --- | --- | --- |
| Имя владельца | `name` | Макс Зятнин / Max Zyatnin / מַקְס זיַאטְנִין |
| Подписи видов | `views.*` | Инженер / Engineer / מהנדס |
| Подписи для скринридера | `views.aria_*`, `a11y.*` | Переключиться на вид «Инженер» / Switch to the Engineer view / מעבר לתצוגת «מהנדס» |
| Текст пустого экрана | `blog.empty` | Когда статей нет, читатель видит фразу, а не пустоту |
| Подписи меток | `tags.names.<tag>` | Ключ один, подпись — своя в каждом языке |

Имя — хороший пример. Оно не в шаблоне и не в `site.json`: у трёх языков три разных написания, и правильное для иврита — то, которое видит читатель, а не транслитерация из русской ветви. ARIA-строки — второй пример: их никто не видит глазами, но скринридер читает именно их, и «Switch to the Engineer view» в русской озвучке — это не мелочь.

## RTL — свойство языка, а не набор хаков

В проекте нет отдельной «ивритской» таблицы стилей. Есть `dir` в словаре: `"ltr"` для русского и английского, `"rtl"` для иврита (DR-10). Шаблон подставляет его в `<html lang="…" dir="…">` — один раз на страницу, из данных, а не из условия в разметке.

Дальше работает CSS: в обоих видах вместо `left` и `right` стоят логические свойства — `margin-inline-start`, `padding-inline-end`, `inset-inline`, — и при смене направления они меняют сторону сами. Искать физические отступы по всем правилам и переопределять каждое не пришлось.

Одно место осталось физическим, и это правильно видно. Выезжающая панель инженерного вида сдвигается трансформацией по оси X, и ей нужен явный `[dir="rtl"]`-override: логического «сдвинь в сторону начала строки» в CSS нет. Одно такое исключение в стилях — честный признак того, что остальное держится на логических свойствах.

Заметных поломок при включении иврита не было, и делать из этого подвиг я не стану: страницу держат те три вещи, о которых выше, — `dir` из данных, логические свойства и одно осознанное исключение. Проверка глазами при этом остаётся: ни одна из этих вещей не доказывает, что текст читается.

Отдельный случай — обложка. Дата на ивритской обложке изолируется символами RLE/PDF: строка начинается с цифры, база направления получается левой, и месяц уезжает не на ту сторону. Приём однострочный, подробности — в статье про обложки.

## Переключатель языка, который не ведёт в 404

Частичный перевод — нормальная ситуация, а не аварийная. Поэтому переключатель языка сначала проверяет содержимое: есть ли точный адрес этой страницы в целевом языке. Если есть — ведёт туда. Если нет — на индекс того же раздела в этом языке (`dev/blog/`, `blog/`, `dev/`). Если и раздела нет — на главную языка. Лестница короткая и всегда заканчивается существующей страницей (FR-07, фильтр `switchLangUrl`).

С `hreflang` строже: разметка объявляет альтернативы только для реально существующих переводов (`altUrl`), а `x-default` указывает на английскую версию, если она есть, иначе на текущую. Объявлять несуществующую страницу как альтернативу — не оптимизация, а обещание поисковику, которого сайт не выполнит (FR-04). Тонкость: эти адреса абсолютные, поэтому проверка внутренних ссылок при сборке их не видит — фильтр сверяется с коллекцией страниц сам, а не надеется на строку в шаблоне.

## Цена дисциплины

Дешёвым это не было, и называть цену надо прямо.

- Новая подпись — три правки в трёх файлах. Копипаст между языками запрещён, потому что паритет проверяется по дереву ключей.
- Страницу нельзя выпустить на одном языке. Нет ивритской ветви — нет страницы вообще, даже русской. Это и есть механизм, которым паритет держится: сборка падает раньше читателя.
- Перевод — часть работы над текстом, а не этап после. Схема, таблица и подписи должны совпадать во всех ветвях, потому что структура статьи тоже переводится.
- Строка живёт в одном месте, и это место надо помнить. Правило «не дублируй» сначала раздражает, потом объясняет, почему правка подписи вида меняет её везде: на главной, в индексе, на странице метки и на служебной странице без языка.

Отдельно про перевод, чтобы не создавать ложного впечатления. Ветви `en` и `he` пишет модель; отдельной вычитки нет — я доверяю модели и правлю то, что замечаю при чтении. Это слабое место решения, и лучше назвать его здесь, чем получить в комментариях. Паритет ключей при этом проверяется машинно, а качество формулировок — нет, и никакая сборка его не проверит.

Взамен — ошибка ловится на сборке, а не читателем: чужая ветвь, отсутствующий ключ, потерянная языковая ветвь и расхождение подписей останавливают `npm run build` до Eleventy. Три языка — это не три копии сайта, а одна модель, у которой три выхода, и проверка стоит между ними.

## Итог третьей статьи

- Языки — часть модели контента: один файл, метаданные один раз, три обязательные ветви в `translations` и в теле.
- Отсутствие ветви — ошибка сборки, а не молчаливый пропуск: паритет держится проверкой, а не обещанием.
- Словарь `i18n` разделён на общие строки и ветви видов, а самопроверка запрещает шаблону читать чужую ветвь — иначе ошибка тихая.
- RTL — свойство языка из данных плюс логические CSS-свойства; физических исключений должно быть ровно столько, чтобы их можно было перечислить.
- Переключатель языка и `hreflang` описывают только существующие переводы, поэтому частичный перевод не превращается в 404.
- Задача у языков — поисковая выдача целевого рынка; измерение этой задачи ещё не сделано, и текст не делает вид, что сделано.

<!-- lang:en -->

## Three languages, two audiences, one author

The site is bilingual by audience and trilingual in execution. Russian is the language I think in and talk to clients in. English is the language of the market I am entering. Hebrew is for one specific target market, Israel: it is my decision for the task, not a requirement handed down from outside. Hebrew is written {{RTL | right-to-left: a writing direction in which a line starts at the right edge}}, and it is a layout test with no mercy: a page whose direction is hard-wired into the markup gives itself away at once.

What these languages are meant to deliver is stated briefly: search visibility for the target market. What they actually delivered I have not measured — I did not collect feedback and I did not take metrics. The goal is set and written down; measuring it is a separate job that has not been done yet. That is more honest than reporting results I never counted.

"Translate the site into three languages" describes the work, not the decision. The decision sounds different: every page has three language branches, the interface has one dictionary for three languages, and the build checks that they match. That is a structure, and it costs discipline.

The [first article of the series](/en/blog/dev/site-01-spec-before-code/) was about the spec as the project's frame, the [second](/en/blog/dev/site-02-two-views-one-content/) about how the view became a field in the data. Three languages are the third decision from the same frame, and it also starts with the data model, not with translation.

## One content file, three branches

A page lives in one file, `content/posts/<slug>.md`. Inside there are three parts: metadata in the {{front matter | the block of metadata at the top of a file, between lines of three dashes}}, the `translations` tree with the branches `ru`, `en`, `he` (for an article, `title` and `excerpt`) and the body, cut by the markers `<!-- lang:ru -->`, `<!-- lang:en -->`, `<!-- lang:he -->`.

```mermaid
flowchart TD
    F["content/posts/site-03-three-languages-rtl.md"]:::neutral
    M["Metadata: slug, view, date, tags — once for all languages"]:::neutral
    R["translations.ru and the ru body section"]:::neutral
    E["translations.en and the en body section"]:::neutral
    H["translations.he and the he body section"]:::neutral
    F --> M
    M --> R
    M --> E
    M --> H
    R --> P1["/ru/dev/blog/site-03-three-languages-rtl/"]:::good
    E --> P2["/en/dev/blog/site-03-three-languages-rtl/"]:::good
    H --> P3["/he/dev/blog/site-03-three-languages-rtl/, dir=rtl"]:::good
```

What is the same in all languages — date, view, tags, `slug` — is written exactly once. What is translated sits next to it: the three branches fit on one editor screen, and a mismatch between them is not hidden behind switching files.

A branch is mandatory. No `translations.he`, or no `he` section in the body — the build fails before Eleventy with a message naming the file and the field, instead of shipping a page with half its content missing (FR-85, FR-125, `lib/content.js`). Text accidentally left before the first marker is an error too: it belongs to no language, and the script will not guess where it was meant to go.

The temptation was to take a CMS. The reason I refused is simpler than it looks: a CMS gives no flexibility in tuning the design — the site comes out in the forms someone else's template foresaw, and everything beyond them has to be worked around. It is cheaper for me to keep the site as code in a repository, where an agent edits the markup, the styles and the structure, rather than the settings of someone else's panel.

The second fork of the same choice is translations in separate repository branches. They drift apart silently: an edit in the Russian branch lives its own life, merging translations becomes manual work, and "where is the English version of this phrase" becomes a question with no answer. A content file with three branches is the same decision as "one page, one file"; a separate article in the series will cover it, and here it matters only that languages are not an exception to the principle.

## The key dictionary: parity or a failed build

Interface texts do not live in the content. They are in three JSON files, `src/_data/i18n/ru.json`, `en.json`, `he.json` — that is {{i18n | internationalization: moving all interface strings into a dictionary separate from the templates}}.

The dictionary is not flat, and that is not decoration:

- at the root — strings shared by both views: `name`, `nav.*`, `views.*`, `a11y.*`, `footer.*`, `projects.*`, `tags.*`;
- in the `leader` and `dev` branches — strings of the view's own, with the same set of groups: `hero`, `about`, `blog`, `tags`.

The rule "a view's string does not leave its branch" sounds bureaucratic until you remember what the error looks like without it: a dev page builds, just with a caption from the "Leader". No exception, no red text — just someone else's string in a familiar place. That is why a string is not duplicated at the root "just in case" but moves there when both views really read it.

Parity is checked by a machine. The first step of `npm run build` is `scripts/check-content.js`, and it does four things:

| What it checks | What it catches |
| --- | --- |
| The same key tree in `ru`, `en`, `he` | A key added in one language only |
| That every string a template reads exists | `i18n.footer.contacts` that is not in the dictionary |
| A view's foreign branch | A dev template reading `leader.*`, and vice versa |
| The `i18n.<lang>.key` form on pages without a language context | The root page and `/404.html`, which take captions from the dictionary of a specific language |

The last item is about pages that have no "own" language: `/` and the 404 page. They address the dictionary by language name, `i18n.ru.views.dev`, and the check reads that as an ordinary key `views.dev` — and requires it in all three files. Otherwise a caption on a service page quietly lags behind the interface; that is exactly what happened to me: the view was renamed on 5 November, and the captions on `/` and `/404.html` called it by the old name until 3 December.

Right now the self-check prints "113 i18n keys × 3 languages". It is the only number in this article I am calm about: the script counts it, not me.

## What people usually forget to translate

Translating titles and descriptions is the easiest part. What comes next is what you do not notice in the Russian version.

| String | Where it lives | How it looks in three languages |
| --- | --- | --- |
| Owner's name | `name` | Макс Зятнин / Max Zyatnin / מַקְס זיַאטְנִין |
| View labels | `views.*` | Инженер / Engineer / מהנדס |
| Screen-reader labels | `views.aria_*`, `a11y.*` | Переключиться на вид «Инженер» / Switch to the Engineer view / מעבר לתצוגת «מהנדס» |
| Empty-state text | `blog.empty` | When there are no articles, the reader sees a phrase, not emptiness |
| Tag labels | `tags.names.<tag>` | One key, a label of its own in each language |

The name is a good example. It is not in a template and not in `site.json`: the three languages have three different spellings, and the right one for Hebrew is the one the reader sees, not a transliteration of the Russian branch. ARIA strings are the second example: nobody sees them with their eyes, but a screen reader reads exactly them, and "Switch to the Engineer view" voiced in the wrong language is no small thing.

## RTL is a property of the language, not a set of hacks

The project has no separate "Hebrew" stylesheet. There is `dir` in the dictionary: `"ltr"` for Russian and English, `"rtl"` for Hebrew (DR-10). The template puts it into `<html lang="…" dir="…">` — once per page, from data, not from a condition in the markup.

After that CSS does the work: in both views, logical properties stand in place of `left` and `right` — `margin-inline-start`, `padding-inline-end`, `inset-inline` — and when the direction changes they switch sides by themselves. I did not have to hunt for physical offsets across all the rules and override each of them.

One place stayed physical, and it is clearly visible. The sliding panel of the Engineer view moves by a transform along the X axis, and it needs an explicit `[dir="rtl"]` override: CSS has no logical "shift toward the start of the line". One such exception in the styles is an honest sign that the rest rests on logical properties.

There were no noticeable breakages when I turned Hebrew on, and I will not make a feat of it: the page is held by the three things above — `dir` from data, logical properties and one deliberate exception. Checking by eye remains, though: none of these things proves that the text reads well.

The cover is a separate case. The date on the Hebrew cover is isolated with RLE/PDF characters: the string starts with a digit, the direction base comes out left-to-right, and the month ends up on the wrong side. The trick is one line; the details are in the article about covers.

## A language switcher that does not lead to a 404

A partial translation is a normal situation, not an emergency. So the language switcher checks the content first: does the exact address of this page exist in the target language. If it does, it leads there. If not, to the index of the same section in that language (`dev/blog/`, `blog/`, `dev/`). If there is no section either, to the language's home page. The ladder is short and always ends at an existing page (FR-07, the `switchLangUrl` filter).

`hreflang` is stricter: the markup declares alternatives only for translations that really exist (`altUrl`), and `x-default` points to the English version if there is one, otherwise to the current one. Declaring a non-existent page as an alternative is not an optimization but a promise to the search engine that the site will not keep (FR-04). One subtlety: these addresses are absolute, so the internal-link check at build time does not see them — the filter checks against the page collection itself instead of trusting a string in the template.

## The price of discipline

It was not cheap, and the price should be named plainly.

- A new caption means three edits in three files. Copy-paste between languages is forbidden, because parity is checked against the key tree.
- A page cannot be released in one language. No Hebrew branch — no page at all, not even the Russian one. That is the mechanizm that holds parity: the build fails before the reader does.
- Translation is part of working on the text, not a stage after it. The diagram, the table and the captions must match across all branches, because the structure of an article is translated too.
- A string lives in one place, and you have to remember where. The "do not duplicate" rule first irritates, then explains why changing a view's caption changes it everywhere: on the home page, in the index, on a tag page and on the service page without a language.

A separate word about translation, to avoid a false impression. The `en` and `he` branches are written by a model; there is no separate proofreading — I trust the model and fix what I notice while reading. This is the weak spot of the solution, and it is better to name it here than to get it in the comments. Key parity is checked by a machine, but the quality of the wording is not, and no build will check it.

In return the error is caught at build time, not by the reader: a foreign branch, a missing key, a lost language branch and diverging captions stop `npm run build` before Eleventy. Three languages are not three copies of the site but one model with three outputs, and the check stands between them.

## Summary of the third article

- Languages are part of the content model: one file, metadata once, three mandatory branches in `translations` and in the body.
- A missing branch is a build error, not a silent skip: parity is held by a check, not by a promise.
- The `i18n` dictionary is split into shared strings and view branches, and the self-check forbids a template from reading a foreign branch — otherwise the error is silent.
- RTL is a property of the language from data plus logical CSS properties; there should be exactly as many physical exceptions as can be listed.
- The language switcher and `hreflang` describe only existing translations, so a partial translation does not turn into a 404.
- The task of the languages is search visibility for the target market; measuring that task has not been done yet, and the text does not pretend otherwise.

<!-- lang:he -->

## שלוש שפות, שני קהלים, מחבר אחד

האתר דו־לשוני לפי הקהל ותלת־לשוני לפי הביצוע. רוסית היא השפה שבה אני חושב ומדבר עם לקוחות. אנגלית היא שפת השוק שאליו אני יוצא. עברית נועדה לשוק יעד מסוים, ישראל: זו החלטה שלי לצורך המשימה, ולא דרישה חיצונית שהורדה מלמעלה. עברית נכתבת ב{{RTL | right-to-left, מימין לשמאל: כיוון כתיבה שבו השורה מתחילה בקצה הימני}}, וזו בדיקת פריסה בלי חמלה: עמוד שהכיוון שלו קבוע בתוך הסימון מסגיר את עצמו מיד.

מה השפות האלה אמורות לתת, מנוסח בקצרה: חשיפה במנועי חיפוש בשוק היעד. מה הן נתנו בפועל, לא מדדתי — לא אספתי משוב ולא הפקתי מדדים. המטרה הוגדרה ונרשמה; המדידה היא עבודה נפרדת שעוד לא נעשתה. זה הגון יותר מלדווח על תוצאות שלא ספרתי.

«לתרגם את האתר לשלוש שפות» מתאר עבודה, לא החלטה. ההחלטה נשמעת אחרת: לכל עמוד שלושה ענפי שפה, לממשק מילון אחד לשלוש שפות, וההתאמה ביניהם נבדקת בבנייה. זה מבנה, והוא עולה במשמעת.

ב[מאמר הראשון בסדרה](/he/blog/dev/site-01-spec-before-code/) דובר במפרט כמסגרת של הפרויקט, וב[שני](/he/blog/dev/site-02-two-views-one-content/) — באיך התצוגה הפכה לשדה בנתונים. שלוש שפות הן ההחלטה השלישית מאותה מסגרת, וגם היא מתחילה במודל הנתונים ולא בתרגום.

## קובץ תוכן אחד, שלושה ענפים

עמוד חי בקובץ אחד, `content/posts/<slug>.md`. בפנים שלושה חלקים: מטא־נתונים ב{{front matter | גוש מטא־נתונים בראש הקובץ, בין שורות של שלושה מקפים}}, עץ `translations` עם הענפים `ru`, `en`, `he` (במאמר אלה `title` ו־`excerpt`) וגוף שחתוך בסימונים `<!-- lang:ru -->`, `<!-- lang:en -->`, `<!-- lang:he -->`.

```mermaid
flowchart TD
    F["content/posts/site-03-three-languages-rtl.md"]:::neutral
    M["מטא־נתונים: slug, view, date, tags — פעם אחת לכל השפות"]:::neutral
    R["translations.ru וחלק הגוף ru"]:::neutral
    E["translations.en וחלק הגוף en"]:::neutral
    H["translations.he וחלק הגוף he"]:::neutral
    F --> M
    M --> R
    M --> E
    M --> H
    R --> P1["/ru/dev/blog/site-03-three-languages-rtl/"]:::good
    E --> P2["/en/dev/blog/site-03-three-languages-rtl/"]:::good
    H --> P3["/he/dev/blog/site-03-three-languages-rtl/, dir=rtl"]:::good
```

מה שזהה בכל השפות — תאריך, תצוגה, תגיות, `slug` — כתוב בדיוק פעם אחת. מה שמתורגם יושב לידו: שלושת הענפים נראים במסך עורך אחד, והפער ביניהם לא מוסתר מאחורי מעבר בין קבצים.

ענף הוא חובה. אין `translations.he` או אין חלק `he` בגוף — הבנייה נופלת לפני Eleventy עם הודעה על הקובץ והשדה, במקום לשחרר עמוד שחצי מהתוכן שלו חסר (FR-85, FR-125, `lib/content.js`). טקסט שנשאר בטעות לפני הסימון הראשון הוא אף הוא שגיאה: הוא לא שייך לשום שפה, והסקריפט לא ינחש לאן הוא נועד.

הפיתוי היה לקחת CMS. סיבת הדחייה פשוטה ממה שנראה: CMS לא נותן גמישות בעיצוב — האתר יוצא בצורות שתבנית זרה חזתה, וכל מה שמעבר להן צריך לעקוף. זול לי יותר להחזיק את האתר כקוד במאגר, שבו סוכן עורך את הסימון, הסגנונות והמבנה, ולא את ההגדרות של לוח בקרה זר.

הפיצול השני של אותה בחירה הוא תרגומים בענפים נפרדים של המאגר. הם מתפצלים בשקט: תיקון בענף הרוסי חי חיים משלו, מיזוג תרגומים הופך לעבודת יד, ו«איפה הגרסה האנגלית של המשפט הזה» נשארת שאלה בלי תשובה. קובץ תוכן עם שלושה ענפים הוא אותה החלטה כמו «עמוד אחד — קובץ אחד»; עליה יהיה מאמר נפרד בסדרה, וכאן חשוב רק שהשפות אינן חריג לעיקרון.

## מילון המפתחות: שוויון או בנייה שנופלת

טקסטי הממשק לא נמצאים בתוכן. הם בשלושה קובצי JSON, `src/_data/i18n/ru.json`, `en.json`, `he.json` — זה ה־{{i18n | internationalization, בינאום: הוצאת כל מחרוזות הממשק למילון נפרד מהתבניות}}.

המילון אינו שטוח, וזה לא קישוט:

- בשורש — מחרוזות משותפות לשתי התצוגות: `name`, `nav.*`, `views.*`, `a11y.*`, `footer.*`, `projects.*`, `tags.*`;
- בענפים `leader` ו־`dev` — מחרוזות של התצוגה עצמה, עם אותה קבוצת קבוצות: `hero`, `about`, `blog`, `tags`.

הכלל «מחרוזת של תצוגה לא יוצאת מהענף שלה» נשמע בירוקרטי עד שנזכרים איך נראית השגיאה בלעדיו: עמוד dev נבנה, רק עם כיתוב של «המנהל». בלי חריגה, בלי טקסט אדום — סתם מחרוזת זרה במקום מוכר. לכן מחרוזת לא משוכפלת בשורש «ליתר ביטחון», אלא עוברת לשם כשבאמת קוראות אותה שתי התצוגות.

השוויון נבדק במכונה. הצעד הראשון של `npm run build` הוא `scripts/check-content.js`, והוא עושה ארבעה דברים:

| מה נבדק | מה נתפס |
| --- | --- |
| אותו עץ מפתחות ב־`ru`, `en`, `he` | מפתח שנוסף בשפה אחת בלבד |
| שכל מחרוזת שהתבנית קוראת קיימת | `i18n.footer.contacts` שאינו במילון |
| ענף זר של תצוגה | תבנית dev שקוראת `leader.*`, ולהפך |
| הרישום `i18n.<lang>.key` בעמודים בלי הקשר שפה | עמוד השורש ו־`/404.html`, שלוקחים כיתובים ממילון של שפה מסוימת |

הסעיף האחרון נוגע לעמודים שאין להם שפה «משלהם»: `/` ועמוד 404. הם פונים למילון לפי שם השפה, `i18n.ru.views.dev`, והבדיקה קוראת את זה כמפתח רגיל `views.dev` — ודורשת אותו בשלושת הקבצים. אחרת כיתוב בעמוד שירות נשאר בשקט מאחורי הממשק; כך בדיוק קרה לי: התצוגה שונתה ב־5 בנובמבר, והכיתובים ב־`/` וב־`/404.html` קראו לה בשם הישן עד 3 בדצמבר.

כרגע הבדיקה העצמית מדפיסה «113 מפתחות i18n × 3 שפות». זה המספר היחיד במאמר שאני רגוע לגביו: הסקריפט סופר אותו, לא אני.

## מה בדרך כלל שוכחים לתרגם

לתרגם כותרות ותיאורים זה החלק הקל. אחריו מתחיל מה שלא בולט בגרסה הרוסית.

| מחרוזת | איפה היא חיה | איך היא נראית בשלוש שפות |
| --- | --- | --- |
| שם הבעלים | `name` | Макс Зятнин / Max Zyatnin / מַקְס זיַאטְנִין |
| כיתובי תצוגות | `views.*` | Инженер / Engineer / מהנדס |
| כיתובים לקורא מסך | `views.aria_*`, `a11y.*` | Переключиться на вид «Инженер» / Switch to the Engineer view / מעבר לתצוגת «מהנדס» |
| טקסט מסך ריק | `blog.empty` | כשאין מאמרים, הקורא רואה משפט ולא ריקנות |
| כיתובי תגיות | `tags.names.<tag>` | מפתח אחד, כיתוב משלו בכל שפה |

השם הוא דוגמה טובה. הוא לא בתבנית ולא ב־`site.json`: לשלוש השפות שלוש כתיבות שונות, והנכונה לעברית היא זו שהקורא רואה, ולא תעתיק מהענף הרוסי. מחרוזות ARIA הן הדוגמה השנייה: איש לא רואה אותן בעיניים, אבל קורא מסך קורא בדיוק אותן, ו«Switch to the Engineer view» שמוקרא בשפה הלא נכונה אינו עניין של מה בכך.

## RTL הוא תכונה של השפה, לא אוסף פטנטים

בפרויקט אין גיליון סגנונות «עברי» נפרד. יש `dir` במילון: `"ltr"` לרוסית ולאנגלית, `"rtl"` לעברית (DR-10). התבנית מציבה אותו ב־`<html lang="…" dir="…">` — פעם אחת בעמוד, מהנתונים ולא מתנאי בסימון.

משם ממשיך ה־CSS: בשתי התצוגות במקום `left` ו־`right` עומדות תכונות לוגיות — `margin-inline-start`, `padding-inline-end`, `inset-inline` — וכשהכיוון מתהפך הן מחליפות צד מעצמן. לא הייתי צריך לחפש הזחות פיזיות בין כל הכללים ולדרוס כל אחת מהן.

מקום אחד נשאר פיזי, וזה נראה בבירור. הלוח הנפתח של תצוגת «מהנדס» נע בטרנספורם לאורך ציר X, והוא זקוק לדריסה מפורשת `[dir="rtl"]`: ב־CSS אין «הזז לכיוון תחילת השורה» לוגי. חריגה אחת כזו בסגנונות היא סימן אמין לכך שכל השאר נשען על תכונות לוגיות.

לא היו שברים בולטים כשהפעלתי עברית, ואני לא אעשה מזה מעשה גבורה: את העמוד מחזיקים שלושת הדברים שלמעלה — `dir` מהנתונים, תכונות לוגיות וחריגה מודעת אחת. בדיקה בעיניים נשארת בכל זאת: אף אחד מהדברים האלה לא מוכיח שהטקסט נקרא היטב.

מקרה נפרד הוא העטיפה. התאריך בעטיפה העברית מבודד בתווי RLE/PDF: המחרוזת מתחילה בספרה, בסיס הכיוון יוצא משמאל לימין, והחודש נודד לצד הלא נכון. הטריק הוא שורה אחת; הפרטים — במאמר על העטיפות.

## מחליף שפה שלא מוביל ל־404

תרגום חלקי הוא מצב רגיל, לא חירום. לכן מחליף השפה בודק קודם את התוכן: האם הכתובת המדויקת של העמוד קיימת בשפת היעד. אם כן — מוביל אליה. אם לא — לאינדקס של אותו מדור באותה שפה (`dev/blog/`, `blog/`, `dev/`). ואם אין גם מדור — לעמוד הראשי של השפה. הסולם קצר ותמיד מסתיים בעמוד קיים (FR-07, המסנן `switchLangUrl`).

עם `hreflang` מחמירים יותר: הסימון מצהיר על חלופות רק לתרגומים שקיימים באמת (`altUrl`), ו־`x-default` מצביע על הגרסה האנגלית אם יש, ואחרת על הנוכחית. להצהיר על עמוד לא קיים כחלופה אינו אופטימיזציה אלא הבטחה למנוע החיפוש שהאתר לא יעמוד בה (FR-04). הערה אחת: הכתובות האלה מוחלטות, ולכן בדיקת הקישורים הפנימיים בבנייה לא רואה אותן — המסנן מצליב מול אוסף העמודים בעצמו ולא סומך על מחרוזת בתבנית.

## מחיר המשמעת

זה לא היה זול, ואת המחיר צריך לנקוב בגלוי.

- כיתוב חדש הוא שלושה תיקונים בשלושה קבצים. העתק־הדבק בין שפות אסור, כי השוויון נבדק לפי עץ המפתחות.
- אי אפשר לשחרר עמוד בשפה אחת. אין ענף עברי — אין עמוד בכלל, אפילו לא רוסי. זה המנגנון שמחזיק את השוויון: הבנייה נופלת לפני הקורא.
- תרגום הוא חלק מהעבודה על הטקסט, לא שלב אחריה. התרשים, הטבלה והכיתובים חייבים להתאים בכל הענפים, כי גם מבנה המאמר מתורגם.
- מחרוזת חיה במקום אחד, ואת המקום הזה צריך לזכור. הכלל «אל תשכפל» קודם מרגיז, ואחר כך מסביר למה תיקון של כיתוב תצוגה משנה אותו בכל מקום: בעמוד הראשי, באינדקס, בעמוד תגית ובעמוד השירות בלי שפה.

עוד מילה על התרגום, כדי לא ליצור רושם כוזב. ענפי `en` ו־`he` נכתבים על ידי מודל; אין הגהה נפרדת — אני סומך על המודל ומתקן את מה שאני מבחין בו בקריאה. זו נקודת התורפה של הפתרון, וטוב לנקוב בה כאן מאשר לקבל אותה בתגובות. שוויון המפתחות נבדק במכונה, אבל איכות הניסוח לא, ושום בנייה לא תבדוק אותה.

בתמורה השגיאה נתפסת בבנייה ולא אצל הקורא: ענף זר, מפתח חסר, ענף שפה שאבד וכיתובים שסטו עוצרים את `npm run build` לפני Eleventy. שלוש שפות אינן שלושה עותקים של האתר אלא מודל אחד עם שלוש יציאות, והבדיקה עומדת ביניהן.

## סיכום המאמר השלישי

- שפות הן חלק ממודל התוכן: קובץ אחד, מטא־נתונים פעם אחת, שלושה ענפי חובה ב־`translations` ובגוף.
- ענף חסר הוא שגיאת בנייה ולא דילוג שקט: השוויון מוחזק בבדיקה ולא בהבטחה.
- מילון ה־`i18n` מחולק למחרוזות משותפות ולענפי תצוגות, והבדיקה העצמית אוסרת על תבנית לקרוא ענף זר — אחרת השגיאה שקטה.
- RTL הוא תכונה של השפה מהנתונים ועוד תכונות CSS לוגיות; חריגות פיזיות צריכות להיות בדיוק כמה שאפשר למנות.
- מחליף השפה ו־`hreflang` מתארים רק תרגומים קיימים, ולכן תרגום חלקי לא הופך ל־404.
- משימת השפות היא חשיפה בחיפוש בשוק היעד; מדידת המשימה הזו עוד לא נעשתה, והטקסט לא מעמיד פנים שכן.
