---
slug: site-07-build-that-fails
view: dev
date: 2027-02-09
tags: ["ci-cd", "automation"]
series: site-build
part: 4
translations:
  ru:
    title: "Сборка, которая падает раньше читателя"
    excerpt: "Какие ошибки сайта не видно глазами и как их ловит npm run build: ключи переводов, незакрытая скобка в CSS, карта сайта, обложки."
  en:
    title: "A build that fails before the reader notices"
    excerpt: "Which site errors you can't see by eye and how npm run build catches them: translation keys, an unclosed brace in CSS, the sitemap, covers."
  he:
    title: "בנייה שנופלת לפני שהקורא שם לב"
    excerpt: "אילו שגיאות באתר לא רואים בעין ואיך npm run build תופס אותן: מפתחות תרגום, סוגר לא סגור ב-CSS, מפת האתר, עטיפות."
---

<!-- lang:ru -->

Однажды у этого сайта пропало оформление иконок в подвале. Ошибок не было: страница открывалась, HTML был правильным. Оказалось, в CSS не закрыта скобка, и браузер молча отбросил правила после неё.

Такие ошибки я и отдаю сборке: те, что не видны и могут повториться.

## До генератора

`npm run build` сначала запускает `check-content.js`. Он останавливает сборку, если:

- в русском, английском и ивритском словарях разные ключи;
- шаблон просит подпись, которой нет;
- шаблон одного раздела берёт подпись другого;
- в CSS не сходятся скобки или селектор стоит сразу за селектором;
- в статье не хватает языка, метки или описания.

Вторая проверка сравнивает обложки с заголовками. Заголовок поправил, обложку не обновил: сборка падает и подсказывает команду.

## После генератора

`check-seo.js` открывает готовую папку так, как её увидит поисковик:

- у каждой страницы свой заголовок и описание;
- в карте сайта ровно те страницы, которые можно индексировать;
- внутренние ссылки ведут на существующие страницы;
- данные для поисковиков (JSON-LD) разбираются без ошибок, и адрес статьи в них верный;
- обложка действительно PNG размером 1200×630. Размер читается из самого файла, а не из тега рядом.

Карта сайта, ленты и метаданные строятся из тех же файлов, что и страницы, поэтому расходиться им особенно негде. Проверка нужна на случай, если я сломаю сам шаблон.

## Проверка должна быть узкой

После переименования раздела «Developer» старое слово осталось в нескольких подписях. Запретить его на всём сайте нельзя: в статьях это обычное слово. Поэтому проверка читает только страницы, которые описывают раздел, и только заголовки, описания и подписи переключателя. Проверку с ложными тревогами я бы быстро отключил.

## Чего она не ловит

Плохой перевод, скучный текст, медленную страницу и ошибку в JavaScript. Для двух последних есть готовые инструменты, до них я ещё не дошёл.

Если сборка упала, сайт остаётся прежним: новая версия выкладывается только после всех проверок.

<!-- lang:en -->

Once, the icon styling in this site's footer disappeared. There were no errors: the page opened and the HTML was correct. It turned out that a brace in the CSS wasn't closed, and the browser silently dropped the rules after it.

These are the errors I hand to the build: the ones you can't see and that can happen again.

## Before the generator

`npm run build` first runs `check-content.js`. It stops the build if:

- the Russian, English, and Hebrew dictionaries have different keys;
- a template asks for a caption that doesn't exist;
- a template of one section takes a caption from the other;
- braces in the CSS don't match, or one selector directly follows another;
- a post lacks a language, a tag, or a description.

A second check compares covers with titles. If I correct a title and don't update the cover, the build fails and suggests the command.

## After the generator

`check-seo.js` opens the finished folder the way a search engine will see it:

- every page has its own title and description;
- the sitemap has exactly the pages that may be indexed;
- internal links lead to existing pages;
- the data for search engines (JSON-LD) parses without errors and has the right post address;
- a cover really is a 1200×630 PNG. The size is read from the file itself, not from the tag next to it.

The sitemap, feeds, and metadata are built from the same files as the pages, so there is little room for them to diverge. The check is there in case I break the template itself.

## A check should be narrow

After the "Developer" section was renamed, the old word stayed in several captions. It can't be banned across the site: in posts it is an ordinary word. So the check reads only the pages that describe the section, and only titles, descriptions, and the switch captions. I would soon turn off a check that kept raising false alarms.

## What it doesn't catch

A poor translation, a boring text, a slow page, or a JavaScript error. There are ready-made tools for the last two; I haven't got to them yet.

If the build fails, the site stays as it was: a new version goes out only after all the checks.

<!-- lang:he -->

פעם נעלם העיצוב של האייקונים בתחתית האתר הזה. לא היו שגיאות: העמוד נפתח וה-HTML היה תקין. התברר שב-CSS לא נסגר סוגר, והדפדפן השליך בשקט את הכללים שאחריו.

שגיאות כאלה אני מעביר לבנייה: אלה שלא רואים ושיכולות לחזור.

## לפני המחולל

`npm run build` מריץ קודם את `check-content.js`. הוא עוצר את הבנייה אם:

- במילונים ברוסית, באנגלית ובעברית יש מפתחות שונים;
- תבנית מבקשת כיתוב שלא קיים;
- תבנית של מדור אחד לוקחת כיתוב של האחר;
- הסוגריים ב-CSS לא מתאזנים או שסלקטור בא ישר אחרי סלקטור;
- בפוסט חסרים שפה, תגית או תיאור.

בדיקה שנייה משווה את העטיפות לכותרות. אם תיקנתי כותרת ולא עדכנתי עטיפה, הבנייה נופלת ומציעה את הפקודה.

## אחרי המחולל

`check-seo.js` פותח את התיקייה המוכנה כמו שמנוע חיפוש יראה אותה:

- לכל עמוד כותרת ותיאור משלו;
- במפת האתר נמצאים בדיוק העמודים שמותר לאנדקס;
- קישורים פנימיים מובילים לעמודים קיימים;
- הנתונים למנועי חיפוש (JSON-LD) נקראים בלי שגיאות וכתובת הפוסט בהם נכונה;
- העטיפה היא באמת PNG בגודל 1200×630. הגודל נקרא מהקובץ עצמו ולא מהתג שלידו.

מפת האתר, הפידים והמטא-דאטה נבנים מאותם קבצים כמו העמודים, ולכן כמעט אין להם איפה להיפרד. הבדיקה נחוצה למקרה שאשבור את התבנית עצמה.

## בדיקה צריכה להיות צרה

אחרי שמדור «Developer» שינה שם, המילה הישנה נשארה בכמה כיתובים. אי אפשר לאסור אותה בכל האתר: בפוסטים זו מילה רגילה. לכן הבדיקה קוראת רק עמודים שמתארים את המדור, ורק כותרות, תיאורים וכיתובים של המתג. בדיקה עם אזעקות שווא הייתי מכבה מהר.

## מה היא לא תופסת

תרגום גרוע, טקסט משעמם, עמוד איטי ושגיאת JavaScript. לשני האחרונים יש כלים מוכנים, ועוד לא הגעתי אליהם.

אם הבנייה נפלה, האתר נשאר כמו שהיה: גרסה חדשה עולה רק אחרי כל הבדיקות.
