---
slug: site-02-two-views-one-content
view: dev
date: 2027-01-16
tags: ["eleventy", "i18n"]
translations:
  ru:
    title: "Два вида на одном контенте: маршруты, view и переключатель без 404"
    excerpt: "Один сайт, одна сборка, два вида: поле view в данных задаёт маршрут, макет и палитру, а переключатель и старые адреса не выдают 404."
  en:
    title: "Two views on one body of content: routes, view and a switcher without 404"
    excerpt: "One site, one build, two views: the view field in the data sets the route, the layout and the palette, and neither the switcher nor old addresses serve a 404."
  he:
    title: "שתי תצוגות על תוכן אחד: מסלולים, view ומחליף בלי 404"
    excerpt: "אתר אחד, בנייה אחת, שתי תצוגות: השדה view בנתונים קובע מסלול, מבנה וערכה, והמחליף והכתובות הישנות לא מחזירים 404."
---

<!-- lang:ru -->

## Две аудитории, одно «я»

Я работаю с заказчиками разного рода: банки и телеком, продуктовые команды, небольшие компании. Это не поиск себя, а моя особенность: мне одинаково интересно управление поддержкой и то, почему контейнер не стартует. Но заказчик редко разносторонен в том же смысле. Человеку, который ищет руководителя поддержки, нужны процессы, SLA и цифры. Человеку, который ищет инженера, нужны конфигурация, скрипты и разбор отказов. Один смешанный поток не говорит ни на том, ни на другом языке — он говорит на языке автора.

Поэтому видов два, а не один. Вид — это {{вид сайта | часть одного сайта со своей схемой, макетом, префиксом URL и разделом навигации; у каждой записи ровно один вид}}. Основное моё направление менеджерское, поэтому «Лидер поддержки» — парадная дверь: читатель по умолчанию попадает туда. Инженерная часть — богатое прошлое, ставшее инструментом и хобби, и у неё отдельный вход, `/{lang}/dev/…`. Иерархии «главное и второстепенное» тут нет: есть две аудитории и два разговора.

В [первой статье серии](/ru/dev/blog/site-01-spec-before-code/) речь шла о спецификации как рамке проекта. Это — первое решение, выросшее из рамки: у него есть номер в спецификации, критерий приёмки и явные границы.

Обратную связь по разделению я отдельно не собирал, и это скорее особенность использования: второй вид нужен не для того, чтобы его находили внутри сайта, а чтобы разной аудитории можно было отправить прямую ссылку на её вход — одному человеку на «Лидера», другому на «Инженера».

## Вид — поле в данных, а не второй сайт

Соблазн очевидный: сделать два сайта. Два репозитория, две сборки, два набора шаблонов, при желании — два домена. Через месяц они разойдутся в мелочах: в разметке карточки, в формате даты, в том, как обходится дерево файлов. Каждая мелочь будет исправлена дважды, и один раз — забыта.

Дешевле и честнее другое: один сайт, одна сборка, а вид — свойство страницы в данных. Он задаётся полем `view` во {{front matter | блок метаданных в начале контент-файла, между двумя строками из трёх дефисов}}. Значение — `leader` или `dev`, и это единственное место, где вид записан.

Всё остальное выводится из вида и `slug`:

| Что | «Лидер поддержки» | «Инженер» |
| --- | --- | --- |
| Префикс маршрута | `/{lang}/` | `/{lang}/dev/` |
| Стили и палитра | светлая офисная, `style.css` | тёмная консольная, `dev.css` |
| Макет статьи | `layouts/post.njk` | `layouts/dev/post.njk` |
| Индекс блога | `/{lang}/blog/` | `/{lang}/dev/blog/` |
| Адрес статьи | `/{lang}/blog/{slug}/` | `/{lang}/dev/blog/{slug}/` |

Полей `layout` и `permalink` в контент-файле нет вообще. {{Маршрут | адрес страницы на сайте, например `/ru/dev/blog/moya-statya/`}} собирает `lib/content.js` из вида и `slug`: в словаре `VIEW_DIRS` виду «Лидер» соответствует пустая строка, виду «Инженер» — `dev/`. Макет выбирает `src/content-page.11tydata.js` из вида и типа записи. Это не косметика, а запрет на целый класс ошибок: невозможно завести страницу, у которой вид один, а адрес или макет — другого вида, потому что такое расхождение нечем выразить.

