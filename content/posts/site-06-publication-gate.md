---
slug: site-06-publication-gate
view: dev
date: 2027-02-02
tags: ["automation", "ci-cd"]
series: site-build
part: 3
translations:
  ru:
    title: "Отложенная статья и ссылки на неё"
    excerpt: "Как публиковать статьи по дате на статическом сайте: одно правило при чтении файла, ежедневная сборка и ссылки, которые включаются в день выхода."
  en:
    title: "A scheduled post and links to it"
    excerpt: "How to publish posts by date on a static site: one rule when the file is read, a daily build, and links that turn on the day a post comes out."
  he:
    title: "פוסט מתוזמן וקישורים אליו"
    excerpt: "איך לפרסם פוסטים לפי תאריך באתר סטטי: כלל אחד בקריאת הקובץ, בנייה יומית וקישורים שנדלקים ביום הפרסום."
---

<!-- lang:ru -->

На статическом сайте нет кнопки «опубликовать в четверг». Статья или есть в сборке, или её нет. Мне хотелось положить готовую статью в репозиторий с будущей датой и забыть о ней.

## Одно правило

Если просто не показывать страницу, она останется в списке блога, на страницах меток, в лентах и в карте сайта. Поэтому правило применяется раньше всех шаблонов, когда читается файл статьи:

```js
const isPublished = ({ date, draft }) => {
  if (previewing()) return true;
  if (draft === true) return false;
  return new Date(date).getTime() <= Date.now();
};
```

Непрошедшая статья не попадает ни в один список, и шаблоны о ней не знают. В предпросмотре, `npm run dev`, видно всё.

`draft: true` означает, что текст не готов, и прячет его при любой дате.

## Кто запустит сборку

GitHub Pages обновляется, когда в репозиторий что-то отправили. Без этого статья с датой «четверг» ждала бы следующего коммита. Поэтому сборка запускается ещё и раз в день:

```yaml
on:
  schedule:
    - cron: "0 3 * * *"
  workflow_dispatch:
```

GitHub не обещает точное время, у меня такие запуски опаздывали на несколько часов. А если в публичном репозитории 60 дней ничего не происходит, он отключает расписание.

## Ловушка предпросмотра

Предпросмотр пишет страницы в ту же папку, что и сборка, а Eleventy не удаляет лишнее. После `npm run dev` там оставались будущие статьи, и следующая сборка упала с 66 ошибками. Теперь она начинается с очистки папки.

## Ссылки в будущее

Статьи серии ссылаются друг на друга, а выходят по очереди. Ссылка на статью, которой ещё нет, роняла сборку, и правильно: читатель попал бы на 404.

Ослабить проверку было бы легко, но тогда проскочили бы и опечатки. Вместо этого сборка сначала читает все файлы и составляет два списка адресов: известные и опубликованные.

| Куда ведёт ссылка | Что видит читатель |
| --- | --- |
| На опубликованную статью | Ссылку |
| На будущую статью или черновик | Обычный текст |
| На адрес, которого нет вообще | Сборка падает |

В тексте я пишу обычную ссылку. В день выхода статьи она заработает сама.

<!-- lang:en -->

A static site has no "publish on Thursday" button. A post is either in the build or it isn't. I wanted to put a finished post in the repository with a future date and forget about it.

## One rule

If you just don't show the page, it stays in the blog list, on tag pages, in feeds, and in the sitemap. So the rule is applied before any template, when the post's file is read:

```js
const isPublished = ({ date, draft }) => {
  if (previewing()) return true;
  if (draft === true) return false;
  return new Date(date).getTime() <= Date.now();
};
```

A post that doesn't pass isn't in any list, and templates don't know about it. In the preview, `npm run dev`, everything is visible.

`draft: true` means the text isn't ready and hides it whatever the date.

## Who starts the build

GitHub Pages updates when something is pushed to the repository. Without a push, a post dated "Thursday" would wait for the next commit. So the build also runs once a day:

```yaml
on:
  schedule:
    - cron: "0 3 * * *"
  workflow_dispatch:
```

GitHub doesn't promise an exact time; my runs have been several hours late. And if nothing happens in a public repository for 60 days, it turns the schedule off.

## The preview trap

The preview writes pages to the same folder as the build, and Eleventy doesn't delete what is no longer needed. After `npm run dev`, future posts stayed there, and the next build failed with 66 errors. Now it starts by clearing the folder.

## Links to the future

Posts in a series link to each other but come out one by one. A link to a post that didn't exist yet broke the build, and rightly so: a reader would have got a 404.

It would have been easy to loosen the check, but then typos would have slipped through too. Instead, the build first reads all the files and makes two lists of addresses: known and published.

| Where the link leads | What the reader sees |
| --- | --- |
| To a published post | A link |
| To a future post or a draft | Plain text |
| To an address that doesn't exist at all | The build fails |

In the text I write an ordinary link. On the day the post comes out, it starts working by itself.

<!-- lang:he -->

באתר סטטי אין כפתור «לפרסם ביום חמישי». פוסט או נמצא בבנייה או לא. רציתי לשים במאגר פוסט מוכן עם תאריך עתידי ולשכוח ממנו.

## כלל אחד

אם פשוט לא מציגים את העמוד, הוא נשאר ברשימת הבלוג, בעמודי התגיות, בפידים ובמפת האתר. לכן הכלל מופעל לפני כל התבניות, כשקוראים את קובץ הפוסט:

```js
const isPublished = ({ date, draft }) => {
  if (previewing()) return true;
  if (draft === true) return false;
  return new Date(date).getTime() <= Date.now();
};
```

פוסט שלא עבר לא נמצא באף רשימה, והתבניות לא יודעות עליו. בתצוגה המקדימה, `npm run dev`, רואים הכול.

`draft: true` אומר שהטקסט לא מוכן, ומסתיר אותו בכל תאריך.

## מי מפעיל את הבנייה

GitHub Pages מתעדכן כשדוחפים משהו למאגר. בלי זה פוסט עם התאריך «יום חמישי» היה מחכה לקומיט הבא. לכן הבנייה רצה גם פעם ביום:

```yaml
on:
  schedule:
    - cron: "0 3 * * *"
  workflow_dispatch:
```

GitHub לא מבטיח שעה מדויקת, ואצלי הרצות כאלה איחרו בכמה שעות. ואם 60 יום לא קורה כלום במאגר ציבורי, הוא מכבה את התזמון.

## המלכודת של התצוגה המקדימה

התצוגה המקדימה כותבת עמודים לאותה תיקייה כמו הבנייה, ו-Eleventy לא מוחק מיותרים. אחרי `npm run dev` נשארו שם פוסטים עתידיים, והבנייה הבאה נפלה עם 66 שגיאות. עכשיו היא מתחילה בניקוי התיקייה.

## קישורים לעתיד

פוסטים בסדרה מקשרים זה לזה אבל יוצאים אחד אחד. קישור לפוסט שעוד לא קיים הפיל את הבנייה, ובצדק: הקורא היה מגיע ל-404.

היה קל לרכך את הבדיקה, אבל אז גם שגיאות הקלדה היו עוברות. במקום זה הבנייה קוראת קודם את כל הקבצים ומכינה שתי רשימות של כתובות: ידועות ומפורסמות.

| לאן הקישור מוביל | מה הקורא רואה |
| --- | --- |
| לפוסט שפורסם | קישור |
| לפוסט עתידי או לטיוטה | טקסט רגיל |
| לכתובת שלא קיימת בכלל | הבנייה נופלת |

בטקסט אני כותב קישור רגיל. ביום שהפוסט יוצא הוא מתחיל לעבוד לבד.
