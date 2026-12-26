---
slug: site-11-agent-in-editorial-flow
view: dev
date: 2027-02-16
tags: ["automation", "ci-cd", "process"]
series: site-build
part: 5
translations:
  ru:
    title: "Агент в редакции: что ему отдать, а что нет"
    excerpt: "Агент пишет черновики и переводы для этого блога, собирает и проверяет сайт. Как устроены его правила и почему после них блог пришлось сократить с 71 поста до 31."
  en:
    title: "An agent on the editorial team: what to hand over and what not to"
    excerpt: "An agent writes drafts and translations for this blog, builds the site, and checks it. How its rules work, and why the blog still had to be cut from 71 posts to 31."
  he:
    title: "סוכן במערכת: מה להעביר לו ומה לא"
    excerpt: "סוכן כותב לבלוג הזה טיוטות ותרגומים, בונה את האתר ובודק אותו. איך בנויים הכללים שלו ולמה בכל זאת היה צריך לצמצם את הבלוג מ-71 פוסטים ל-31."
---

<!-- lang:ru -->

Черновики, переводы и обложки для этого блога делает агент. Он же собирает сайт и проверяет, что новая версия выложена. Порядок работы записан в репозитории, поэтому объяснять его каждый раз не нужно.

## Где лежат правила

| Где | Что там |
| --- | --- |
| Файлы навыков в `.agents/skills/` | Порядок работы и условия, при которых надо остановиться |
| Спецификация | Как должен вести себя сайт |
| Скрипты сборки | Проверки, которые нельзя обойти |

Лучше всего работают правила, которые можно выполнить буквально. «Пиши хорошо» агенту не помогает. «Если сборка упала, коммита не делай» помогает.

## Кто что делает

| Работа | Кто | Как проверяется |
| --- | --- | --- |
| О чём писать и что утверждать | Я | Читаю черновик |
| Структура файла, метки, ссылки | Агент | Сборка |
| Переводы | Агент | Сборка видит, что они есть, но не видит, верны ли |
| Публикация | Решаю я, делает агент | Запуск сборки по этому коммиту |

Ошибается агент однообразно: прочитал старую версию файла, пересказал требование с лишней цифрой. Поэтому номера, имена и количества он сверяет с репозиторием, а если факта нигде нет, спрашивает.

## Что пошло не так

Все эти проверки были зелёными, когда я заметил, что оба раздела стали похожи на нейрослоп. Вместе с запланированными набрался 71 пост. Три подряд объясняли, как измерить исходное состояние сервиса. Большинство статей о работе лида начиналось с истории об ошибке, а «не это, а то» встречалось через абзац. В исходном коде страниц остались заметки агента, где он просил мои данные.

Сборка такого не видит: у каждой статьи были три языка, метки и описание нужной длины.

Я сократил план до 31 поста. Похожие объединил, старые адреса ведут на новые статьи. К правилам добавилось несколько запретов:

- не придумывать историй и цифр от моего имени;
- не писать отдельную статью, если тема помещается в существующую;
- не оставлять заметок в комментариях HTML;
- заканчивать текст, когда мысль закончилась, без пересказа.

## Что я бы отдал агенту

Всё, что проверяет машина: формат, ссылки, обложки, выкладку. Тему, факты и решение, нужна ли статья вообще, я оставил себе. Последнее оказалось важнее, чем я думал.

<!-- lang:en -->

An agent makes the drafts, translations, and covers for this blog. It also builds the site and checks that the new version is live. The workflow is written down in the repository, so I don't have to explain it every time.

## Where the rules live

| Where | What is there |
| --- | --- |
| Skill files in `.agents/skills/` | The order of work and the conditions for stopping |
| The specification | How the site should behave |
| Build scripts | Checks that can't be bypassed |

Rules that can be followed literally work best. "Write well" doesn't help the agent. "If the build fails, don't commit" does.

## Who does what

| Work | Who | How it's checked |
| --- | --- | --- |
| What to write about and what to claim | Me | I read the draft |
| File structure, tags, links | The agent | The build |
| Translations | The agent | The build sees that they exist but not whether they are right |
| Publishing | I decide, the agent does it | The build run for that commit |

