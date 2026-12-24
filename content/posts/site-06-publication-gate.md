---
slug: site-06-publication-gate
view: dev
date: 2027-02-01
draft: true
tags: ["automation", "ci-cd"]
series: site-build
part: 6
translations:
  ru:
    title: "Шлюз публикации: дата, черновик и пересборка по расписанию"
    excerpt: "Одно правило решает, существует ли статья для читателя: дата, черновик, предпросмотр и ежедневная пересборка GitHub Pages как продолжение того же решения."
  en:
    title: "The publication gate: date, draft and a scheduled rebuild"
    excerpt: "One rule decides whether an article exists for the reader: the date, the draft flag, the preview and a daily GitHub Pages rebuild as a continuation of the same decision."
  he:
    title: "שער הפרסום: תאריך, טיוטה ובנייה מחדש לפי לוח זמנים"
    excerpt: "כלל אחד קובע אם מאמר קיים בעבור הקורא: תאריך, טיוטה, תצוגה מקדימה ובנייה יומית של GitHub Pages כהמשך של אותה החלטה."
---

<!-- lang:ru -->

## Шлюз, а не кнопка

Когда статью пишут заранее, «опубликовать» перестаёт быть нажатием. Кнопка предполагает человека, который придёт в нужный момент и нажмёт; серия из двенадцати частей с датами выхода такого не выдержит — рано или поздно день наступит, а рука не дойдёт. Значит, решение принимает не человек, а дата, и правило должно быть таким, чтобы его нельзя было забыть применить.

Формулировка простая: статья с `date` в будущем не существует для читателя. Не «скрыта», не «доступна по прямой ссылке», не «есть, но не в индексе» — не существует. Слово «не существует» здесь техническое — и в нём вся суть. В [первой статье серии](/ru/blog/dev/site-01-spec-before-code/) отложенная публикация была одним из двух случаев, где спецификация окупилась сразу; здесь разбираю её устройство, потому что на нём держится план выхода всей серии.

## Поверхности, которые пришлось бы учить по одной

У статьи на этом сайте не одно место, где её видно. Страница — только первое:

- индекс блога вида;
- главная страница вида;
- страницы меток;
- {{Atom-лента | XML-лента новых записей, на которую подписываются читатели и агрегаторы}};
- `sitemap.xml`;
- ссылки из других статей.

Каждая поверхность — отдельный шаблон, который обходит коллекцию страниц. Если публикацию понимать как «спрятать страницу», прятать надо в семи местах, и каждое новое место — ещё один шанс забыть. Забывается тихо: страница не отдаётся, а её заголовок в ленте остаётся, и видно это только по битой ссылке.

| Подход | Что нужно сделать | Где появляется ошибка |
| --- | --- | --- |
| Фильтр в каждом шаблоне | Повторить условие в списке, на главной, на страницах меток, в лентах, в sitemap | В любом месте, до которого не дошла правка |
| Скрыть страницу, но оставить запись в коллекциях | Отдельно помечать записи и надеяться, что все шаблоны её проверяют | В первом шаблоне, написанном после решения |
| Шлюз при чтении контент-файла | Одно правило в одном файле | Только в самом правиле |

Третий вариант я и выбрал — не из соображений красоты: он единственный, где новую поверхность невозможно забыть. Шлюз не прячет страницу, а не даёт ей появиться: у скрытой статьи нет ни страницы, ни записи в коллекции, и шаблоны о ней не подозревают.

## Одно правило в одном месте

Правило живёт в `lib/published.js` и целиком помещается в несколько строк:

```js
const previewing = () =>
  process.env.INCLUDE_FUTURE === "1" || process.argv.includes("--serve");

const isPublished = ({ date, draft }) => {
  if (previewing()) return true;
  if (draft === true) return false;
  return new Date(date).getTime() <= Date.now();
};
```