Страницы при этом не копируются: `src/content-page.njk` один раз обходит модель контента и пишет все страницы обоих видов и трёх языков. Шаблон статьи у каждого вида свой, а страница — нет.

## Одна страница — ровно один вид

Требование, которое сэкономило больше всего времени, звучит скучно: страница относится ровно к одному виду, и в другом её нет. Не «показать в обоих», не флажок «дублировать», не «видно везде, но помечено». Именно отсутствие.

Отсюда следствие, которое сначала кажется неудобным, а потом оказывается главным. Тема, нужная обеим аудиториям, — это два контент-файла с разными `slug`, то есть две страницы с разными адресами. Про собеседование инженера поддержки «Лидеру» интересны критерии и процесс, «Инженеру» — какие вопросы задавать и что ответы показывают. Это разные тексты, и они имеют право расходиться, потому что пишутся для разных людей. Копия одного текста в двух местах разошлась бы молча: однажды поправили бы одну половину.

Копирования шаблонов при этом не появилось. Дублируется не вёрстка, а смысл — и только там, где смысл действительно разный.

## Переключатель, который не ведёт в 404

Переключатель вида стоит в шапке «Лидера» и в статус-баре IDE «Инженера». Он должен вести на ту же страницу другого вида, но такой страницы может не быть: техническая статья не существует в «Лидере», проект — в «Инженере». Обычная ссылка «замени `dev/` в адресе» здесь даёт 404 в половине случаев.

Фильтр `switchViewUrl` в `.eleventy.js` сначала проверяет не адрес, а содержимое: существует ли точная целевая страница и совпадает ли её `view` с целевым видом. Проверка вида — не формальность: заглушка старого адреса тоже страница, и без сверки переключатель вёл бы на `meta refresh`, то есть делал бы лишний прыжок в тот же вид. Если точной страницы нет, начинается спуск:

```mermaid
flowchart TD
    A["Читатель переключает вид"]:::neutral --> B{"Точная страница в другом виде есть и её view совпадает?"}:::neutral
    B -->|"да"| C["Та же страница в другом виде"]:::good
    B -->|"нет"| D{"Это статья?"}:::neutral
    D -->|"да"| E["Индекс блога другого вида"]:::good
    D -->|"нет"| F["Главная другого вида"]:::good
```

Ступенчатость получилась случайной: она сложилась в реализации, отдельного повода — жалобы или разбора — за ней не было. Порядок «индекс раздела, потом главная» остался потому, что попадает точнее: человек, открывший техническую статью, оказывается среди технических текстов, а не на парадной странице.

Лестница короткая и заканчивается всегда: индексы и главные обоих видов существуют по требованию. Читатель, пришедший на техническую статью, попадает в инженерный блог и видит, что материал есть — просто в другой комнате.

Ту же терпимость позже получила языковая навигация: `switchLangUrl` ведёт на ту же страницу, иначе на индекс раздела, иначе на главную языка, а `altUrl` объявляет `hreflang` только для существующих переводов. Об этом — в третьей статье серии, здесь важно только то, что фолбэк перестал быть исключением и стал правилом интерфейса.

## Старые адреса обязаны были остаться

Когда сайт разделился, двенадцать технических статей — на трёх языках — переехали из `/{lang}/blog/{slug}/` в `/{lang}/dev/blog/{slug}/`. Их к тому времени читали, на них ссылались, они лежали в закладках. Разделение видов не даёт права на «извините, адрес изменился».

Поэтому у каждого старого адреса появилась редирект-заглушка: страница с `meta http-equiv="refresh"`, `noindex, nofollow` и canonical на новый адрес. Список — двенадцать строк в `src/_data/redirects.js` для каждого из трёх языков, шаблон — `src/redirects.njk`. Заглушка не попадает ни в коллекции, ни в sitemap, ни в ленты: это не страница сайта, а переходник, и поисковик должен знать финальный адрес, а не промежуточный.

Это не технический долг, который когда-нибудь закроют. Пока жива хоть одна внешняя ссылка на старый адрес, заглушка обязана отвечать.

