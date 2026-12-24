---
slug: site-10-links-to-unpublished
view: dev
date: 2027-02-17
draft: true
tags: ["eleventy", "automation"]
series: site-build
part: 10
translations:
  ru:
    title: "Ссылка на ещё не вышедшую статью, которая не роняет сборку"
    excerpt: "Серия пишется заранее, и обычная ссылка на будущую часть роняла сборку. О том, как два прохода модели контента развели «адрес существует» и «страница вышла»."
  en:
    title: "A link to an article that is not out yet, and does not break the build"
    excerpt: "The series is written in advance, and an ordinary link to a future part used to break the build. How two passes of the content model separated “the address exists” from “the page is out”."
  he:
    title: "קישור למאמר שעוד לא יצא, שלא מפיל את הבנייה"
    excerpt: "הסדרה נכתבת מראש, וקישור רגיל לחלק עתידי הפיל את הבנייה. איך שני מעברים של מודל התוכן הפרידו בין «הכתובת קיימת» ל«העמוד יצא»."
---

<!-- lang:ru -->

## Ситуация, которую создала сама серия

Серия статей о сборке этого сайта пишется заранее. Двенадцать частей лежат в репозитории и выходят по одной каждые четыре дня: [первая](/ru/blog/dev/site-01-spec-before-code/) — 12 января, десятая, которую вы читаете, — 17 февраля. Пока S-10 выходит, S-11 и S-12 уже написаны и ждут своей даты.

И тут выясняется, что текст ждать не хочет. В статье про ссылки хочется сослаться на статью про SEO, в статье про SEO — на статью про обложки. Ссылка — не украшение и не авторская привычка: она заменяет абзац «об этом как-нибудь потом» конкретным адресом. Читателю, который пришёл из поисковика в середину серии, ссылка говорит, что продолжение уже написано, а не обещано.

Я поставил обычную ссылку. Сборка упала.

Причём упала она на проверке внутренних ссылок, и проверка работала правильно: такого адреса в сборке не было. Неправильной была ситуация. В контенте ссылка есть, страницы нет, и виноват в этом не опечатка, а календарь.

К тому времени в репозитории уже была одна статья, которая из-за этого не собиралась, — [«Spec-driven development в работе лида поддержки»](/ru/blog/lead/sdd-in-support-management/). В ней стояли три ссылки на части серии, выходящие в декабре и январе, — по три в каждом из трёх языков, девять мест в тексте. Чтобы статья собралась, ссылки сняли. Когда у этих частей появились контент-файлы, они вернулись одной правкой, и в диффе снова девять строк: те же три ссылки в трёх языковых ветвях. Именно поэтому получилось требование, а не обходной путь в тексте.

## Два требования, которые столкнулись

Столкнулись не автор и инструмент, а два требования, каждое из которых верно.

| Требование | Что утверждает | Что из этого следует |
| --- | --- | --- |
| FR-123, шлюз публикации | статья с датой в будущем не существует для читателя: ни страницы, ни записи в коллекциях, ни строки в лентах и карте сайта | цели ссылки в этой сборке физически нет |
| FR-117, SEO из того же источника | сборка падает, если артефакты расходятся с фактическими страницами; проверка внутренних ссылок — часть этой проверки | битый якорь обязан ронять сборку |
| FR-128, ссылка на будущую страницу | обычная ссылка на страницу, которую эта сборка не публикует, выходит без якоря | решение принимает рендер, а не автор |

Третье требование не отменяет первые два, а разводит их по разным вопросам. Шлюз публикации отвечает на вопрос «что увидит читатель». Проверка ссылок — на вопрос «существует ли такой адрес в контенте». Пока оба вопроса задавались на одном шаге, ответы конфликтовали.

Здесь была красная линия, и я обозначил её сразу: проверку ослаблять нельзя. Соблазн понятный — научить проверку не ругаться на ссылки, цель которых не нашлась. Две строки кода, и сборка зелёная. Но тогда опечатка вроде `/ru/blog/dev/site-11-linki/` перестала бы ловиться, а правило «ссылка на будущее разрешена» превратилось бы в правило «внутренние ссылки не проверяются». Это уже не решение, а отключение проверки.