The agent makes the same kinds of mistakes: it read an old version of a file, or retold a requirement with an extra digit. So it checks numbers, names, and counts against the repository, and if a fact isn't anywhere, it asks.

## What went wrong

All these checks were green when I noticed that both sections had started to look like AI slop. Together with the scheduled ones, there were 71 posts. Three in a row explained how to measure a service's starting point. Most posts about a lead's work opened with a story about a mistake, and "not this but that" appeared every other paragraph. The page source still held the agent's notes asking for my data.

The build doesn't see this: every post had three languages, tags, and a description of the right length.

I cut the plan to 31 posts. Similar ones were merged, and old addresses lead to the new posts. The rules gained several bans:

- don't invent stories or numbers on my behalf;
- don't write a separate post if the topic fits into an existing one;
- don't leave notes in HTML comments;
- end the text when the thought ends, without a recap.

## What I would hand to an agent

Everything a machine can check: format, links, covers, deployment. I kept the topic, the facts, and the decision whether a post is needed at all. That last one turned out to matter more than I thought.

<!-- lang:he -->

את הטיוטות, התרגומים והעטיפות לבלוג הזה מכין סוכן. הוא גם בונה את האתר ובודק שהגרסה החדשה עלתה. סדר העבודה כתוב במאגר, ולכן לא צריך להסביר אותו כל פעם.

## איפה נמצאים הכללים

| איפה | מה יש שם |
| --- | --- |
| קובצי המיומנויות ב-`.agents/skills/` | סדר העבודה והתנאים שבהם עוצרים |
| המפרט | איך האתר צריך להתנהג |
| סקריפטי הבנייה | בדיקות שאי אפשר לעקוף |

הכי טוב עובדים כללים שאפשר לבצע מילולית. «תכתוב טוב» לא עוזר לסוכן. «אם הבנייה נפלה, אל תעשה קומיט» עוזר.

## מי עושה מה

| עבודה | מי | איך בודקים |
| --- | --- | --- |
| על מה לכתוב ומה לטעון | אני | קורא את הטיוטה |
| מבנה הקובץ, תגיות, קישורים | הסוכן | הבנייה |
| תרגומים | הסוכן | הבנייה רואה שהם קיימים, אבל לא אם הם נכונים |
| פרסום | אני מחליט, הסוכן מבצע | הרצת הבנייה של אותו קומיט |

הסוכן טועה באופן חוזר: קרא גרסה ישנה של קובץ, סיפר מחדש דרישה עם ספרה מיותרת. לכן הוא משווה מספרים, שמות וכמויות למאגר, ואם עובדה לא נמצאת בשום מקום, הוא שואל.

## מה השתבש

כל הבדיקות האלה היו ירוקות כששמתי לב ששני המדורים התחילו להיראות כמו זבל של AI. יחד עם המתוזמנים הצטברו 71 פוסטים. שלושה ברצף הסבירו איך למדוד את נקודת המוצא של שירות. רוב הפוסטים על עבודת מנהל התמיכה נפתחו בסיפור על טעות, ו«לא זה אלא זה» הופיע כל פסקה שנייה. בקוד המקור של העמודים נשארו הערות של הסוכן שבהן ביקש נתונים ממני.

הבנייה לא רואה את זה: לכל פוסט היו שלוש שפות, תגיות ותיאור באורך הנכון.

צמצמתי את התוכנית ל-31 פוסטים. דומים אוחדו, והכתובות הישנות מובילות לפוסטים החדשים. לכללים נוספו כמה איסורים:

- לא להמציא סיפורים ומספרים בשמי;
- לא לכתוב פוסט נפרד אם הנושא נכנס לפוסט קיים;
- לא להשאיר הערות בתוך הערות HTML;
- לסיים את הטקסט כשהמחשבה נגמרת, בלי סיכום חוזר.

## מה הייתי מעביר לסוכן

כל מה שמכונה בודקת: פורמט, קישורים, עטיפות, העלאה. את הנושא, את העובדות ואת ההחלטה אם בכלל צריך פוסט השארתי לעצמי. האחרונה התבררה כחשובה יותר ממה שחשבתי.