Применяется оно ровно один раз — в `lib/content.js`, в момент чтения контент-файла. Файл превращается в описание страницы, и это описание несёт признак `published`; страницы собираются из описаний, коллекции — из тех же страниц. Дальше ничего фильтровать не нужно: индекс блога, главная, страницы меток, ленты и `sitemap.xml` строятся из одного источника, и если записи в нём нет, то её нет нигде.

Неочевидная деталь: описание непубликуемой страницы возвращается, а не выбрасывается. Оно нужно проверке ссылок — чтобы отличать «маршрут существует, но ещё не опубликован» от «такого маршрута нет вообще». Ссылка на будущую статью при этом теряет якорь и остаётся текстом; знать об отложенной статье шлюз не мешает, в сборку он её просто не пускает.

## Развилка: что видит каждая сборка

```mermaid
flowchart TD
    A["Чтение контент-файла"]:::neutral --> B{"Предпросмотр?"}:::neutral
    B -->|"да"| C["Страница есть, даже отложенная"]:::good
    B -->|"нет"| D{"draft: true?"}:::neutral
    D -->|"да"| E["Ни страницы, ни записи в коллекциях"]:::bad
    D -->|"нет"| F{"Дата наступила?"}:::neutral
    F -->|"нет"| E
    F -->|"да"| G["Страница, метки, ленты, sitemap"]:::good
```

Одно и то же правило даёт четыре режима, и различаются они только входом:

| Что запускается | Отложенная статья | Черновик |
| --- | --- | --- |
| `npm run build` | нет | нет |
| `INCLUDE_FUTURE=1 npm run build` | да | да |
| `npm run dev`, `npm start` | да | да |
| `deploy.yml` по push или расписанию | по дате | нет |

Предпросмотр — намеренная дыра в шлюзе: без неё нельзя посмотреть статью до её дня. Чтобы дыра не выглядела дефектом, сервер пишет в лог строку `[preview]`: «видны отложенные статьи и черновики; сборка их не пишет». Через месяц я и сам не помню, что собирал с флагом, а по логу это видно сразу.

## Дата — внутреннее расписание

Тут легко переоценить значение даты. Анонсов статей у меня нет: ни в ленте, ни в соцсетях, ни отдельной страницы «скоро выйдет». Читатель не знает, что статья должна была появиться первого февраля, — он видит её в тот день, когда она появилась. Значит, дата в метаданных — моё расписание, а не обещание, данное вовне, и перенос даты у читателя ничего не нарушает.

Внутреннее расписание тоже нужно соблюдать: иначе серия теряет порядок, а её план перестаёт что-либо значить.

## Черновик — это не отложенная статья

Два поля похожи и означают разное. `date` — расписание: текст готов, переводы готовы, обложки нарисованы, статья лежит в репозитории и ждёт своего дня. `draft: true` — статья не готова вовсе: она скрыта в любую дату, пока флаг не снимут.

Правило: отложенная статья лежит в `main` полностью готовой, черновик — никогда. Работающий черновик в репозитории опасен тем, что выглядит решённым: снятый флаг — и в прод уезжает текст, которого никто не перечитывал. Сборка проверяет полноту языков и метаданные, но не качество текста.

## Без расписания шлюза мало

Шлюз решает, что попадёт в сборку. Он не решает, когда сборка случится, — а на {{GitHub Pages | статический хостинг, который публикует сайт из артефакта сборки}} её запускает push. Значит, статья с датой первого февраля ждала бы не своего дня, а следующего коммита — через день или через неделю.

Поэтому в `deploy.yml` появился запуск по расписанию:

```yaml
  schedule:
    - cron: "0 3 * * *"
  workflow_dispatch:
```

Час выбран не под аудиторию и не по трафику: три часа UTC — привычное для этого репозитория время сборки, и менять его ради статьи смысла не было. Работает не момент, а частота: важно, что сборка случается раз в сутки, а не в какую именно минуту.

