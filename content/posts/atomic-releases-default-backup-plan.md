---
slug: atomic-releases-default-backup-plan
view: dev
date: 2026-11-09
updated: 2026-12-26
tags: ["linux", "desktop"]
series: linux-desktop
part: 2
translations:
  ru:
    title: "Atomic-релиз: откат системы за одну перезагрузку"
    excerpt: "Почему я перевёл рабочий ноутбук на Fedora Kinoite: обновление приезжает целым образом, а прошлая версия остаётся в меню загрузчика. Команды, цена и границы."
  en:
    title: "Atomic releases: roll back the system in one reboot"
    excerpt: "Why I moved my work laptop to Fedora Kinoite: an update arrives as a whole image, and the previous version stays in the boot menu. Commands, cost, and limits."
  he:
    title: "מהדורת atomic: חזרה לגרסה קודמת באתחול אחד"
    excerpt: "למה העברתי את המחשב הנייד מהעבודה ל-Fedora Kinoite: עדכון מגיע כאימג' שלם, והגרסה הקודמת נשארת בתפריט האתחול. פקודות, מחיר ומגבלות."
---

<!-- lang:ru -->

Рабочий ноутбук я перевёл на Fedora Kinoite 45, это atomic-редакция Fedora с KDE Plasma. Главная причина в обновлениях: если новое не работает, я перезагружаюсь в прошлую версию.

## Как это устроено

Обычный дистрибутив обновляет пакеты по одному прямо на работающей системе. Atomic-система получает готовый образ и разворачивает его рядом с текущим. Каждая такая копия называется deployment, выбирает между ними загрузчик.

- `/usr` доступен только для чтения.
- `/var` вместе с домашними каталогами общий для всех версий.
- `/etc` у каждой версии свой: при обновлении ваши правки переносятся в новую. Если после обновления вы что-то поменяли в `/etc` и откатились, этих правок в старой версии не будет.

## Команды

```bash
rpm-ostree status          # что установлено и к чему можно вернуться
sudo rpm-ostree upgrade    # подготовить новую версию
sudo rpm-ostree rollback   # вернуться на прошлую
sudo ostree admin pin 0    # закрепить текущую, чтобы её не удалили
```

Обновления и откат вступают в силу после перезагрузки. Закреплять версию полезно перед рискованным экспериментом: обычно система хранит только две последние.

Эксперименты я держу в Toolbx или Distrobox, приложения во Flatpak. В саму систему добавляю пакеты, только если иначе нельзя.

С тех пор я перестал откладывать обновления.

## Чего это не спасает

Откат возвращает систему. Удалённый файл в `/home` он не вернёт, поэтому домашний каталог нужно копировать отдельно.

Есть и другая цена:

- каждый добавленный пакет заново накладывается при обновлении и иногда конфликтует;
- сторонние драйверы и модули ядра надо проверять на каждой версии;
- Flatpak обновляется отдельно.

## Если машин много

Первой линии поддержки такая система упрощает работу. Инструкцию «выберите прошлую запись в меню загрузки» пользователь выполнит сам, без root и удалённого доступа. Вывод `rpm-ostree status` можно приложить к заявке: в нём видны версия и всё, что добавили поверх.

Новую версию сначала ставьте на несколько пробных машин и раскатывайте на остальные, если за несколько дней ничего не сломалось.

<!-- lang:en -->

I moved my work laptop to Fedora Kinoite 45, the atomic edition of Fedora with KDE Plasma. The main reason is updates: if the new version doesn't work, I reboot into the previous one.

## How it works

A regular distribution updates packages one by one on a running system. An atomic system receives a ready image and deploys it next to the current one. Each such copy is called a deployment, and the boot loader chooses between them.

- `/usr` is read-only.
- `/var`, together with home directories, is shared by all versions.
- Each version has its own `/etc`: during an update, your changes are carried over to the new one. If you changed something in `/etc` after the update and then rolled back, those changes won't be in the old version.

