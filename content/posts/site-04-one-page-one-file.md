---
slug: site-04-one-page-one-file
view: dev
date: 2027-01-26
tags: ["eleventy", "automation"]
series: site-build
part: 2
translations:
  ru:
    title: "Одна страница, один файл, три языка"
    excerpt: "Как хранить русскую, английскую и ивритскую версии статьи в одном Markdown-файле, что проверяет сборка и почему иврит почти не потребовал своих стилей."
  en:
    title: "One page, one file, three languages"
    excerpt: "How to keep the Russian, English, and Hebrew versions of a post in one Markdown file, what the build checks, and why Hebrew needed almost no styles of its own."
  he:
    title: "עמוד אחד, קובץ אחד, שלוש שפות"
    excerpt: "איך לשמור את הגרסאות ברוסית, באנגלית ובעברית בקובץ Markdown אחד, מה הבנייה בודקת ולמה העברית כמעט לא דרשה סגנונות משלה."
---

<!-- lang:ru -->

Сайт лежит на GitHub Pages: ни сервера, ни базы, только репозиторий. Поэтому данные каждой страницы хранятся в файле и читаются один раз, при сборке.

Сначала у статьи было три файла, по одному на язык, и в каждом своя копия даты и меток. Явных поломок я не видел. Но стоило поправить дату в одном файле и забыть про другие, статья вышла бы в разные дни на разных языках.

## Как выглядит файл

Общее написано один раз, переводимое лежит рядом:

```yaml
---
slug: podman-vs-docker
view: dev
date: 2026-01-19
tags: ["podman", "containers"]
translations:
  ru: { title: "…", excerpt: "…" }
  en: { title: "…", excerpt: "…" }
  he: { title: "…", excerpt: "…" }
---
```

Ниже идёт текст: три раздела, каждый начинается с комментария-маркера с кодом языка.

Адреса и макета в файле нет. Их выводит код из `view` и `slug`, поэтому инженерная статья не может случайно попасть по адресу раздела лида.

## Что проверяется

До сборки страниц скрипт читает все файлы и останавливается, если:

- нет одного из языков;
- в метаданных опечатка вроде `tag` вместо `tags`;
- такой метки нет в словаре;
- описание короче 40 или длиннее 200 символов;
- `slug` не совпадает с именем файла.

Подписи интерфейса лежат отдельно, в трёх JSON-файлах с одинаковым набором ключей. Ключ, который добавили только в русский, тоже останавливает сборку.

## Иврит

Направление письма задано в словаре языка, шаблон ставит его в `<html dir="rtl">`. В стилях вместо `left` и `right` стоят логические свойства: `margin-inline-start`, `padding-inline-end`. Браузер сам меняет сторону.

Отдельное правило понадобилось в основном выезжающей панели: её двигает `transform`, а у него логического направления нет.

Ещё легко забыть про подписи для скринридеров. На странице их не видно, но если они остались русскими, человек услышит русский посреди иврита.

## Что неудобно

Статью нельзя выпустить на одном языке: без ивритского раздела не выйдет и русская. Редактора с формой нет, поля надо помнить. И проверка видит, что перевод есть, но не видит, хороший ли он.

CMS я не взял, потому что хотел менять вёрстку и структуру прямо в репозитории. Если бы статьи писал кто-то кроме меня, я бы подумал ещё раз.

<!-- lang:en -->

The site lives on GitHub Pages: no server, no database, just a repository. So the data for each page is stored in a file and read once, at build time.

At first a post had three files, one per language, each with its own copy of the date and tags. I didn't see any obvious breakage. But if I had corrected the date in one file and forgotten the others, the post would have come out on different days in different languages.

## What the file looks like

What is shared is written once, and what is translated sits next to it:

```yaml
---
slug: podman-vs-docker
view: dev
date: 2026-01-19
tags: ["podman", "containers"]
translations:
  ru: { title: "…", excerpt: "…" }
  en: { title: "…", excerpt: "…" }
  he: { title: "…", excerpt: "…" }
---
```

The text follows: three sections, each starting with a comment marker that holds the language code.

The file has no address or layout. Code derives them from `view` and `slug`, so an engineering post can't accidentally end up at an address in the lead section.