```mermaid
flowchart TD
    A["Наступила дата статьи"]:::neutral --> B{"Что запускает сборку?"}:::neutral
    B -->|"push в main"| C["Статья появляется"]:::good
    B -->|"ежедневный cron"| C
    B -->|"ничего"| D["Статья ждёт следующего push"]:::bad
```

В комментарии к воркфлоу я записал то, что легко забыть через полгода: cron может задержаться на минуты, и, если в репозитории около шестидесяти дней нет активности, GitHub отключает расписание — вернуть его можно любым push или ручным запуском. То есть «публикуется само» держится не на магии, а на том, что репозиторий живой.

## Ловушка, которую создал предпросмотр

Единственная заметная поломка всплыла не в шлюзе. Eleventy не удаляет файлы, которых больше нет в сборке: он пишет поверху. Предпросмотр пишет в тот же `_site` — и после `npm run dev` там оставались страницы отложенных статей. Следующая продакшн-сборка их не перезаписывала, и самопроверка SEO падала с 66 ошибками «canonical отсутствует в sitemap».

Проверка была права: страницы, которых не должно существовать, существовали, и canonical у них не было в карте сайта. Виноват был не шлюз, а каталог сборки, поэтому лечится не фильтром, а гигиеной: `npm run build` и `npm run build:ghpages` начинаются с `scripts/clean.js`, который стирает `_site` целиком. Ручной шаг «удалите `_site` перед сборкой» из README убран — правило, которое нужно помнить руками, рано или поздно забудут; появился и отдельный `npm run clean`.

## Цена и риск

- Дата — внутреннее расписание: перенос это правка строки `date` в контент-файле, и у читателя он ничего не ломает.
- Дата живёт в двух документах — в метаданных статьи и в таблице выхода серии; сборка их не сверяет. Переносил я даты только ради более ровного расписания публикаций.
- Гранулярность — одна сборка, а не минута: статья открывается в ближайшей сборке после 00:00 UTC своего дня, и точное время зависит от расписания и задержки GitHub.
- Предпросмотр и продакшн отличаются составом: «у меня видно» ничего не доказывает, проверять надо ту сборку, что поедет на сайт.
- Правило одно — значит, и чинить его в пяти местах не придётся: не «удобно», а «нечему разойтись».

## Итог шестой статьи

- Публикация — шлюз, а не кнопка: решение принимает дата, а правило живёт в `lib/published.js` и применяется при чтении контент-файла.
- У скрытой статьи нет ни страницы, ни записи в коллекциях, поэтому индексы, страницы меток, ленты и `sitemap.xml` подчиняются правилу без правок в шаблонах.
- `date` — внутреннее расписание, `draft: true` — отсутствие готовой статьи: отложенная лежит в `main` целиком, черновик — нет.
- Шлюз без расписания не работает: `deploy.yml` собирает сайт ежедневно, иначе статья ждала бы следующего push.
- Предпросмотр — намеренная дыра в шлюзе, и она требует гигиены каталога: сборка начинается с очистки `_site`.

<!-- lang:en -->

## A gate, not a button

When an article is written ahead of time, "publish" stops being a click. A button assumes a person who shows up at the right moment and presses it; a series of twelve parts with release dates will not survive that — sooner or later the day arrives and nobody gets round to it. So the decision is made not by a person but by the date, and the rule has to be one that cannot be forgotten.

The wording is simple: an article whose `date` is in the future does not exist for the reader. Not "hidden", not "available by direct link", not "there, but not in the index" — it does not exist. "Does not exist" is a technical phrase here, and it carries the whole point. In [the first article of the series](/en/blog/dev/site-01-spec-before-code/) delayed publication was one of the two cases where the spec paid off right away; here I take apart how it works, because the release plan of the whole series rests on it.

## Surfaces I would have had to teach one by one

An article on this site is visible in more than one place. The page is only the first:

- the blog index of the view;
- the home page of the view;
- tag pages;
- an {{Atom feed | an XML feed of new entries that readers and aggregators subscribe to}};
- `sitemap.xml`;
- links from other articles.

Each surface is a separate template that walks the collection of pages. If publishing means "hide the page", it has to be hidden in seven places, and every new place is one more chance to forget. It is forgotten quietly: the page is not served, but its title stays in the feed, and you only notice from a broken link.

| Approach | What you have to do | Where the bug appears |
| --- | --- | --- |
| A filter in every template | Repeat the condition in the list, on the home page, on tag pages, in feeds, in the sitemap | Anywhere the edit did not reach |
| Hide the page but keep its entry in collections | Mark entries separately and hope every template checks the mark | In the first template written after the decision |
| A gate when the content file is read | One rule in one file | Only in the rule itself |

I chose the third option, and not for elegance: it is the only one where a new surface cannot be forgotten. The gate does not hide the page, it does not let it appear: a hidden article has neither a page nor an entry in a collection, and templates do not suspect it exists.

## One rule in one place

The rule lives in `lib/published.js` and fits in a few lines:

```js
const previewing = () =>
  process.env.INCLUDE_FUTURE === "1" || process.argv.includes("--serve");

const isPublished = ({ date, draft }) => {
  if (previewing()) return true;
  if (draft === true) return false;
  return new Date(date).getTime() <= Date.now();
};
```

It is applied exactly once — in `lib/content.js`, at the moment the content file is read. The file turns into a page description, and that description carries a `published` flag; pages are built from descriptions, collections from the same pages. Nothing after that needs filtering: the blog index, the home page, tag pages, feeds and `sitemap.xml` are built from one source, and if the entry is not there, it is nowhere.

A non-obvious detail: the description of an unpublished page is returned, not thrown away. The link checker needs it to tell "the route exists but is not published yet" from "there is no such route at all". A link to a future article loses its anchor and stays as text; the gate does not stop itself from knowing about a delayed article, it simply does not let it into the build.

## The decision point: what each build sees

```mermaid
flowchart TD
    A["Reading the content file"]:::neutral --> B{"Preview?"}:::neutral
    B -->|"yes"| C["The page exists, even a delayed one"]:::good
    B -->|"no"| D{"draft: true?"}:::neutral
    D -->|"yes"| E["No page, no entry in collections"]:::bad
    D -->|"no"| F{"Has the date come?"}:::neutral
    F -->|"no"| E
    F -->|"yes"| G["Page, tags, feeds, sitemap"]:::good
```

The same rule yields four modes, and they differ only in their input:

| What runs | Delayed article | Draft |
| --- | --- | --- |
| `npm run build` | no | no |
| `INCLUDE_FUTURE=1 npm run build` | yes | yes |
| `npm run dev`, `npm start` | yes | yes |
| `deploy.yml` on push or schedule | by date | no |

The preview is a deliberate hole in the gate: without it you cannot look at an article before its day. So that the hole does not look like a defect, the server writes a `[preview]` line to the log: "delayed articles and drafts are visible; the build does not write them". A month later I do not remember myself that I built with the flag, and the log shows it at once.

## The date is an internal schedule

It is easy to overrate the date here. I have no announcements of articles: not in the feed, not on social networks, no "coming soon" page. The reader does not know that an article was supposed to appear on the first of February — they see it on the day it appeared. So the date in the metadata is my schedule, not a promise made outwardly, and moving the date breaks nothing for the reader.

An internal schedule still has to be kept: otherwise the series loses its order and its plan stops meaning anything.

## A draft is not a delayed article

The two fields look alike and mean different things. `date` is a schedule: the text is ready, the translations are ready, the covers are drawn, the article sits in the repository and waits for its day. `draft: true` means the article is not ready at all: it is hidden on any date until the flag is removed.

The rule: a delayed article sits in `main` completely finished, a draft never does. A working draft in the repository is dangerous because it looks settled: remove the flag and text nobody reread goes to production. The build checks that the languages are complete and the metadata is valid, but not the quality of the text.