## Commands

```bash
rpm-ostree status          # what is installed and what you can return to
sudo rpm-ostree upgrade    # prepare a new version
sudo rpm-ostree rollback   # return to the previous one
sudo ostree admin pin 0    # pin the current one so it isn't removed
```

Updates and rollbacks take effect after a reboot. Pinning a version is useful before a risky experiment: the system usually keeps only the last two.

I keep experiments in Toolbx or Distrobox and applications in Flatpak. I add packages to the system itself only when there is no other way.

Since then I have stopped postponing updates.

## What it doesn't save

A rollback returns the system. It won't return a deleted file in `/home`, so the home directory has to be backed up separately.

There are other costs too:

- every added package is layered again at each update and sometimes conflicts;
- third-party drivers and kernel modules have to be checked on every version;
- Flatpak is updated separately.

## If you have many machines

Such a system makes first-line support easier. Users can follow "choose the previous entry in the boot menu" themselves, without root or remote access. The output of `rpm-ostree status` can be attached to a ticket: it shows the version and everything added on top.

Install a new version on a few test machines first, and roll it out to the rest if nothing breaks in several days.

<!-- lang:he -->

את המחשב הנייד מהעבודה העברתי ל-Fedora Kinoite 45, מהדורת atomic של Fedora עם KDE Plasma. הסיבה העיקרית היא העדכונים: אם החדש לא עובד, אני מאתחל לגרסה הקודמת.

## איך זה בנוי

הפצה רגילה מעדכנת חבילות אחת אחת על מערכת רצה. מערכת atomic מקבלת אימג' מוכן ופורסת אותו ליד הנוכחי. כל עותק כזה נקרא deployment, ומנהל האתחול בוחר ביניהם.

- `/usr` לקריאה בלבד.
- `/var`, כולל תיקיות הבית, משותף לכל הגרסאות.
- לכל גרסה יש `/etc` משלה: בעדכון השינויים שלכם עוברים לחדשה. אם שיניתם משהו ב-`/etc` אחרי העדכון ואז חזרתם אחורה, השינויים האלה לא יהיו בגרסה הישנה.

## פקודות

```bash
rpm-ostree status          # מה מותקן ולאן אפשר לחזור
sudo rpm-ostree upgrade    # להכין גרסה חדשה
sudo rpm-ostree rollback   # לחזור לקודמת
sudo ostree admin pin 0    # לקבע את הנוכחית כדי שלא תימחק
```

עדכון וחזרה נכנסים לתוקף אחרי אתחול. כדאי לקבע גרסה לפני ניסוי מסוכן: בדרך כלל המערכת שומרת רק את שתי האחרונות.

ניסויים אני מחזיק ב-Toolbx או ב-Distrobox, ויישומים ב-Flatpak. למערכת עצמה אני מוסיף חבילות רק כשאין דרך אחרת.

מאז הפסקתי לדחות עדכונים.

## מה זה לא מציל

החזרה משחזרת את המערכת. קובץ שנמחק ב-`/home` היא לא תחזיר, ולכן את תיקיית הבית צריך לגבות בנפרד.

יש גם מחיר נוסף:

- כל חבילה שהוספתם מולבשת מחדש בכל עדכון ולפעמים מתנגשת;
- דרייברים ומודולי ליבה של צד שלישי צריך לבדוק בכל גרסה;
- Flatpak מתעדכן בנפרד.

## אם יש הרבה מחשבים

מערכת כזאת מקלה על הקו הראשון של התמיכה. את ההוראה «בחרו את הרשומה הקודמת בתפריט האתחול» המשתמש יבצע לבד, בלי root ובלי גישה מרחוק. את הפלט של `rpm-ostree status` אפשר לצרף לפנייה: רואים בו את הגרסה ואת כל מה שהוסיפו מעליה.

גרסה חדשה התקינו קודם על כמה מחשבי ניסיון, והפיצו לשאר אם כמה ימים שום דבר לא נשבר.
