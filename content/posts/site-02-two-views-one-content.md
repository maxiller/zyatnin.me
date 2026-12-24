---
slug: site-02-two-views-one-content
view: dev
date: 2027-01-16
draft: true
tags: ["eleventy", "i18n"]
series: site-build
part: 2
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

Мне одинаково интересно управление поддержкой и то, почему контейнер не стартует. Заказчик редко разносторонен в том же смысле: тому, кто ищет руководителя поддержки, нужны процессы, SLA и цифры, тому, кто ищет инженера, — конфигурация, скрипты и разбор отказов. Один смешанный поток не говорит ни на том, ни на другом языке — он говорит на языке автора.

Поэтому видов два. Вид — это {{вид сайта | часть одного сайта со своей схемой, макетом, префиксом URL и разделом навигации; у каждой записи ровно один вид}}. «Лидер поддержки» — парадная дверь, моё основное направление; у инженерной части отдельный вход, `/{lang}/dev/…`. Второй вид нужен не для того, чтобы его находили внутри сайта, а чтобы разной аудитории можно было отправить прямую ссылку на её вход. Это первое решение, выросшее из [спецификации как рамки проекта](/ru/blog/dev/site-01-spec-before-code/): у него есть номер, критерий приёмки и границы.

## Вид — поле в данных, а не второй сайт

Два сайта — два репозитория, две сборки, два набора шаблонов — через месяц разойдутся в мелочах, и каждую мелочь придётся чинить дважды, а один раз — забыть. Дешевле одна сборка, где вид — свойство страницы: поле `view` во {{front matter | блок метаданных в начале контент-файла, между двумя строками из трёх дефисов}} со значением `leader` или `dev`. Это единственное место, где вид записан; всё остальное выводится из него и `slug`:

| Что | «Лидер поддержки» | «Инженер» |
| --- | --- | --- |
| Префикс маршрута | `/{lang}/` | `/{lang}/dev/` |
| Стили и палитра | светлая офисная, `style.css` | тёмная консольная, `dev.css` |
| Макет статьи | `layouts/post.njk` | `layouts/dev/post.njk` |
| Индекс блога | `/{lang}/blog/` | `/{lang}/dev/blog/` |
| Адрес статьи | `/{lang}/blog/{slug}/` | `/{lang}/dev/blog/{slug}/` |

Полей `layout` и `permalink` в контент-файле нет. {{Маршрут | адрес страницы на сайте, например `/ru/dev/blog/moya-statya/`}} собирает `lib/content.js` по словарю `VIEW_DIRS`, макет выбирает `src/content-page.11tydata.js`. Это запрет на целый класс ошибок: страницу, у которой вид один, а адрес или макет — другого вида, просто нечем выразить.

## Одна страница — ровно один вид

Требование, сэкономившее больше всего времени, звучит скучно: страница относится ровно к одному виду, и в другом её нет. Не флажок «дублировать», не «видно везде, но помечено» — отсутствие.

Тема, нужная обеим аудиториям, — это два контент-файла с разными `slug`. Про собеседование инженера поддержки «Лидеру» интересны критерии и процесс, «Инженеру» — какие вопросы задавать и что ответы показывают. Это разные тексты, и они вправе расходиться; копия одного текста в двух местах разошлась бы молча. Дублируется не вёрстка, а смысл — и только там, где он действительно разный.

## Переключатель, который не ведёт в 404

Переключатель вида должен вести на ту же страницу другого вида, но её может не быть: техническая статья не существует в «Лидере», проект — в «Инженере». Ссылка «замени `dev/` в адресе» дала бы 404 в половине случаев.

Фильтр `switchViewUrl` в `.eleventy.js` проверяет содержимое, а не адрес: есть ли точная целевая страница и совпадает ли её `view`. Сверка вида нужна, потому что заглушка старого адреса — тоже страница, и без неё переключатель делал бы лишний прыжок через `meta refresh`. Если точной страницы нет, начинается спуск:

```mermaid
flowchart TD
    A["Читатель переключает вид"]:::neutral --> B{"Точная страница в другом виде есть и её view совпадает?"}:::neutral
    B -->|"да"| C["Та же страница в другом виде"]:::good
    B -->|"нет"| D{"Это статья?"}:::neutral
    D -->|"да"| E["Индекс блога другого вида"]:::good
    D -->|"нет"| F["Главная другого вида"]:::good
```