## Что разделение стоило

Дешёвым оно не было, и правильно называть цену прямо.

- Партиалы разошлись по видам: у списка статей есть обычная и dev-версия. Копий стало больше — зато оформление одного вида не может случайно поехать из-за правки в другом.
- Строки интерфейса разложены по ветвям `leader.*` и `dev.*` с одинаковым набором групп, а самопроверка контента запрещает dev-шаблону читать строку лидера. Без этого ограничения ошибки тихие: страница собирается, просто с чужой подписью.
- Переключатель вида никогда не бывает точным для глубоких страниц одного вида — он честно уводит на индекс. Это компромисс, а не недоработка: точного ответа на вопрос «где та же мысль в другом виде» не существует.
- Раздел проектов в «Инженере» скрывается, пока проектов этого вида нет. Пустая витрина хуже её отсутствия.

Заметных поломок после разделения не было: заглушки, переключатель и шаблоны заработали с первого раза. Это не значит, что всё было гладко, — цена решения видна не в авариях, а в количестве мест, которые приходится держать согласованными.

## До и после в архиве

Спорить о таком решении удобнее, когда видно, что было раньше. В репозитории лежат снимки прошлых версий, закрытые от индексации:

- [сайт до разделения](/archive/2026-10-support-desk/) — светлая визитка с одним блогом: «Max Zia — Technical Support Manager»;
- [первая версия с двумя видами](/archive/2026-10-two-views/) — главная «Лидера»;
- [она же, главная «Инженера»](/archive/2026-10-two-views/dev/) — тёмная консольная схема в стиле IDE.

В первом снимке видно главное «до»: технические статьи лежат в общем блоге и оформлены светлой офисной схемой, потому что другой не было. И там же видна цена разделения с обратной стороны — карточки снимка ведут на старые адреса, которые сегодня отдают заглушки. Снимок остался на своей стороне перехода.

Снимки не переписаны под сегодняшние требования: в них сохранились адреса и подписи своей эпохи. Вкладка инженерного вида там подписана «Developer» — тогда вид назывался иначе, позже он стал «Инженер» / Engineer. Такое расхождение — не небрежность архива, а его смысл: он показывает решение таким, каким оно было принято.

## Итог второй статьи

- Вид — поле в данных страницы, а не второй сайт: одна сборка, один контент, два входа.
- Адрес и макет выводятся из вида и `slug`; в контенте их нет, поэтому расхождение между видом и адресом невозможно.
- Страница живёт ровно в одном виде, а общая тема — это два файла с разными `slug` и разными текстами, а не копия.
- Переключатель проверяет содержимое, а не строку адреса, и умеет отступать на индекс — поэтому не выдаёт 404.
- Старые адреса остаются рабочими через заглушки: это часть контракта с читателем, а не временная мера.

<!-- lang:en -->

## Two audiences, one "me"

I work with clients of very different kinds: banks and telecom, product teams, small companies. This is not me looking for a direction — it is how I am made: managing a support organisation and finding out why a container will not start interest me equally. Clients, though, are rarely versatile in the same way. A person looking for a support lead needs processes, SLAs and numbers. A person looking for an engineer needs configuration, scripts and failure analysis. One mixed feed speaks neither language — it speaks the author's.

So there are two views, not one. A view is {{site view | a slice of one site with its own palette, layout, URL prefix and navigation section; every entry belongs to exactly one view}}. My main direction is managerial, so "Support Leader" is the front door: by default that is where a reader lands. The engineering side is a rich past that became a tool and a hobby, and it has its own entrance, `/{lang}/dev/…`. There is no primary-versus-secondary hierarchy here: there are two audiences and two conversations.

The [first article of the series](/en/dev/blog/site-01-spec-before-code/) was about the spec as the project's frame. This is the first decision that grew out of that frame: it has a number in the spec, an acceptance criterion and explicit boundaries.

I never collected feedback on the split, and that is more a matter of how the site is used: the second view is not there to be discovered inside the site, it is there so that a different audience can be sent a direct link to its own door — one person to the Leader view, another to the Engineer one.

## A view is a field in the data, not a second site