## Где была ошибка

Ошибка была не в проверке и не в шлюзе, а в порядке работы {{модели контента | модуль `lib/content.js`, который читает контент-файлы, проверяет их, применяет шлюз публикации и выводит URL каждой страницы}}.

Раньше модель отбрасывала неопубликованную статью сразу при чтении файла. Для выдачи это правильно и так и осталось: у отложенной статьи нет ни страницы, ни записи в коллекциях, и она не может протечь в список блога, на страницу метки, в ленту или в sitemap. Шлюз — это {{шлюз публикации | правило, по которому статья с будущей датой или с `draft: true` не попадает в сборку}}, и живёт он там, где читается файл.

Но к моменту рендера тела страница S-11 уже нигде не существовала. Её адрес нельзя было отличить от опечатки: модель забыла про страницу до того, как её об этом спросили. Проверка ссылок была права ровно потому, что модель уже выбросила будущее.

## Модель контента в два прохода

```mermaid
flowchart TD
  A["контент-файлы content/posts/*.md"] --> B["проход 1: разбор и валидация"]
  B --> C["дескрипторы всех страниц, включая отложенные"]
  C --> D["шаг 2: два набора маршрутов"]
  D --> E["known — всё, что задаёт контент"]
  D --> F["published — что пишет эта сборка"]
  E --> G["проход 3: рендер тел"]
  F --> G
  G --> H["страницы сборки"]:::good
```

Первый проход — {{дескрипторы | разобранное описание страницы: метаданные, переводы, тела по языкам и признак публикации, но ещё без URL для шаблона и без готового HTML}}. Это разбор и валидация всех контент-файлов, включая те, что не пройдут шлюз: `slug`, вид, метки, три языковые ветви, тела по языкам, признак публикации. Дескриптор ещё не страница, но он знает всё, что нужно, чтобы ответить на вопрос «такой адрес в контенте есть».

Второй шаг — два набора {{маршрутов | адресов страниц сайта, например `/ru/blog/dev/moya-statya/`}}. Набор `known` собирает всё, что задаёт контент: каждая страница каждого языка обоих видов плюс страницы меток. Набор `published` — только то, что эта сборка действительно пишет. Наборы строятся по всему контенту сразу, а не по одной статье, поэтому ссылка из S-10 на S-11 проверяется независимо от того, какая статья рендерится первой.

Третий шаг — рендер тел. Только здесь дескрипторы становятся страницами, и только здесь вызывается markdown. Порядок стал жёстким: сначала весь контент, потом рендер.

## Наборы идут в окружение, а не в переменную модуля

Наборы передаются в рендер через окружение markdown-it: `md.render(body, { linkTargets })`. Правило в `lib/markdown.js` читает их из `state.env.linkTargets`.

Глобальная переменная модуля была бы короче на две строки и стоила бы двух вещей. Первая: результат зависел бы от порядка рендера — страница, отрендеренная до того, как наборы посчитаны, получила бы неверный ответ. Вторая: повторный рендер одной страницы получил бы чужие наборы, а в предпросмотре `eleventy --serve` модель перечитывается на каждое изменение контента, и состояние между вызовами пришлось бы подчищать руками. Окружение — это состояние одного вызова рендера, и ничего больше.

## Развилка внутри рендера

```mermaid
flowchart TD
  L["ссылка в теле статьи"] --> K{"маршрут есть в known?"}
  K -->|"нет"| X["якорь остаётся: опечатка, сборку роняет check-seo"]:::bad
  K -->|"да"| P{"маршрут есть в published?"}
  P -->|"да"| Y["обычная ссылка"]:::good
  P -->|"нет"| Z["якорь снят, текст остался"]:::neutral
```

Сравнение идёт по маршруту: якорь и параметры запроса отбрасываются перед сверкой, поэтому ссылка на раздел внутри страницы подчиняется тому же правилу. Снимается пара токенов — открытие и закрытие ссылки, — а содержимое остаётся: если внутри ссылки было изображение или выделение, читатель их не потеряет.

## Что видит автор