## A gate is not enough without a schedule

The gate decides what gets into the build. It does not decide when the build happens — and on {{GitHub Pages | static hosting that publishes the site from a build artifact}} a push triggers it. So an article dated the first of February would wait not for its day but for the next commit — in a day or in a week.

That is why `deploy.yml` got a scheduled run:

```yaml
  schedule:
    - cron: "0 3 * * *"
  workflow_dispatch:
```

The hour was chosen neither for the audience nor by traffic: three o'clock UTC is the build time that is customary for this repository, and there was no point in changing it for an article. What works is the frequency, not the moment: what matters is that the build happens once a day, not at which minute exactly.

```mermaid
flowchart TD
    A["The article's date has come"]:::neutral --> B{"What triggers the build?"}:::neutral
    B -->|"push to main"| C["The article appears"]:::good
    B -->|"daily cron"| C
    B -->|"nothing"| D["The article waits for the next push"]:::bad
```

In a comment in the workflow I wrote down what is easy to forget six months later: cron can be delayed by minutes, and if the repository has no activity for about sixty days, GitHub disables the schedule — it can be brought back by any push or a manual run. So "publishes itself" rests not on magic but on the repository being alive.

## The trap the preview created

The only notable breakage surfaced not in the gate. Eleventy does not delete files that are no longer in the build: it writes over the top. The preview writes to the same `_site` — and after `npm run dev` the pages of delayed articles stayed there. The next production build did not overwrite them, and the SEO self-check failed with 66 errors "canonical is missing from the sitemap".

The check was right: pages that should not exist did exist, and their canonicals were not in the sitemap. The culprit was not the gate but the build directory, so the cure is not a filter but hygiene: `npm run build` and `npm run build:ghpages` start with `scripts/clean.js`, which wipes `_site` entirely. The manual step "delete `_site` before building" is gone from the README — a rule you have to remember by hand will sooner or later be forgotten; a separate `npm run clean` also appeared.

## Cost and risk

- The date is an internal schedule: moving it is an edit of the `date` line in the content file, and it breaks nothing for the reader.
- The date lives in two documents — in the article's metadata and in the series release table; the build does not cross-check them. I moved dates only to make the publishing schedule more even.
- The granularity is one build, not a minute: the article opens in the nearest build after 00:00 UTC of its day, and the exact time depends on the schedule and on GitHub's delay.
- The preview and production differ in what they contain: "I can see it here" proves nothing, you have to check the build that will go to the site.
- There is one rule — so there is no need to fix it in five places: not "convenient", but "nothing to drift apart".

## Summary of part six

- Publishing is a gate, not a button: the date makes the decision, and the rule lives in `lib/published.js` and is applied when the content file is read.
- A hidden article has neither a page nor an entry in collections, so indexes, tag pages, feeds and `sitemap.xml` obey the rule with no edits in templates.
- `date` is an internal schedule, `draft: true` means the article is not ready: a delayed one sits in `main` whole, a draft does not.
- A gate does not work without a schedule: `deploy.yml` builds the site daily, otherwise the article would wait for the next push.
- The preview is a deliberate hole in the gate, and it demands directory hygiene: the build starts by cleaning `_site`.

<!-- lang:he -->

## שער, לא כפתור

כשמאמר נכתב מראש, «לפרסם» חדל להיות לחיצה. כפתור מניח אדם שיגיע ברגע הנכון וילחץ; סדרה של שנים־עשר חלקים עם תאריכי יציאה לא תעמוד בזה — מוקדם או מאוחר היום מגיע, והיד לא מגיעה. לכן ההחלטה מתקבלת לא על ידי אדם אלא על ידי התאריך, והכלל חייב להיות כזה שאי אפשר לשכוח להחיל אותו.