The obvious temptation is to build two sites: two repositories, two builds, two sets of templates, two domains if you like. In a month they drift apart over details — the markup of a card, the date format, the way the file tree is walked. Every detail gets fixed twice, and one of the fixes gets forgotten.

Cheaper and more honest: one site, one build, and the view is a property of the page in the data. It is set by the `view` field in {{front matter | the block of metadata at the top of a content file, between two lines of three dashes}}. The value is `leader` or `dev`, and that is the only place the view is written down.

Everything else follows from the view and the `slug`:

| What | "Support Leader" | "Engineer" |
| --- | --- | --- |
| Route prefix | `/{lang}/` | `/{lang}/dev/` |
| Styles and palette | light office, `style.css` | dark console, `dev.css` |
| Article layout | `layouts/post.njk` | `layouts/dev/post.njk` |
| Blog index | `/{lang}/blog/` | `/{lang}/dev/blog/` |
| Article URL | `/{lang}/blog/{slug}/` | `/{lang}/dev/blog/{slug}/` |

There is no `layout` or `permalink` field in the content file at all. The {{route | the address of a page on the site, for example `/en/dev/blog/my-article/`}} is assembled by `lib/content.js` from the view and the `slug`: in the `VIEW_DIRS` map the "Support Leader" view is an empty string, the "Engineer" view is `dev/`. The layout is chosen by `src/content-page.11tydata.js` from the view and the entry kind. This is not cosmetics but a ban on a whole class of bugs: you cannot create a page whose view is one thing while its URL or layout belong to the other, because there is no way to express that mismatch.

The pages themselves are not copied: `src/content-page.njk` walks the content model once and writes every page of both views and all three languages. The article template differs per view; the page does not.

## One page, exactly one view

The requirement that saved me the most time sounds dull: a page belongs to exactly one view, and in the other view it simply does not exist. Not "show it in both", not a "duplicate" checkbox, not "visible everywhere but marked". Absence.

The consequence looks inconvenient at first and turns out to be the point. A topic both audiences need is two content files with different `slug`s, that is, two pages at different URLs. About interviewing a support engineer, the "Support Leader" cares about criteria and process, the "Engineer" about which questions to ask and what the answers reveal. These are different texts, and they have the right to diverge because they are written for different people. A copy of one text in two places would drift silently: one day somebody would fix one half of it.

No template duplication came with it. What gets duplicated is not markup but meaning — and only where the meaning really differs.

## A switcher that never lands on a 404

The view switcher sits in the "Support Leader" header and in the "Engineer" IDE status bar. It should lead to the same page in the other view, but that page may not exist: a technical article does not exist in "Support Leader", a project does not exist in "Engineer". A plain "replace `dev/` in the URL" link returns a 404 half the time.

The `switchViewUrl` filter in `.eleventy.js` checks content first, not the address: does the exact target page exist, and does its `view` match the target view. The view check is not a formality: a redirect stub is a page too, and without comparing the view the switcher would send the reader to a `meta refresh`, adding a pointless hop back into the same view. When no exact page exists, the descent starts:

```mermaid
flowchart TD
    A["Reader switches the view"]:::neutral --> B{"Does the exact page exist in the other view with a matching view value?"}:::neutral
    B -->|"yes"| C["The same page in the other view"]:::good
    B -->|"no"| D{"Is it an article?"}:::neutral
    D -->|"yes"| E["Blog index of the other view"]:::good
    D -->|"no"| F["Home page of the other view"]:::good
```

The stepped fallback turned out accidental: it came together during implementation, with no complaint or incident behind it. The order — section index first, home page second — stayed because it lands more precisely: someone who opens a technical article ends up among technical texts rather than on the front page.

The ladder is short and always terminates: the index and home pages of both views exist by requirement. A reader who came for a technical article lands in the Engineer blog and sees that the material exists — just in another room.

The same tolerance later reached language navigation: `switchLangUrl` leads to the same page, otherwise to the section index, otherwise to the language home page, and `altUrl` declares `hreflang` only for translations that exist. That is the third article of the series; here it matters only that the fallback stopped being an exception and became a rule of the interface.

## Old addresses had to keep working