| Что написано в контенте | Сборка без опубликованной цели | Сборка с опубликованной целью |
| --- | --- | --- |
| ссылка на опубликованную страницу | обычная ссылка | обычная ссылка |
| ссылка на отложенную статью или черновик | только текст ссылки | обычная ссылка |
| ссылка на страницу метки, которой ещё нет | только текст | обычная ссылка |
| ссылка с опечаткой в адресе | остаётся ссылкой, сборка падает | остаётся ссылкой, сборка падает |

Последняя строка — то, ради чего вся работа. Опечатка остаётся ссылкой и по-прежнему роняет `check-seo.js`, потому что набор `known` строится из контента, а не из факта «страница не нашлась». Проверка внутренних ссылок не ослабла ни на строку.

Предпросмотр ведёт себя отдельно: `npm run dev` и сборка с `INCLUDE_FUTURE=1` показывают отложенные статьи, а значит цель там уже опубликована и ссылка работает. Это ещё один повод не держать в тексте условную разметку под конкретный вид сборки.

## То же правило для меток и расшифровок

Страницы меток собираются по тому же принципу: метка отложенной статьи попадает в `known`, но не в `published`, поэтому ссылка на её страницу метки ведёт себя как ссылка на саму статью — до дня выхода остаётся текстом. Отдельного правила не понадобилось: наборы маршрутов общие, а значит и решение общее.

{{Балун | выноска с определением термина, которая открывается по наведению и по фокусу с клавиатуры, без JavaScript}} рендерится тем же окружением, что и текст страницы, поэтому ссылка внутри расшифровки подчиняется FR-128 без исключений: если определение ссылается на будущую статью, в нём останется текст, а не битый якорь.

## Что это стоило

Работы было на день, и это был известный день, а не дефект, найденный в проде. Цена честная, и её стоит назвать:

- модель контента усложнилась на один проход: появилось промежуточное представление — дескриптор, которого раньше не было;
- появилось требование к порядку работы: тело нельзя рендерить лениво, по требованию шаблона, потому что наборы должны быть известны до первого вызова;
- наборы считаются по всему контенту при каждой загрузке модели — при нынешнем объёме это незаметно, но это линейная работа, которая раньше не делалась.

Взамен серия перестала зависеть от порядка выпуска. Ссылаться на будущую часть можно в тот день, когда она написана, а не в тот день, когда вышла. Текст правится один раз, и разметка переживает смену дат.

## Итог десятой статьи

Требование звучит как поблажка автору, а на деле разводит две проверки по их собственным вопросам. Шлюз публикации отвечает за читателя: отложенной статьи для него нет. Проверка ссылок отвечает за контент: адрес, которого не задаёт ни один файл, — опечатка, и сборка обязана упасть. Пока оба ответа вычислялись на одном шаге, они мешали друг другу; после разделения на два прохода и два набора маршрутов каждый занимается своим делом.

Мне это решение нравится не тем, что удобное, а тем, что его цена видна. Появился лишний проход и требование к порядку — и взамен исчез целый класс правок «снять ссылку, а через месяц поставить обратно». Пример — в этом тексте: адрес `/ru/blog/dev/site-11-agent-in-editorial-flow/` пока стоит обычным текстом и живой ссылкой станет в том коммите, где появится файл одиннадцатой части, без правки самой статьи.

<!-- lang:en -->

## A situation the series created for itself

The series about building this site is written in advance. All twelve parts sit in the repository and come out one every four days: [the first](/en/blog/dev/site-01-spec-before-code/) on 12 January, the tenth, the one you are reading, on 17 February. While S-10 goes out, S-11 and S-12 are already written and waiting for their dates.

And here it turns out that the text does not want to wait. In the article about links I want to point to the article about SEO, and in the SEO article to the one about covers. A link is not decoration or an author's habit: it replaces a paragraph of "more on that some other time" with a concrete address. For a reader who came from a search engine into the middle of the series, a link says that the continuation is already written, not promised.

I put in an ordinary link. The build failed.

It failed on the internal link check, and the check was right: there was no such address in the build. The situation was what was wrong. The content has a link, the page does not exist, and the culprit is not a typo but the calendar.