## What is checked

Before building pages, a script reads all the files and stops if:

- one of the languages is missing;
- the metadata has a typo such as `tag` instead of `tags`;
- a tag isn't in the dictionary;
- the description is shorter than 40 or longer than 200 characters;
- `slug` doesn't match the file name.

Interface captions live separately, in three JSON files with the same set of keys. A key added only to Russian also stops the build.

## Hebrew

The writing direction is set in the language dictionary, and the template puts it in `<html dir="rtl">`. Instead of `left` and `right`, the styles use logical properties: `margin-inline-start`, `padding-inline-end`. The browser switches sides by itself.

The main thing that needed its own rule was the sliding panel: `transform` moves it, and that has no logical direction.

It's also easy to forget captions for screen readers. They aren't visible on the page, but if they stay in Russian, a person will hear Russian in the middle of Hebrew.

## What is inconvenient

A post can't be released in one language: without the Hebrew section, the Russian one won't come out either. There is no editor with a form, so you have to remember the fields. And the check sees that a translation exists but not whether it is good.

I didn't take a CMS because I wanted to change the layout and structure right in the repository. If someone other than me were writing the posts, I would think again.

<!-- lang:he -->

האתר נמצא ב-GitHub Pages: בלי שרת, בלי מסד נתונים, רק מאגר. לכן הנתונים של כל עמוד נשמרים בקובץ ונקראים פעם אחת, בזמן הבנייה.

בהתחלה לפוסט היו שלושה קבצים, אחד לכל שפה, ובכל אחד עותק משלו של התאריך והתגיות. לא ראיתי תקלות בולטות. אבל אם הייתי מתקן תאריך בקובץ אחד ושוכח את האחרים, הפוסט היה יוצא בימים שונים בשפות שונות.

## איך נראה הקובץ

המשותף כתוב פעם אחת, והמתורגם נמצא לידו:

```yaml
---
slug: podman-vs-docker
view: dev
date: 2026-01-19
tags: ["podman", "containers"]
translations:
  ru: { title: "…", excerpt: "…" }
  en: { title: "…", excerpt: "…" }
  he: { title: "…", excerpt: "…" }
---
```

אחר כך בא הטקסט: שלושה חלקים, וכל אחד מתחיל בהערת סימון עם קוד השפה.

כתובת ותבנית אין בקובץ. הקוד גוזר אותן מ-`view` ומ-`slug`, ולכן פוסט הנדסי לא יכול להגיע בטעות לכתובת של מדור מנהל התמיכה.

## מה נבדק

לפני בניית העמודים סקריפט קורא את כל הקבצים ועוצר אם:

- חסרה אחת השפות;
- יש במטא-דאטה שגיאת הקלדה כמו `tag` במקום `tags`;
- התגית לא נמצאת במילון;
- התיאור קצר מ-40 תווים או ארוך מ-200;
- `slug` לא תואם את שם הקובץ.

הכיתובים של הממשק נמצאים בנפרד, בשלושה קובצי JSON עם אותם מפתחות. גם מפתח שנוסף רק לרוסית עוצר את הבנייה.

## עברית

כיוון הכתיבה מוגדר במילון השפה, והתבנית שמה אותו ב-`<html dir="rtl">`. בסגנונות יש מאפיינים לוגיים במקום `left` ו-`right`: `margin-inline-start`, `padding-inline-end`. הדפדפן מחליף צד לבד.

כלל נפרד נדרש בעיקר לפאנל הנשלף: `transform` מזיז אותו, ול-`transform` אין כיוון לוגי.

קל לשכוח גם את הכיתובים לקוראי מסך. בעמוד לא רואים אותם, אבל אם הם נשארו ברוסית, אדם ישמע רוסית באמצע העברית.

## מה לא נוח

אי אפשר להוציא פוסט בשפה אחת: בלי החלק בעברית גם הרוסי לא ייצא. אין עורך עם טופס, וצריך לזכור את השדות. והבדיקה רואה שיש תרגום, אבל לא אם הוא טוב.

לא לקחתי CMS כי רציתי לשנות את העיצוב ואת המבנה ישר במאגר. אם מישהו מלבדי היה כותב את הפוסטים, הייתי חושב שוב.