When the site split, twelve technical articles — in three languages — moved from `/{lang}/blog/{slug}/` to `/{lang}/dev/blog/{slug}/`. They had readers by then, they were linked, they sat in bookmarks. Splitting the views does not entitle anyone to "sorry, the address has changed".

So every old address got a redirect stub: a page with `meta http-equiv="refresh"`, `noindex, nofollow` and a canonical pointing to the new address. The list is twelve lines in `src/_data/redirects.js` for each of the three languages, the template is `src/redirects.njk`. The stub never enters collections, the sitemap or the feeds: it is not a page of the site but an adapter, and a search engine should learn the final address, not the intermediate one.

This is not technical debt to be closed one day. As long as one external link to an old address lives, the stub has to answer.

## What the split cost

It was not cheap, and the price is worth naming plainly.

- Partials split by view: the article list has a regular and a dev version. There are more copies — but the styling of one view cannot accidentally move because of an edit in the other.
- Interface strings live in the `leader.*` and `dev.*` branches with the same set of groups, and the content self-check forbids a dev template from reading a leader string. Without that limit the mistakes are silent: the page builds, just with somebody else's label.
- The switcher will never be exact for deep pages of one view — it honestly falls back to the index. That is a compromise, not an oversight: there is no exact answer to "where is the same thought in the other view".
- The projects section in "Engineer" stays hidden while that view has no projects. An empty showcase is worse than none.

Nothing visibly broke after the split: the redirect stubs, the switcher and the templates worked from the start. That does not mean it was effortless — the price of the decision shows up not in outages but in the number of places that have to be kept in agreement.

## Before and after, in the archive

Arguing about a decision like this is easier when you can see what came before. The repository keeps snapshots of past versions, closed to indexing:

- [the site before the split](/archive/2026-10-support-desk/) — a light business card with a single blog: "Max Zia — Technical Support Manager";
- [the first version with two views](/archive/2026-10-two-views/) — the "Support Leader" home page;
- [the same version, the "Engineer" home](/archive/2026-10-two-views/dev/) — the dark console palette in IDE style.

The first snapshot shows the main "before": technical articles sit in one blog and are styled with the light office palette, because there was no other. It also shows the price of the split from the other side — the cards in that snapshot link to old addresses that serve redirect stubs today. The snapshot stayed on its own side of the transition.

The snapshots were not rewritten to today's requirements: they keep the addresses and labels of their era. The Engineer view tab there is signed "Developer" — the view was called that back then and later became "Engineer". That discrepancy is not archive negligence but its purpose: it shows the decision as it was made.

## What the second article leaves behind

- A view is a field in the page data, not a second site: one build, one body of content, two entrances.
- The URL and the layout are derived from the view and the `slug`; the content file does not carry them, so a view cannot disagree with its address.
- A page lives in exactly one view, and a shared topic is two files with different `slug`s and different texts, not a copy.
- The switcher inspects content rather than the URL string and knows how to step back to an index — which is why it never produces a 404.
- Old addresses keep working through stubs: that is part of the promise to the reader, not a stopgap.

<!-- lang:he -->

## שתי קהלים, «אני» אחד

אני עובד עם לקוחות מכל הסוגים: בנקים וטלקום, צוותי מוצר, חברות קטנות. זה לא חיפוש עצמי אלא תכונה שלי: מעניין אותי באותה מידה ניהול תמיכה וגם למה הקונטיינר לא עולה. אבל הלקוח עצמו רחוק מלהיות רב־תחומי באותו מובן. מי שמחפש מנהל תמיכה צריך תהליכים, SLA ומספרים. מי שמחפש מהנדס צריך קונפיגורציה, סקריפטים וניתוח תקלות. זרם אחד מעורב לא מדבר לא בשפה הזו ולא בזו — הוא מדבר בשפת הכותב.

לכן יש שתי תצוגות ולא אחת. תצוגה היא {{תצוגת האתר | חלק מאתר אחד עם ערכה, מבנה, תחילית URL ומדור ניווט משלו; כל רשומה שייכת לתצוגה אחת בדיוק}}. הכיוון העיקרי שלי ניהולי, ולכן «מנהל תמיכה» היא הדלת הראשית: הקורא מגיע לשם כברירת מחדל. החלק ההנדסי הוא עבר עשיר שהפך לכלי ולתחביב, ויש לו כניסה משלו, `/{lang}/dev/…`. אין כאן היררכיה של «עיקרי ומשני»: יש שני קהלים ושתי שיחות.