By then the repository already had one article that would not build because of this — [«Spec-driven development in a support lead's work»](/en/blog/lead/sdd-in-support-management/). It had three links to parts of the series coming out in December and January — three in each of the three languages, nine places in the text. To make the article build, the links were removed. When those parts got their content files, the links came back in a single edit, and the diff again showed nine lines: the same three links in three language branches. That is why the result was a requirement and not a workaround in the text.

## Two requirements that collided

It was not the author against the tool but two requirements, each of them correct.

| Requirement | What it states | What follows |
| --- | --- | --- |
| FR-123, publication gate | an article with a future date does not exist for the reader: no page, no entry in collections, no row in feeds or the sitemap | the link target physically is not in this build |
| FR-117, SEO from the same source | the build fails if artifacts diverge from the actual pages; the internal link check is part of that check | a broken anchor must fail the build |
| FR-128, link to a future page | an ordinary link to a page this build does not publish comes out without the anchor | the render decides, not the author |

The third requirement does not cancel the first two; it separates them by the question each one answers. The publication gate answers "what will the reader see". The link check answers "does such an address exist in the content". As long as both questions were asked at the same step, the answers conflicted.

There was a red line here, and I drew it at once: the check must not be weakened. The temptation is understandable — teach the check to stay quiet about links whose target was not found. Two lines of code, and the build is green. But then a typo like `/en/blog/dev/site-11-linki/` would stop being caught, and the rule "a link to the future is allowed" would turn into the rule "internal links are not checked". That is no longer a solution but switching the check off.

## Where the mistake was

The mistake was neither in the check nor in the gate, but in the order of work of the {{content model | the `lib/content.js` module that reads content files, validates them, applies the publication gate and derives the URL of every page}}.

The model used to drop an unpublished article right when reading the file. For the output that is correct and it stayed that way: a postponed article has no page and no entry in collections, and it cannot leak into the blog list, a tag page, a feed or the sitemap. The gate is the {{publication gate | the rule by which an article with a future date or with `draft: true` stays out of the build}}, and it lives where the file is read.

But by the time the body was rendered, the S-11 page no longer existed anywhere. Its address could not be told apart from a typo: the model had forgotten the page before anyone asked it about it. The link check was right precisely because the model had already thrown the future away.

## A content model in two passes

```mermaid
flowchart TD
  A["content files content/posts/*.md"] --> B["pass 1: parse and validate"]
  B --> C["descriptors of all pages, including postponed ones"]
  C --> D["step 2: two sets of routes"]
  D --> E["known — everything the content defines"]
  D --> F["published — what this build writes"]
  E --> G["pass 3: render the bodies"]
  F --> G
  G --> H["pages of the build"]:::good
```

The first pass produces {{descriptors | a parsed description of a page: metadata, translations, bodies by language and the publication flag, but still without a URL for the template and without ready HTML}}. This is parsing and validation of all content files, including those that will not pass the gate: `slug`, view, tags, three language branches, bodies by language, the publication flag. A descriptor is not yet a page, but it knows everything needed to answer the question "such an address exists in the content".

The second step builds two sets of {{routes | addresses of site pages, for example `/en/blog/dev/my-article/`}}. The `known` set collects everything the content defines: every page in every language of both views, plus tag pages. The `published` set holds only what this build actually writes. The sets are built over all the content at once, not per article, so a link from S-10 to S-11 is checked regardless of which article is rendered first.

The third step renders the bodies. Only here do descriptors become pages, and only here is markdown invoked. The order became strict: all the content first, rendering after.

## The sets go into the environment, not into a module variable

The sets are passed to the render through the markdown-it environment: `md.render(body, { linkTargets })`. The rule in `lib/markdown.js` reads them from `state.env.linkTargets`.

A module-level global would be two lines shorter and would cost two things. First: the result would depend on render order — a page rendered before the sets were computed would get the wrong answer. Second: re-rendering one page would pick up someone else's sets, and in the `eleventy --serve` preview the model is reloaded on every content change, so the state between calls would have to be cleaned up by hand. The environment is the state of a single render call, and nothing more.

## The decision inside the render

```mermaid
flowchart TD
  L["a link in the article body"] --> K{"is the route in known?"}
  K -->|"no"| X["the anchor stays: a typo, check-seo fails the build"]:::bad
  K -->|"yes"| P{"is the route in published?"}
  P -->|"yes"| Y["an ordinary link"]:::good
  P -->|"no"| Z["the anchor is removed, the text stays"]:::neutral
```

The comparison is by route: the fragment and query parameters are dropped before matching, so a link to a section inside a page follows the same rule. What is removed is a pair of tokens — the opening and the closing of the link — and the content stays: if the link contained an image or emphasis, the reader does not lose it.

## What the author sees

| What is written in the content | Build without the published target | Build with the published target |
| --- | --- | --- |
| a link to a published page | ordinary link | ordinary link |
| a link to a postponed article or a draft | link text only | ordinary link |
| a link to a tag page that does not exist yet | text only | ordinary link |
| a link with a typo in the address | stays a link, the build fails | stays a link, the build fails |

The last row is what the whole effort is for. A typo stays a link and still fails `check-seo.js`, because the `known` set is built from the content, not from the fact that "the page was not found". The internal link check has not been weakened by a single line.

The preview behaves separately: `npm run dev` and a build with `INCLUDE_FUTURE=1` show postponed articles, so the target is already published there and the link works. That is one more reason not to keep conditional markup in the text for a particular kind of build.

## The same rule for tags and explanations

Tag pages are built on the same principle: the tag of a postponed article lands in `known` but not in `published`, so a link to its tag page behaves like a link to the article itself — until the release day it stays text. No separate rule was needed: the route sets are shared, and so is the decision.

A {{balloon | a callout with a definition of a term that opens on hover and on keyboard focus, without JavaScript}} is rendered by the same environment as the page text, so a link inside an explanation follows FR-128 without exceptions: if a definition points to a future article, it keeps the text rather than a broken anchor.

## What it cost

The work took a day, and it was a known day, not a defect found in production. The price is honest, and worth naming:

- the content model got one pass more complicated: an intermediate representation appeared — the descriptor, which did not exist before;
- a requirement on the order of work appeared: the body cannot be rendered lazily, on demand from a template, because the sets must be known before the first call;
- the sets are computed over all the content on every model load — at the current volume it is unnoticeable, but it is linear work that was not done before.

In return the series stopped depending on release order. You can link to a future part on the day it is written, not on the day it comes out. The text is edited once, and the markup survives the change of dates.

## Summing up the tenth article

The requirement sounds like a concession to the author, but in fact it separates two checks by their own questions. The publication gate answers for the reader: for them a postponed article does not exist. The link check answers for the content: an address that no file defines is a typo, and the build must fail. While both answers were computed at the same step, they got in each other's way; after splitting into two passes and two route sets, each does its own job.

I like this solution not because it is convenient but because its price is visible. An extra pass and an order requirement appeared — and in return a whole class of edits, "remove the link and put it back in a month", disappeared. An example is in this very text: the link to the [eleventh part](/en/blog/dev/site-11-agent-in-editorial-flow/) is written as ordinary markup and works because the target file is in the repository, with no edit to the article itself.

<!-- lang:he -->

## מצב שהסדרה יצרה לעצמה

הסדרה על בניית האתר הזה נכתבת מראש. שנים־עשר החלקים מונחים במאגר ויוצאים אחד לארבעה ימים: [הראשון](/he/blog/dev/site-01-spec-before-code/) ב־12 בינואר, העשירי, זה שאתם קוראים, ב־17 בפברואר. בזמן ש־S-10 יוצא, S-11 ו־S-12 כבר כתובים וממתינים לתאריך שלהם.

ואז מתברר שהטקסט לא רוצה לחכות. במאמר על קישורים רוצים להפנות למאמר על SEO, ובמאמר על SEO — למאמר על העטיפות. קישור הוא לא קישוט ולא הרגל של כותב: הוא מחליף פסקה של «על זה בהזדמנות אחרת» בכתובת מוחשית. לקורא שהגיע ממנוע חיפוש לאמצע הסדרה הקישור אומר שההמשך כבר כתוב, לא רק מובטח.

שמתי קישור רגיל. הבנייה נפלה.

היא נפלה בבדיקת הקישורים הפנימיים, והבדיקה צדקה: כתובת כזו לא הייתה בבנייה. המצב היה שגוי. בתוכן יש קישור, העמוד לא קיים, והאשם אינו שגיאת הקלדה אלא לוח השנה.

כבר אז היה במאגר מאמר אחד שבגלל זה לא נבנה — [«Spec-driven development בעבודת מנהל תמיכה»](/he/blog/lead/sdd-in-support-management/). היו בו שלושה קישורים לחלקי הסדרה שיוצאים בדצמבר ובינואר — שלושה בכל אחת משלוש השפות, תשעה מקומות בטקסט. כדי שהמאמר ייבנה, הקישורים הוסרו. כשלחלקים האלה נוצרו קובצי תוכן, הקישורים חזרו בעריכה אחת, וב־diff שוב תשע שורות: אותם שלושה קישורים בשלושת ענפי השפה. בגלל זה נולדה דרישה ולא עקיפה בתוך הטקסט.

## שתי דרישות שהתנגשו

לא כותב מול כלי התנגשו כאן, אלא שתי דרישות, וכל אחת מהן נכונה.

| דרישה | מה היא קובעת | מה נובע מכך |
| --- | --- | --- |
| FR-123, שער הפרסום | מאמר עם תאריך עתידי אינו קיים עבור הקורא: אין עמוד, אין רשומה באוספים, אין שורה בפידים ובמפת האתר | יעד הקישור פשוט אינו בבנייה הזו |
| FR-117, SEO מאותו מקור | הבנייה נופלת אם התוצרים סותרים את העמודים בפועל; בדיקת הקישורים הפנימיים היא חלק מהבדיקה הזו | עוגן שבור חייב להפיל את הבנייה |
| FR-128, קישור לעמוד עתידי | קישור רגיל לעמוד שהבנייה הזו לא מפרסמת יוצא בלי העוגן | ההחלטה בידי הרינדור, לא בידי הכותב |

הדרישה השלישית לא מבטלת את שתי הראשונות, אלא מפרידה ביניהן לפי השאלה שכל אחת עונה עליה. שער הפרסום עונה על «מה יראה הקורא». בדיקת הקישורים עונה על «האם כתובת כזו קיימת בתוכן». כל עוד שתי השאלות נשאלו באותו שלב, התשובות התנגשו.

כאן היה קו אדום, וסימנתי אותו מיד: אסור להחליש את הבדיקה. הפיתוי מובן — ללמד את הבדיקה לא להתלונן על קישורים שהיעד שלהם לא נמצא. שתי שורות קוד, והבנייה ירוקה. אבל אז שגיאת הקלדה כמו `/he/blog/dev/site-11-linki/` תפסיק להיתפס, והכלל «מותר לקשר לעתיד» יהפוך לכלל «קישורים פנימיים לא נבדקים». זה כבר לא פתרון אלא כיבוי של הבדיקה.

## איפה הייתה הטעות

הטעות לא הייתה בבדיקה ולא בשער, אלא בסדר העבודה של {{מודל התוכן | המודול `lib/content.js`, שקורא את קובצי התוכן, בודק אותם, מפעיל את שער הפרסום ומפיק את ה־URL של כל עמוד}}.

בעבר המודל זרק מאמר שלא פורסם מיד בקריאת הקובץ. לגבי הפלט זה נכון, וכך זה נשאר: למאמר מושהה אין עמוד ואין רשומה באוספים, והוא לא יכול לדלוף לרשימת הבלוג, לעמוד תגית, לפיד או ל־sitemap. השער הוא {{שער הפרסום | הכלל שלפיו מאמר עם תאריך עתידי או עם `draft: true` לא נכנס לבנייה}}, והוא חי במקום שבו הקובץ נקרא.

אבל ברגע רינדור הגוף עמוד S-11 כבר לא היה קיים בשום מקום. אי אפשר היה להבדיל בין הכתובת שלו לשגיאת הקלדה: המודל שכח את העמוד לפני שמישהו שאל אותו עליו. בדיקת הקישורים צדקה בדיוק משום שהמודל כבר זרק את העתיד.

## מודל תוכן בשני מעברים

```mermaid
flowchart TD
  A["קובצי תוכן content/posts/*.md"] --> B["מעבר 1: פענוח ואימות"]
  B --> C["מתארים של כל העמודים, כולל מושהים"]
  C --> D["שלב 2: שתי קבוצות מסלולים"]
  D --> E["known — כל מה שהתוכן מגדיר"]
  D --> F["published — מה שהבנייה הזו כותבת"]
  E --> G["מעבר 3: רינדור הגופים"]
  F --> G
  G --> H["עמודי הבנייה"]:::good
```

המעבר הראשון מפיק {{מתארים | תיאור מפוענח של עמוד: מטא־נתונים, תרגומים, גופים לפי שפה וסימן פרסום, אבל עדיין בלי URL לתבנית ובלי HTML מוכן}}. זה פענוח ואימות של כל קובצי התוכן, כולל אלה שלא יעברו את השער: `slug`, תצוגה, תגיות, שלושה ענפי שפה, גופים לפי שפה, סימן פרסום. מתאר הוא עדיין לא עמוד, אבל הוא יודע כל מה שדרוש כדי לענות על השאלה «כתובת כזו קיימת בתוכן».

השלב השני בונה שתי קבוצות של {{מסלולים | כתובות של עמודי האתר, למשל `/he/blog/dev/ha-maamar-sheli/`}}. הקבוצה `known` אוספת את כל מה שהתוכן מגדיר: כל עמוד בכל שפה בשתי התצוגות, ובנוסף עמודי תגיות. הקבוצה `published` — רק מה שהבנייה הזו אכן כותבת. הקבוצות נבנות על כל התוכן בבת אחת, לא לפי מאמר, ולכן קישור מ־S-10 ל־S-11 נבדק בלי קשר לאיזה מאמר מרונדר ראשון.

השלב השלישי הוא רינדור הגופים. רק כאן המתארים הופכים לעמודים, ורק כאן נקרא markdown. הסדר הפך נוקשה: קודם כל התוכן, ואחר כך הרינדור.

## הקבוצות עוברות בסביבה, לא במשתנה של המודול

הקבוצות מועברות לרינדור דרך הסביבה של markdown-it: `md.render(body, { linkTargets })`. הכלל ב־`lib/markdown.js` קורא אותן מ־`state.env.linkTargets`.

משתנה גלובלי של מודול היה קצר בשתי שורות והיה עולה בשני דברים. הראשון: התוצאה הייתה תלויה בסדר הרינדור — עמוד שרונדר לפני שהקבוצות חושבו היה מקבל תשובה שגויה. השני: רינדור חוזר של עמוד אחד היה מקבל קבוצות של אחר, ובתצוגה המקדימה של `eleventy --serve` המודל נטען מחדש בכל שינוי תוכן, והמצב בין הקריאות היה צריך להתנקות ביד. הסביבה היא המצב של קריאת רינדור אחת, ותו לא.

## הפיצול בתוך הרינדור

```mermaid
flowchart TD
  L["קישור בגוף המאמר"] --> K{"האם המסלול ב-known?"}
  K -->|"לא"| X["העוגן נשאר: שגיאת הקלדה, check-seo מפיל את הבנייה"]:::bad
  K -->|"כן"| P{"האם המסלול ב-published?"}
  P -->|"כן"| Y["קישור רגיל"]:::good
  P -->|"לא"| Z["העוגן הוסר, הטקסט נשאר"]:::neutral
```

ההשוואה נעשית לפי מסלול: קטע העוגן ופרמטרי השאילתה נזרקים לפני ההשוואה, ולכן קישור לסעיף בתוך עמוד כפוף לאותו כלל. מוסר זוג אסימונים — פתיחת הקישור וסגירתו — והתוכן נשאר: אם בתוך הקישור הייתה תמונה או הדגשה, הקורא לא מפסיד אותן.

## מה הכותב רואה

| מה כתוב בתוכן | בנייה בלי היעד המפורסם | בנייה עם היעד המפורסם |
| --- | --- | --- |
| קישור לעמוד שפורסם | קישור רגיל | קישור רגיל |
| קישור למאמר מושהה או לטיוטה | טקסט הקישור בלבד | קישור רגיל |
| קישור לעמוד תגית שעוד לא קיים | טקסט בלבד | קישור רגיל |
| קישור עם שגיאת הקלדה בכתובת | נשאר קישור, הבנייה נופלת | נשאר קישור, הבנייה נופלת |

השורה האחרונה היא מה שבשבילו נעשתה כל העבודה. שגיאת הקלדה נשארת קישור ועדיין מפילה את `check-seo.js`, כי הקבוצה `known` נבנית מהתוכן ולא מהעובדה ש«העמוד לא נמצא». בדיקת הקישורים הפנימיים לא נחלשה אף בשורה אחת.

התצוגה המקדימה מתנהגת בנפרד: `npm run dev` ובנייה עם `INCLUDE_FUTURE=1` מציגות מאמרים מושהים, כך שהיעד שם כבר מפורסם והקישור עובד. זו עוד סיבה לא להחזיק בטקסט סימון מותנה לסוג בנייה מסוים.

## אותו כלל לתגיות ולהסברים

עמודי תגיות נבנים באותו עיקרון: תגית של מאמר מושהה נכנסת ל־`known` אבל לא ל־`published`, ולכן קישור לעמוד התגית שלה מתנהג כמו קישור למאמר עצמו — עד יום היציאה הוא נשאר טקסט. כלל נפרד לא נדרש: קבוצות המסלולים משותפות, ולכן גם ההחלטה משותפת.

{{בלון | הסבר צף עם הגדרת מונח שנפתח בריחוף ובמיקוד מקלדת, בלי JavaScript}} מרונדר באותה סביבה כמו טקסט העמוד, ולכן קישור בתוך הסבר כפוף ל־FR-128 בלי יוצאים מן הכלל: אם הגדרה מפנה למאמר עתידי, יישאר בה טקסט ולא עוגן שבור.

## כמה זה עלה

העבודה לקחה יום, והיה זה יום ידוע, לא פגם שנמצא בייצור. המחיר ישר, וכדאי לנקוב בו:

- מודל התוכן הסתבך במעבר אחד: הופיע ייצוג ביניים — המתאר, שלא היה קודם;
- הופיעה דרישה לסדר העבודה: אי אפשר לרנדר את הגוף בעצלות, לפי דרישת התבנית, כי הקבוצות חייבות להיות ידועות לפני הקריאה הראשונה;
- הקבוצות מחושבות על כל התוכן בכל טעינה של המודל — בנפח הנוכחי זה בלתי מורגש, אבל זו עבודה לינארית שלא נעשתה קודם.

בתמורה הסדרה הפסיקה להיות תלויה בסדר היציאה. אפשר לקשר לחלק עתידי ביום שבו הוא נכתב, לא ביום שבו הוא יצא. הטקסט נערך פעם אחת, והסימון שורד שינוי תאריכים.

## סיכום המאמר העשירי

הדרישה נשמעת כהקלה לכותב, ובפועל היא מפרידה בין שתי בדיקות לפי השאלות שלהן. שער הפרסום אחראי כלפי הקורא: מאמר מושהה לא קיים עבורו. בדיקת הקישורים אחראית כלפי התוכן: כתובת שאף קובץ לא מגדיר היא שגיאת הקלדה, והבנייה חייבת ליפול. כל עוד שתי התשובות חושבו באותו שלב, הן הפריעו זו לזו; אחרי הפיצול לשני מעברים ולשתי קבוצות מסלולים כל אחת עושה את שלה.

ההחלטה הזו מוצאת חן בעיניי לא בגלל שהיא נוחה, אלא בגלל שמחירה גלוי. נוסף מעבר מיותר ודרישה לסדר — ובתמורה נעלם סוג שלם של עריכות, «להסיר את הקישור ולהחזיר אותו בעוד חודש». דוגמה בטקסט הזה עצמו: הכתובת `/he/blog/dev/site-11-agent-in-editorial-flow/` עומדת בינתיים כטקסט רגיל, ותהפוך לקישור חי בקומיט שבו יופיע הקובץ של החלק האחד־עשר, בלי עריכה של המאמר עצמו.
