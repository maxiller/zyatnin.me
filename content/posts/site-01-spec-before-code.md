---
slug: site-01-spec-before-code
view: dev
date: 2027-01-19
tags: ["spec-driven-dev", "process"]
series: site-build
part: 1
translations:
  ru:
    title: "Сайт по спецификации: что окупилось, а что нет"
    excerpt: "Я написал требования к личному сайту, когда он уже работал. Что нашёл первый разбор, какие решения окупились и где я переплатил."
  en:
    title: "A site built to a spec: what paid off and what didn't"
    excerpt: "I wrote requirements for my personal site when it was already running. What the first review found, which decisions paid off, and where I overpaid."
  he:
    title: "אתר לפי מפרט: מה השתלם ומה לא"
    excerpt: "כתבתי דרישות לאתר האישי שלי כשהוא כבר עבד. מה מצאה הבדיקה הראשונה, אילו החלטות השתלמו ואיפה שילמתי יותר מדי."
---

<!-- lang:ru -->

Этот сайт начинался как визитка. Потом появились блог, второй вид для инженерных заметок, английский и иврит. Однажды я не смог ответить, какие страницы обязаны существовать и почему переключатель языка ведёт не туда.

Тогда я написал {{SRS | Software Requirements Specification: документ с требованиями к программе}}. Начал с разбора того, что уже работает, и записывал дефект, только если видел его в коде или на собранной странице. Нашлось такое:

- мобильное меню не открывается из-за разных имён класса в шаблоне и стилях;
- даты в карточках пустые;
- у всех статей одно и то же описание для поисковика;
- без JavaScript часть главной не видна.

У каждого требования появился номер. Теперь можно написать «не выполняется FR-42 на ширине 375 пикселей» и понять, когда задача закончена. Номер попадает и в коммит, так что через полгода видно, зачем было изменение.

## Что окупилось

**Проверки в сборке.** Когда вид «Developer» переименовали в «Инженер», старое имя осталось в подписях страниц меток. Глазами я его не заметил. Теперь [сборка падает](/ru/blog/dev/site-07-build-that-fails/), если находит такое.

**Один файл на страницу.** Раньше у каждой статьи было три файла, по одному на язык. [Их слияние](/ru/blog/dev/site-04-one-page-one-file/) убрало ошибку «дату поправил только в русском».

## Где переплатил

**Обложки.** Я поручил агенту решить, как их рисовать. Получился генератор SVG, отрисовка PNG при сборке и три исходника на каждую статью. Картинка в превью нужна, но хватило бы решения попроще. Сначала стоило назвать цену, на которую я согласен.

**Два вида и три языка.** Каждая новая подпись пишется трижды, каждая правка вёрстки проверяется ещё и справа налево. Я бы сделал это снова, но представлял работу меньшей.

## Что не сделано

Нет линтеров, тестов скриптов и замеров скорости. Статистики посещений тоже нет, поэтому я не знаю, что дали сайту английский и иврит.

## Как было раньше

Я сохранил старые версии: [март](/archive/2026-03-portfolio/), [апрель](/archive/2026-04-eleventy/), [октябрь](/archive/2026-10-support-desk/) и [первую с двумя видами](/archive/2026-10-two-views/). В марте страницу собирал JavaScript в браузере, и без него она была пустой. В апреле тот же дизайн уже собирался заранее.

<!-- lang:en -->

This site started as a business card. Then came a blog, a second view for engineering notes, English, and Hebrew. One day I couldn't say which pages were supposed to exist or why the language switch led to the wrong place.

So I wrote an {{SRS | Software Requirements Specification: a document with the requirements for a program}}. I started by reviewing what already worked, and recorded a defect only if I saw it in the code or on a built page. I found things like these:

- the mobile menu doesn't open because the class name differs between the template and the styles;
- dates on the cards are empty;
- all posts have the same description for search engines;
- part of the home page is invisible without JavaScript.

Every requirement got a number. Now I can write "FR-42 fails at a width of 375 pixels" and know when the task is finished. The number also goes into the commit, so six months later you can see why a change was made.

## What paid off

**Checks in the build.** When the "Developer" view was renamed to "Engineer," the old name stayed in the captions of tag pages. I hadn't noticed it by eye. Now [the build fails](/en/blog/dev/site-07-build-that-fails/) if it finds one.