Лестница сложилась в реализации, без отдельного повода, и всегда заканчивается: индексы и главные обоих видов существуют по требованию. Читатель технической статьи попадает в инженерный блог, а не на парадную страницу. Позже ту же терпимость получила языковая навигация — фолбэк стал правилом интерфейса.

## Старые адреса обязаны были остаться

При разделении двенадцать технических статей на трёх языках переехали из `/{lang}/blog/{slug}/` в `/{lang}/dev/blog/{slug}/`. На них уже ссылались и держали их в закладках, поэтому у каждого старого адреса появилась заглушка: `meta http-equiv="refresh"`, `noindex, nofollow` и canonical на новый адрес. Список лежит в `src/_data/redirects.js`, шаблон — `src/redirects.njk`; в коллекции, sitemap и ленты заглушка не попадает. Это не технический долг: пока жива хоть одна внешняя ссылка, заглушка обязана отвечать.

## Что разделение стоило

Заметных поломок не было, но цена видна в количестве мест, которые надо держать согласованными:

- Партиалы разошлись по видам — копий больше, зато правка одного вида не сдвигает другой.
- Строки интерфейса разложены по ветвям `leader.*` и `dev.*`, а самопроверка запрещает dev-шаблону читать строку лидера: иначе страница соберётся с чужой подписью, и никто не заметит.
- Для глубоких страниц переключатель честно уводит на индекс: точного ответа на вопрос «где та же мысль в другом виде» нет.
- Раздел проектов в «Инженере» скрыт, пока проектов этого вида нет: пустая витрина хуже её отсутствия.

## До и после в архиве

В репозитории лежат закрытые от индексации снимки прошлых версий:

- [сайт до разделения](/archive/2026-10-support-desk/) — светлая визитка с одним блогом;
- [первая версия с двумя видами](/archive/2026-10-two-views/) — главная «Лидера»;
- [она же, главная «Инженера»](/archive/2026-10-two-views/dev/) — тёмная консольная схема в стиле IDE.

В первом снимке технические статьи лежат в общем блоге в светлой офисной схеме, а его карточки ведут на старые адреса, которые сегодня отдают заглушки. Снимки не переписаны: вкладка инженерного вида там ещё подписана «Developer». Архив показывает решение таким, каким оно было принято.

## Итог

Вид — поле в данных, а не второй сайт: адрес и макет выводятся из него, страница живёт ровно в одном виде, переключатель отступает на индекс вместо 404, а старые адреса отвечают через заглушки. Это часть контракта с читателем, а не временная мера.

<!-- lang:en -->

## Two audiences, one "me"

Managing a support organization and finding out why a container will not start interest me equally. Clients are rarely versatile in the same way: someone looking for a support lead needs processes, SLAs and numbers, someone looking for an engineer needs configuration, scripts and failure analysis. One mixed feed speaks neither language — it speaks the author's.