הניסוח פשוט: מאמר שה־`date` שלו בעתיד לא קיים בעבור הקורא. לא «מוסתר», לא «זמין בקישור ישיר», לא «קיים, אבל לא באינדקס» — לא קיים. «לא קיים» הוא כאן מונח טכני, ובו כל העיקר. ב[מאמר הראשון בסדרה](/he/blog/dev/site-01-spec-before-code/) פרסום נדחה היה אחד משני המקרים שבהם המפרט השתלם מיד; כאן אני מפרק את אופן פעולתו, כי עליו נשענת תוכנית היציאה של כל הסדרה.

## המשטחים שהיה צריך ללמד אחד אחד

למאמר באתר הזה יש יותר ממקום אחד שבו רואים אותו. העמוד הוא רק הראשון:

- אינדקס הבלוג של התצוגה;
- העמוד הראשי של התצוגה;
- עמודי תגיות;
- {{פיד Atom | פיד XML של רשומות חדשות שקוראים ומאגדים נרשמים אליו}};
- `sitemap.xml`;
- קישורים ממאמרים אחרים.

כל משטח הוא תבנית נפרדת שעוברת על אוסף העמודים. אם מבינים פרסום כ«הסתרת עמוד», צריך להסתיר בשבעה מקומות, וכל מקום חדש הוא עוד הזדמנות לשכוח. השכחה שקטה: העמוד לא מוגש, אבל הכותרת שלו נשארת בפיד, ורואים את זה רק לפי קישור שבור.

| גישה | מה צריך לעשות | איפה מופיעה השגיאה |
| --- | --- | --- |
| מסנן בכל תבנית | לחזור על התנאי ברשימה, בעמוד הראשי, בעמודי התגיות, בפידים וב־sitemap | בכל מקום שהתיקון לא הגיע אליו |
| להסתיר את העמוד אך להשאיר רשומה באוספים | לסמן רשומות בנפרד ולקוות שכל התבניות בודקות את הסימון | בתבנית הראשונה שנכתבה אחרי ההחלטה |
| שער בקריאת קובץ התוכן | כלל אחד בקובץ אחד | רק בכלל עצמו |

בחרתי באפשרות השלישית, ולא מטעמי יופי: היא היחידה שבה אי אפשר לשכוח משטח חדש. השער לא מסתיר את העמוד אלא לא נותן לו להופיע: למאמר מוסתר אין לא עמוד ולא רשומה באוסף, והתבניות לא חושדות בקיומו.

## כלל אחד במקום אחד

הכלל חי ב־`lib/published.js` ונכנס כולו בכמה שורות:

```js
const previewing = () =>
  process.env.INCLUDE_FUTURE === "1" || process.argv.includes("--serve");

const isPublished = ({ date, draft }) => {
  if (previewing()) return true;
  if (draft === true) return false;
  return new Date(date).getTime() <= Date.now();
};
```

הוא מוחל פעם אחת בדיוק — ב־`lib/content.js`, ברגע קריאת קובץ התוכן. הקובץ הופך לתיאור עמוד, והתיאור נושא סימן `published`; עמודים נבנים מתיאורים, אוספים — מאותם עמודים. מכאן והלאה אין מה לסנן: אינדקס הבלוג, העמוד הראשי, עמודי התגיות, הפידים ו־`sitemap.xml` נבנים ממקור אחד, ואם הרשומה לא נמצאת בו, היא לא נמצאת בשום מקום.

פרט לא מובן מאליו: תיאור של עמוד שאינו מתפרסם מוחזר ולא נזרק. הוא נחוץ לבדיקת הקישורים — כדי להבחין בין «המסלול קיים, אבל עדיין לא פורסם» לבין «אין מסלול כזה בכלל». קישור למאמר עתידי מאבד את העוגן ונשאר טקסט; השער לא מונע מעצמו לדעת על מאמר נדחה, הוא פשוט לא מכניס אותו לבנייה.

## הצומת: מה רואה כל בנייה