ב[מאמר הראשון בסדרה](/he/dev/blog/site-01-spec-before-code/) דיברתי על המפרט כמסגרת של הפרויקט. זוהי ההחלטה הראשונה שצמחה מהמסגרת: יש לה מספר במפרט, קריטריון קבלה וגבולות ברורים.

לא אספתי משוב נפרד על הפיצול, וזה יותר עניין של אופן השימוש: התצוגה השנייה לא נועדה להימצא בתוך האתר, אלא כדי לשלוח לקהל אחר קישור ישיר לפתח שלו — לאחד לתצוגת «מנהל», לאחר לתצוגת «מהנדס».

## תצוגה היא שדה בנתונים, לא אתר שני

הפיתוי ברור: לבנות שני אתרים. שני מאגרים, שתי בנייות, שתי ערכות תבניות, ואם רוצים — גם שני דומיינים. כעבור חודש הם יתפצלו בפרטים קטנים: בסימון הכרטיס, בפורמט התאריך, באופן שבו עוברים על עץ הקבצים. כל פרט כזה יתוקן פעמיים, ואחד התיקונים יישכח.

זול וכנה יותר: אתר אחד, בנייה אחת, והתצוגה היא תכונה של העמוד בנתונים. היא נקבעת בשדה `view` ב{{front matter | גוש מטא־נתונים בראש קובץ התוכן, בין שתי שורות של שלושה מקפים}}. הערך הוא `leader` או `dev`, וזה המקום היחיד שבו התצוגה כתובה.

כל השאר נגזר מהתצוגה ומה־`slug`:

| מה | «מנהל תמיכה» | «מהנדס» |
| --- | --- | --- |
| תחילית המסלול | `/{lang}/` | `/{lang}/dev/` |
| עיצוב וערכה | בהיר ומשרדי, `style.css` | כהה וקונסולי, `dev.css` |
| מבנה המאמר | `layouts/post.njk` | `layouts/dev/post.njk` |
| אינדקס הבלוג | `/{lang}/blog/` | `/{lang}/dev/blog/` |
| כתובת המאמר | `/{lang}/blog/{slug}/` | `/{lang}/dev/blog/{slug}/` |

השדות `layout` ו־`permalink` לא קיימים בקובץ התוכן בכלל. את ה{{מסלול | כתובת של עמוד באתר, למשל `/he/dev/blog/ha-maamar-sheli/`}} מרכיב `lib/content.js` מהתצוגה ומה־`slug`: במילון `VIEW_DIRS` לתצוגת «מנהל תמיכה» מתאימה מחרוזת ריקה, ולתצוגת «מהנדס» — `dev/`. את המבנה בוחר `src/content-page.11tydata.js` מהתצוגה ומסוג הרשומה. זה לא קישוט אלא מניעה של סוג שלם של שגיאות: אי אפשר ליצור עמוד שהתצוגה שלו אחת והכתובת או המבנה שלו מהתצוגה האחרת, כי אין דרך להביע אי־התאמה כזאת.

העמודים עצמם לא משוכפלים: `src/content-page.njk` עובר פעם אחת על מודל התוכן וכותב את כל העמודים של שתי התצוגות ושלוש השפות. תבנית המאמר שונה בכל תצוגה, אבל העמוד — לא.

## עמוד אחד — בדיוק תצוגה אחת

הדרישה שחסכה לי הכי הרבה זמן נשמעת משעממת: עמוד שייך לתצוגה אחת בדיוק, ובאחרת הוא פשוט לא קיים. לא «להציג בשתיהן», לא תיבת סימון «לשכפל», לא «נראה בכל מקום אבל מסומן». דווקא ההיעדרות.

מכאן נובע דבר שנראה בהתחלה לא נוח ואחר כך מתברר כעיקר. נושא שדרוש לשני הקהלים הוא שני קבצי תוכן עם `slug` שונים, כלומר שני עמודים בכתובות שונות. בראיון למהנדס תמיכה «מנהל התמיכה» מתעניין בקריטריונים ובתהליך, ו«המהנדס» — אילו שאלות לשאול ומה התשובות מלמדות. אלה טקסטים שונים, ויש להם זכות להיפרד, כי הם נכתבים לאנשים שונים. העתק של טקסט אחד בשני מקומות היה מתפצל בשקט: יום אחד היו מתקנים חצי אחד.