So there are two views. A view is {{site view | a slice of one site with its own palette, layout, URL prefix and navigation section; every entry belongs to exactly one view}}. "Support Leader" is the front door, my main direction; the engineering side has its own entrance, `/{lang}/dev/…`. The second view is not there to be discovered inside the site — it is there so that each audience can be sent a direct link to its own door. It is the first decision that grew out of [the spec as the project's frame](/en/blog/dev/site-01-spec-before-code/): it has a number, an acceptance criterion and boundaries.

## A view is a field in the data, not a second site

Two sites — two repositories, two builds, two sets of templates — drift apart over details within a month, and every detail gets fixed twice and once forgotten. Cheaper is one build where the view is a property of the page: the `view` field in {{front matter | the block of metadata at the top of a content file, between two lines of three dashes}}, set to `leader` or `dev`. That is the only place the view is written down; everything else follows from it and the `slug`:

| What | "Support Leader" | "Engineer" |
| --- | --- | --- |
| Route prefix | `/{lang}/` | `/{lang}/dev/` |
| Styles and palette | light office, `style.css` | dark console, `dev.css` |
| Article layout | `layouts/post.njk` | `layouts/dev/post.njk` |
| Blog index | `/{lang}/blog/` | `/{lang}/dev/blog/` |
| Article URL | `/{lang}/blog/{slug}/` | `/{lang}/dev/blog/{slug}/` |

The content file has no `layout` or `permalink` field. The {{route | the address of a page on the site, for example `/en/dev/blog/my-article/`}} is assembled by `lib/content.js` from the `VIEW_DIRS` map, and the layout is chosen by `src/content-page.11tydata.js`. That bans a whole class of bugs: a page whose view is one thing while its URL or layout belong to the other simply cannot be expressed.

## One page, exactly one view

The requirement that saved me the most time sounds dull: a page belongs to exactly one view, and in the other it does not exist. Not a "duplicate" checkbox, not "visible everywhere but marked" — absence.

A topic both audiences need is two content files with different `slug`s. About interviewing a support engineer, the "Support Leader" cares about criteria and process, the "Engineer" about which questions to ask and what the answers reveal. These are different texts with the right to diverge; a copy of one text in two places would drift silently. What gets duplicated is meaning, not markup — and only where the meaning really differs.

## A switcher that never lands on a 404

The view switcher should lead to the same page in the other view, but that page may not exist: a technical article does not exist in "Support Leader", a project does not exist in "Engineer". A "replace `dev/` in the URL" link would return a 404 half the time.

The `switchViewUrl` filter in `.eleventy.js` checks content, not the address: does the exact target page exist, and does its `view` match. The view check matters because a redirect stub is a page too, and without it the switcher would add a pointless hop through `meta refresh`. When no exact page exists, the descent starts:

```mermaid
flowchart TD
    A["Reader switches the view"]:::neutral --> B{"Does the exact page exist in the other view with a matching view value?"}:::neutral
    B -->|"yes"| C["The same page in the other view"]:::good
    B -->|"no"| D{"Is it an article?"}:::neutral
    D -->|"yes"| E["Blog index of the other view"]:::good
    D -->|"no"| F["Home page of the other view"]:::good
```

The ladder came together during implementation, with no particular trigger, and it always terminates: the index and home pages of both views exist by requirement. A reader of a technical article lands in the Engineer blog rather than on the front page. Language navigation later got the same tolerance — the fallback became a rule of the interface.

## Old addresses had to keep working

When the site split, twelve technical articles in three languages moved from `/{lang}/blog/{slug}/` to `/{lang}/dev/blog/{slug}/`. They were already linked and bookmarked, so every old address got a stub: `meta http-equiv="refresh"`, `noindex, nofollow` and a canonical pointing to the new address. The list lives in `src/_data/redirects.js`, the template in `src/redirects.njk`; the stub never enters collections, the sitemap or the feeds. This is not technical debt: as long as one external link lives, the stub has to answer.

## What the split cost

Nothing visibly broke, but the price shows in the number of places that have to be kept in agreement:

- Partials split by view — more copies, but an edit in one view cannot move the other.
- Interface strings live in the `leader.*` and `dev.*` branches, and the self-check forbids a dev template from reading a leader string: otherwise the page builds with somebody else's label and nobody notices.
- For deep pages the switcher honestly falls back to the index: there is no exact answer to "where is the same thought in the other view".
- The projects section in "Engineer" stays hidden while that view has no projects: an empty showcase is worse than none.

## Before and after, in the archive

The repository keeps snapshots of past versions, closed to indexing:

- [the site before the split](/archive/2026-10-support-desk/) — a light business card with a single blog;
- [the first version with two views](/archive/2026-10-two-views/) — the "Support Leader" home page;
- [the same version, the "Engineer" home](/archive/2026-10-two-views/dev/) — the dark console palette in IDE style.

In the first snapshot technical articles sit in one blog in the light office palette, and its cards link to old addresses that serve stubs today. The snapshots were not rewritten: the Engineer tab there is still labeled "Developer". The archive shows the decision as it was made.

## The upshot

A view is a field in the data, not a second site: the URL and layout derive from it, a page lives in exactly one view, the switcher steps back to an index instead of a 404, and old addresses answer through stubs. That is part of the promise to the reader, not a stopgap.

<!-- lang:he -->

## שני קהלים, «אני» אחד

ניהול תמיכה ושאלת «למה הקונטיינר לא עולה» מעניינים אותי באותה מידה. הלקוח לרוב לא רב־תחומי באותו מובן: מי שמחפש מנהל תמיכה צריך תהליכים, SLA ומספרים, ומי שמחפש מהנדס — קונפיגורציה, סקריפטים וניתוח תקלות. זרם אחד מעורב לא מדבר באף אחת מהשפות האלה — הוא מדבר בשפת הכותב.

לכן יש שתי תצוגות. תצוגה היא {{תצוגת האתר | חלק מאתר אחד עם ערכה, מבנה, תחילית URL ומדור ניווט משלו; כל רשומה שייכת לתצוגה אחת בדיוק}}. «מנהל תמיכה» היא הדלת הראשית, הכיוון העיקרי שלי; לחלק ההנדסי יש כניסה משלו, `/{lang}/dev/…`. התצוגה השנייה לא נועדה להימצא בתוך האתר, אלא כדי שאפשר יהיה לשלוח לכל קהל קישור ישיר לדלת שלו. זו ההחלטה הראשונה שצמחה מ[המפרט כמסגרת של הפרויקט](/he/blog/dev/site-01-spec-before-code/): יש לה מספר, קריטריון קבלה וגבולות.

## תצוגה היא שדה בנתונים, לא אתר שני

שני אתרים — שני מאגרים, שתי בנייות, שתי ערכות תבניות — יתפצלו בפרטים כבר אחרי חודש, וכל פרט יתוקן פעמיים ופעם אחת יישכח. זול יותר לבנות פעם אחת, כשהתצוגה היא תכונה של העמוד: השדה `view` ב{{front matter | גוש מטא־נתונים בראש קובץ התוכן, בין שתי שורות של שלושה מקפים}}, עם הערך `leader` או `dev`. זה המקום היחיד שבו התצוגה כתובה; כל השאר נגזר ממנה ומה־`slug`:

| מה | «מנהל תמיכה» | «מהנדס» |
| --- | --- | --- |
| תחילית המסלול | `/{lang}/` | `/{lang}/dev/` |
| עיצוב וערכה | בהיר ומשרדי, `style.css` | כהה וקונסולי, `dev.css` |
| מבנה המאמר | `layouts/post.njk` | `layouts/dev/post.njk` |
| אינדקס הבלוג | `/{lang}/blog/` | `/{lang}/dev/blog/` |
| כתובת המאמר | `/{lang}/blog/{slug}/` | `/{lang}/dev/blog/{slug}/` |

בקובץ התוכן אין שדות `layout` ו־`permalink`. את ה{{מסלול | כתובת של עמוד באתר, למשל `/he/dev/blog/ha-maamar-sheli/`}} מרכיב `lib/content.js` לפי המילון `VIEW_DIRS`, ואת המבנה בוחר `src/content-page.11tydata.js`. כך נחסם סוג שלם של שגיאות: עמוד שהתצוגה שלו אחת והכתובת או המבנה מהתצוגה האחרת פשוט אי אפשר לבטא.

## עמוד אחד — בדיוק תצוגה אחת

הדרישה שחסכה לי הכי הרבה זמן נשמעת משעממת: עמוד שייך לתצוגה אחת בדיוק, ובאחרת הוא לא קיים. לא תיבת סימון «לשכפל», לא «נראה בכל מקום אבל מסומן» — היעדרות.

נושא ששני הקהלים צריכים הוא שני קבצי תוכן עם `slug` שונים. בראיון למהנדס תמיכה «מנהל התמיכה» מתעניין בקריטריונים ובתהליך, ו«המהנדס» — אילו שאלות לשאול ומה התשובות מגלות. אלה טקסטים שונים, ומותר להם להתרחק זה מזה; העתק של טקסט אחד בשני מקומות היה מתפצל בשקט. מה שמשוכפל הוא המשמעות ולא הסימון — ורק היכן שהיא באמת שונה.

## מחליף שלא מוביל ל־404

מחליף התצוגה צריך להוביל לאותו עמוד בתצוגה האחרת, אבל ייתכן שאין כזה: מאמר טכני לא קיים ב«מנהל תמיכה», ופרויקט לא קיים ב«מהנדס». קישור בסגנון «תחליף `dev/` בכתובת» היה מחזיר 404 בחצי מהמקרים.

המסנן `switchViewUrl` ב־`.eleventy.js` בודק תוכן ולא כתובת: האם עמוד היעד המדויק קיים והאם ה־`view` שלו תואם. ההשוואה נחוצה כי גם דף הפניה של כתובת ישנה הוא עמוד, ובלעדיה המחליף היה מוסיף קפיצה מיותרת דרך `meta refresh`. אם אין עמוד מדויק, מתחילה הירידה:

```mermaid
flowchart TD
    A["הקורא מחליף תצוגה"]:::neutral --> B{"האם העמוד המדויק קיים בתצוגה האחרת וערך ה-view שלו תואם?"}:::neutral
    B -->|"כן"| C["אותו עמוד בתצוגה האחרת"]:::good
    B -->|"לא"| D{"זהו מאמר?"}:::neutral
    D -->|"כן"| E["אינדקס הבלוג של התצוגה האחרת"]:::good
    D -->|"לא"| F["העמוד הראשי של התצוגה האחרת"]:::good
```

המדרג התגבש תוך כדי מימוש, בלי סיבה מיוחדת, והוא תמיד מסתיים: האינדקסים והעמודים הראשיים של שתי התצוגות קיימים לפי דרישה. מי שקרא מאמר טכני מגיע לבלוג של «מהנדס» ולא לעמוד הפתיחה. מאוחר יותר אותה סובלנות הגיעה גם לניווט השפות — מנגנון הנסיגה הפך לכלל של הממשק.

## הכתובות הישנות היו חייבות להישאר

כשהאתר התפצל, שנים־עשר מאמרים טכניים בשלוש שפות עברו מ־`/{lang}/blog/{slug}/` ל־`/{lang}/dev/blog/{slug}/`. כבר קישרו אליהם ושמרו אותם בסימניות, ולכן לכל כתובת ישנה נוצר דף הפניה: `meta http-equiv="refresh"`, `noindex, nofollow` ו־canonical לכתובת החדשה. הרשימה ב־`src/_data/redirects.js`, התבנית ב־`src/redirects.njk`; דף ההפניה לא נכנס לאוספים, ל־sitemap או לפידים. זה לא חוב טכני: כל עוד חי קישור חיצוני אחד, דף ההפניה חייב לענות.

## מה הפיצול עלה

שום דבר לא נשבר באופן גלוי, אבל המחיר ניכר במספר המקומות שצריך לשמור מתואמים:

- התבניות החלקיות התפצלו לפי תצוגה — יותר העתקים, אבל שינוי בתצוגה אחת לא מזיז את האחרת.
- מחרוזות הממשק מסודרות בענפים `leader.*` ו־`dev.*`, והבדיקה העצמית אוסרת על תבנית dev לקרוא מחרוזת של leader: אחרת העמוד נבנה עם כיתוב של מישהו אחר, ואיש לא שם לב.
- בעמודים עמוקים המחליף מוביל בכנות לאינדקס: לשאלה «איפה אותה מחשבה בתצוגה האחרת» אין תשובה מדויקת.
- מדור הפרויקטים ב«מהנדס» מוסתר כל עוד אין בתצוגה הזאת פרויקטים: חלון ראווה ריק גרוע מהיעדרו.

## לפני ואחרי, בארכיון

במאגר שמורים צילומים של גרסאות קודמות, סגורים לאינדוקס:

- [האתר לפני הפיצול](/archive/2026-10-support-desk/) — כרטיס ביקור בהיר עם בלוג אחד;
- [הגרסה הראשונה עם שתי תצוגות](/archive/2026-10-two-views/) — העמוד הראשי של «מנהל תמיכה»;
- [היא עצמה, העמוד הראשי של «מהנדס»](/archive/2026-10-two-views/dev/) — ערכה כהה וקונסולית בסגנון IDE.

בצילום הראשון המאמרים הטכניים יושבים בבלוג אחד בערכה בהירה ומשרדית, והכרטיסים שלו מובילים לכתובות ישנות שהיום מחזירות דפי הפניה. הצילומים לא נכתבו מחדש: הלשונית של התצוגה ההנדסית עדיין חתומה שם «Developer». הארכיון מראה את ההחלטה כפי שהתקבלה.

## בשורה התחתונה

תצוגה היא שדה בנתונים, לא אתר שני: הכתובת והמבנה נגזרים ממנה, עמוד חי בתצוגה אחת בדיוק, המחליף נסוג לאינדקס במקום 404, והכתובות הישנות עונות דרך דפי הפניה. זה חלק מההתחייבות לקורא, לא אמצעי זמני.