```mermaid
flowchart TD
    A["קריאת קובץ התוכן"]:::neutral --> B{"תצוגה מקדימה?"}:::neutral
    B -->|"כן"| C["העמוד קיים, גם נדחה"]:::good
    B -->|"לא"| D{"draft: true?"}:::neutral
    D -->|"כן"| E["אין עמוד ואין רשומה באוספים"]:::bad
    D -->|"לא"| F{"התאריך הגיע?"}:::neutral
    F -->|"לא"| E
    F -->|"כן"| G["עמוד, תגיות, פידים, sitemap"]:::good
```

אותו כלל נותן ארבעה מצבים, והם נבדלים רק בקלט:

| מה רץ | מאמר נדחה | טיוטה |
| --- | --- | --- |
| `npm run build` | לא | לא |
| `INCLUDE_FUTURE=1 npm run build` | כן | כן |
| `npm run dev`, `npm start` | כן | כן |
| `deploy.yml` ב־push או לפי לוח זמנים | לפי תאריך | לא |

התצוגה המקדימה היא פרצה מכוונת בשער: בלעדיה אי אפשר לראות מאמר לפני יומו. כדי שהפרצה לא תיראה כפגם, השרת כותב ללוג שורה `[preview]`: «מאמרים נדחים וטיוטות נראים; הבנייה לא כותבת אותם». כעבור חודש אני עצמי לא זוכר שבניתי עם הדגל, ומהלוג רואים זאת מיד.

## התאריך הוא לוח זמנים פנימי

קל להפריז כאן בחשיבות התאריך. אין לי הכרזות על מאמרים: לא בפיד, לא ברשתות, ולא עמוד «בקרוב». הקורא לא יודע שהמאמר היה אמור להופיע בראשון בפברואר — הוא רואה אותו ביום שבו הופיע. כלומר התאריך במטא־נתונים הוא לוח הזמנים שלי, לא הבטחה כלפי חוץ, והזזת התאריך לא פוגעת בקורא בשום דבר.

גם לוח זמנים פנימי צריך לקיים: אחרת הסדרה מאבדת את הסדר, והתוכנית שלה חדלה לומר משהו.

## טיוטה אינה מאמר נדחה

שני השדות דומים ומשמעותם שונה. `date` הוא לוח זמנים: הטקסט מוכן, התרגומים מוכנים, העטיפות מצוירות, המאמר שוכב במאגר וממתין ליומו. `draft: true` — המאמר לא מוכן כלל: הוא מוסתר בכל תאריך עד שהדגל יוסר.

הכלל: מאמר נדחה שוכב ב־`main` מוכן לגמרי, טיוטה — אף פעם. טיוטה עובדת במאגר מסוכנת משום שהיא נראית סגורה: מסירים את הדגל, ולייצור עולה טקסט שאיש לא קרא שוב. הבנייה בודקת שהשפות שלמות והמטא־נתונים תקינים, אבל לא את איכות הטקסט.

## שער בלי לוח זמנים לא מספיק

השער מחליט מה ייכנס לבנייה. הוא לא מחליט מתי הבנייה תתבצע — וב־{{GitHub Pages | אירוח סטטי שמפרסם את האתר מתוצר הבנייה}} אותה מפעיל push. כלומר מאמר שתאריכו הראשון בפברואר היה ממתין לא ליומו אלא ל־commit הבא — בעוד יום או בעוד שבוע.

לכן ב־`deploy.yml` נוספה הרצה לפי לוח זמנים:

```yaml
  schedule:
    - cron: "0 3 * * *"
  workflow_dispatch:
```

השעה לא נבחרה לפי הקהל ולא לפי התעבורה: שלוש לפנות בוקר UTC היא שעת הבנייה המקובלת במאגר הזה, ולא היה טעם לשנות אותה בגלל מאמר. מה שעובד הוא התדירות, לא הרגע: חשוב שהבנייה מתרחשת פעם ביממה, לא באיזו דקה בדיוק.