**One file per page.** Every post used to have three files, one per language. [Merging them](/en/blog/dev/site-04-one-page-one-file/) removed the mistake of correcting a date only in Russian.

## Where I overpaid

**Covers.** I let the agent decide how to draw them. The result was an SVG generator, PNG rendering at build time, and three source files per post. A preview picture is needed, but something simpler would have been enough. I should have named the price I was willing to pay first.

**Two views and three languages.** Every new caption is written three times, and every layout change is also checked right to left. I would do it again, but I had imagined less work.

## What isn't done

There are no linters, script tests, or speed measurements. There are no visit statistics either, so I don't know what English and Hebrew have given the site.

## How it used to be

I kept the old versions: [March](/archive/2026-03-portfolio/), [April](/archive/2026-04-eleventy/), [October](/archive/2026-10-support-desk/), and [the first with two views](/archive/2026-10-two-views/). In March, JavaScript built the page in the browser, and without it the page was empty. In April, the same design was already built in advance.

<!-- lang:he -->

האתר הזה התחיל ככרטיס ביקור. אחר כך הגיעו בלוג, תצוגה שנייה לרשימות הנדסיות, אנגלית ועברית. יום אחד לא ידעתי להגיד אילו עמודים חייבים להתקיים ולמה מתג השפה מוביל למקום הלא נכון.

אז כתבתי {{SRS | Software Requirements Specification: מסמך עם הדרישות מהתוכנה}}. התחלתי מבדיקה של מה שכבר עובד, ורשמתי פגם רק אם ראיתי אותו בקוד או בעמוד בנוי. מצאתי דברים כאלה:

- התפריט בנייד לא נפתח, כי שם ה-class שונה בין התבנית לסגנונות;
- התאריכים בכרטיסים ריקים;
- לכל הפוסטים אותו תיאור למנועי חיפוש;
- בלי JavaScript חלק מעמוד הבית לא נראה.

כל דרישה קיבלה מספר. עכשיו אפשר לכתוב «FR-42 לא מתקיימת ברוחב 375 פיקסלים» ולדעת מתי המשימה הסתיימה. המספר נכנס גם לקומיט, וכך אחרי חצי שנה רואים למה נעשה השינוי.

## מה השתלם

**בדיקות בבנייה.** כשהתצוגה «Developer» קיבלה את השם «מהנדס», השם הישן נשאר בכיתובים של עמודי התגיות. בעין לא שמתי לב. עכשיו [הבנייה נופלת](/he/blog/dev/site-07-build-that-fails/) אם היא מוצאת דבר כזה.

**קובץ אחד לעמוד.** פעם לכל פוסט היו שלושה קבצים, אחד לכל שפה. [האיחוד שלהם](/he/blog/dev/site-04-one-page-one-file/) ביטל את הטעות של תיקון תאריך רק ברוסית.

## איפה שילמתי יותר מדי

**עטיפות.** נתתי לסוכן להחליט איך לצייר אותן. יצאו מחולל SVG, רינדור PNG בזמן הבנייה ושלושה קובצי מקור לכל פוסט. תמונה לתצוגה מקדימה נחוצה, אבל היה מספיק פתרון פשוט יותר. הייתי צריך להגיד קודם איזה מחיר מקובל עליי.

**שתי תצוגות ושלוש שפות.** כל כיתוב חדש נכתב שלוש פעמים, וכל שינוי בעיצוב נבדק גם מימין לשמאל. הייתי עושה את זה שוב, אבל דמיינתי פחות עבודה.

## מה לא נעשה

אין לינטרים, אין בדיקות לסקריפטים ואין מדידות מהירות. גם סטטיסטיקת ביקורים אין, ולכן אני לא יודע מה האנגלית והעברית נתנו לאתר.

## איך זה היה פעם

שמרתי את הגרסאות הישנות: [מרץ](/archive/2026-03-portfolio/), [אפריל](/archive/2026-04-eleventy/), [אוקטובר](/archive/2026-10-support-desk/) ו[הראשונה עם שתי תצוגות](/archive/2026-10-two-views/). במרץ JavaScript בנה את העמוד בדפדפן, ובלעדיו הוא היה ריק. באפריל אותו עיצוב כבר נבנה מראש.