שכפול תבניות לא נוצר מזה. מה שמשוכפל הוא לא הסימון אלא המשמעות — ורק במקום שבו המשמעות באמת שונה.

## מחליף שלא מוביל ל־404

מחליף התצוגה יושב בכותרת של «מנהל תמיכה» ובשורת המצב של ה־IDE ב«מהנדס». הוא צריך להוביל לאותו עמוד בתצוגה האחרת, אבל עמוד כזה יכול לא להתקיים: מאמר טכני לא קיים ב«מנהל תמיכה», ופרויקט לא קיים ב«מהנדס». קישור רגיל בסגנון «תחליף `dev/` בכתובת» מחזיר כאן 404 בחצי מהמקרים.

המסנן `switchViewUrl` ב־`.eleventy.js` בודק קודם כל לא את הכתובת אלא את התוכן: האם העמוד המדויק קיים בתצוגה האחרת והאם ה־`view` שלו תואם לתצוגת היעד. בדיקת התצוגה היא לא פורמליות: גם דף ההפניה של כתובת ישנה הוא עמוד, ובלי ההשוואה המחליף היה מוביל ל־`meta refresh`, כלומר עושה קפיצה מיותרת לאותה תצוגה. אם אין עמוד מדויק, מתחילה הירידה:

```mermaid
flowchart TD
    A["הקורא מחליף תצוגה"]:::neutral --> B{"האם העמוד המדויק קיים בתצוגה האחרת וערך ה-view שלו תואם?"}:::neutral
    B -->|"כן"| C["אותו עמוד בתצוגה האחרת"]:::good
    B -->|"לא"| D{"זהו מאמר?"}:::neutral
    D -->|"כן"| E["אינדקס הבלוג של התצוגה האחרת"]:::good
    D -->|"לא"| F["העמוד הראשי של התצוגה האחרת"]:::good
```

המדרג התגלה כמקרי: הוא התגבש בזמן המימוש, בלי תקלה או תלונה מאחוריו. הסדר — תחילה אינדקס המדור, אחר כך העמוד הראשי — נשאר משום שהוא נותן פגיעה מדויקת יותר: מי שפתח מאמר טכני מגיע אל טקסטים טכניים ולא אל עמוד הפתיחה.

הסולם קצר ותמיד נגמר: האינדקסים והעמודים הראשיים של שתי התצוגות קיימים לפי דרישה. קורא שהגיע למאמר טכני מגיע לבלוג של «מהנדס» ורואה שהחומר קיים — פשוט בחדר אחר.

אותה סובלנות קיבל מאוחר יותר גם ניווט השפות: `switchLangUrl` מוביל לאותו עמוד, אחרת לאינדקס המדור, אחרת לעמוד הראשי של השפה, ו־`altUrl` מכריז `hreflang` רק לתרגומים שקיימים. על זה במאמר השלישי בסדרה; כאן חשוב רק שהפולבק חדל להיות יוצא דופן והפך לכלל של הממשק.

## הכתובות הישנות היו חייבות להישאר

כשהאתר התפצל, שנים־עשר מאמרים טכניים — בשלוש שפות — עברו מ־`/{lang}/blog/{slug}/` ל־`/{lang}/dev/blog/{slug}/`. קראו אותם עד אז, קישרו אליהם, הם ישבו בסימניות. פיצול תצוגות לא נותן זכות ל«סליחה, הכתובת השתנתה».

לכן לכל כתובת ישנה נוצר דף הפניה: עמוד עם `meta http-equiv="refresh"`, `noindex, nofollow` ו־canonical לכתובת החדשה. הרשימה — שנים־עשר שורות ב־`src/_data/redirects.js` לכל אחת משלוש השפות, התבנית — `src/redirects.njk`. דף ההפניה לא נכנס לאוספים, לא ל־sitemap ולא לפידים: זה לא עמוד של האתר אלא מתאם, ומנוע החיפוש צריך לדעת את הכתובת הסופית ולא את הביניים.