```mermaid
flowchart TD
    A["תאריך המאמר הגיע"]:::neutral --> B{"מה מפעיל את הבנייה?"}:::neutral
    B -->|"push ל-main"| C["המאמר מופיע"]:::good
    B -->|"cron יומי"| C
    B -->|"שום דבר"| D["המאמר ממתין ל-push הבא"]:::bad
```

בהערה ל־workflow רשמתי את מה שקל לשכוח אחרי חצי שנה: cron עלול להתעכב בדקות, ואם במאגר אין פעילות כשישים יום, GitHub מכבה את לוח הזמנים — אפשר להחזיר אותו בכל push או בהרצה ידנית. כלומר «מתפרסם מעצמו» נשען לא על קסם אלא על כך שהמאגר חי.

## המלכודת שיצרה התצוגה המקדימה

התקלה הבולטת היחידה צצה לא בשער. Eleventy לא מוחק קבצים שכבר אינם בבנייה: הוא כותב מעליהם. התצוגה המקדימה כותבת לאותו `_site` — ואחרי `npm run dev` נשארו שם עמודים של מאמרים נדחים. בניית הייצור הבאה לא דרסה אותם, ובדיקת ה־SEO העצמית נפלה עם 66 שגיאות «canonical חסר ב־sitemap».

הבדיקה צדקה: עמודים שלא היו אמורים להתקיים התקיימו, וה־canonical שלהם לא היה במפת האתר. האשם לא היה השער אלא ספריית הבנייה, ולכן התרופה היא לא מסנן אלא היגיינה: `npm run build` ו־`npm run build:ghpages` מתחילים ב־`scripts/clean.js`, שמוחק את `_site` כולו. הצעד הידני «מחקו את `_site` לפני הבנייה» הוסר מה־README — כלל שצריך לזכור ביד יישכח במוקדם או במאוחר; ונוסף גם `npm run clean` נפרד.

## מחיר וסיכון

- התאריך הוא לוח זמנים פנימי: הזזתו היא עריכת שורת `date` בקובץ התוכן, והיא לא שוברת דבר אצל הקורא.
- התאריך חי בשני מסמכים — במטא־נתוני המאמר ובטבלת היציאה של הסדרה; הבנייה לא משווה ביניהם. הזזתי תאריכים רק כדי לקבל לוח פרסומים אחיד יותר.
- הגרעיניות היא בנייה אחת, לא דקה: המאמר נפתח בבנייה הקרובה אחרי 00:00 UTC של יומו, והשעה המדויקת תלויה בלוח הזמנים ובעיכוב של GitHub.
- התצוגה המקדימה והייצור נבדלים בהרכב: «אצלי רואים» לא מוכיח דבר, צריך לבדוק את הבנייה שתעלה לאתר.
- הכלל אחד — ולכן אין צורך לתקן אותו בחמישה מקומות: לא «נוח», אלא «אין ממה להיפרד».

## סיכום החלק השישי

- פרסום הוא שער, לא כפתור: ההחלטה בידי התאריך, והכלל חי ב־`lib/published.js` ומוחל בקריאת קובץ התוכן.
- למאמר מוסתר אין לא עמוד ולא רשומה באוספים, ולכן אינדקסים, עמודי תגיות, פידים ו־`sitemap.xml` מצייתים לכלל בלי עריכות בתבניות.
- `date` הוא לוח זמנים פנימי, `draft: true` — המאמר לא מוכן: נדחה שוכב ב־`main` שלם, טיוטה — לא.
- שער בלי לוח זמנים לא עובד: `deploy.yml` בונה את האתר מדי יום, אחרת המאמר היה ממתין ל־push הבא.
- התצוגה המקדימה היא פרצה מכוונת בשער, והיא דורשת היגיינת ספרייה: הבנייה מתחילה בניקוי `_site`.