זה לא חוב טכני שייסגר מתישהו. כל עוד קיים קישור חיצוני אחד לכתובת ישנה, דף ההפניה חייב לענות.

## מה הפיצול עלה

הוא לא היה זול, ומותר לומר את המחיר ישר.

- התבניות החלקיות התפצלו לפי תצוגה: לרשימת המאמרים יש גרסה רגילה וגרסת dev. העתקים נהיו יותר — אבל העיצוב של תצוגה אחת לא יכול לזוז בטעות בגלל שינוי באחרת.
- מחרוזות הממשק מסודרות בענפים `leader.*` ו־`dev.*` עם אותה קבוצת קבוצות, ובדיקת התוכן העצמית אוסרת על תבנית dev לקרוא מחרוזת של leader. בלי ההגבלה הזאת השגיאות שקטות: העמוד נבנה, פשוט עם כיתוב של מישהו אחר.
- המחליף לא יהיה מדויק לעולם בעמודים עמוקים של תצוגה אחת — הוא מוביל בכנות לאינדקס. זו פשרה, לא פספוס: אין תשובה מדויקת לשאלה «איפה אותה מחשבה בתצוגה האחרת».
- מדור הפרויקטים ב«מהנדס» מוסתר כל עוד אין פרויקטים בתצוגה הזאת. חלון ראווה ריק גרוע מהיעדרו.

לא נשבר דבר שנראה לעין אחרי הפיצול: דפי ההפניה, המחליף והתבניות עבדו מההתחלה. זה לא אומר שהכל היה קל — מחיר ההחלטה נראה לא בתקלות אלא במספר המקומות שצריך לשמור מתואמים.

## לפני ואחרי, בארכיון

נוח להתווכח על החלטה כזאת כשרואים מה היה קודם. במאגר יש צילומים של גרסאות קודמות, סגורים לאינדוקס:

- [האתר לפני הפיצול](/archive/2026-10-support-desk/) — כרטיס ביקור בהיר עם בלוג אחד: «Max Zia — Technical Support Manager»;
- [הגרסה הראשונה עם שתי תצוגות](/archive/2026-10-two-views/) — העמוד הראשי של «מנהל תמיכה»;
- [היא עצמה, העמוד הראשי של «מהנדס»](/archive/2026-10-two-views/dev/) — ערכה כהה וקונסולית בסגנון IDE.

בצילום הראשון רואים את ה«לפני» העיקרי: המאמרים הטכניים יושבים בבלוג אחד ומעוצבים בערכה בהירה ומשרדית, כי אחרת לא הייתה. ושם גם רואים את מחיר הפיצול מהצד השני — כרטיסי הצילום מובילים לכתובות ישנות, שבימינו מחזירות דפי הפניה. הצילום נשאר בצד שלו של המעבר.

הצילומים לא נכתבו מחדש לפי הדרישות של היום: בהם נשמרו כתובות וכיתובים של התקופה שלהם. לשונית תצוגת ה«מהנדס» שם חתומה «Developer» — אז קראו לתצוגה אחרת, ומאוחר יותר היא стала «מהנדס» / Engineer. אי־ההתאמה הזאת אינה רשלנות של הארכיון אלא המשמעות שלו: הוא מראה את ההחלטה כפי שהתקבלה.

## סיכום המאמר השני

- תצוגה היא שדה בנתוני העמוד, לא אתר שני: בנייה אחת, תוכן אחד, שתי כניסות.
- הכתובת והמבנה נגזרים מהתצוגה ומה־`slug`; בקובץ התוכן הם לא כתובים, ולכן אי־התאמה בינם לבין התצוגה בלתי אפשרית.
- עמוד חי בתצוגה אחת בלבד, ונושא משותף הוא שני קבצים עם `slug` שונים וטקסטים שונים, לא העתק.
- המחליף בודק תוכן ולא מחרוזת כתובת, ויודע לסגת לאינדקס — ולכן לא מחזיר 404.
- הכתובות הישנות נשארות עובדות דרך דפי הפניה: זה חלק מההתחייבות לקורא, לא אמצעי זמני.
