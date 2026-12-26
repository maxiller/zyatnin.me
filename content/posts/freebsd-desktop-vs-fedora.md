---
slug: freebsd-desktop-vs-fedora
view: dev
date: 2025-09-08
updated: 2026-12-26
tags: ["linux", "desktop"]
series: linux-desktop
part: 1
translations:
  ru:
    title: "FreeBSD или Fedora KDE на EliteBook"
    excerpt: "Две недели с FreeBSD 14 на HP EliteBook 830 G7 вместо Fedora KDE. Что заработало, на чём я споткнулся и как настроена Fedora, к которой я вернулся."
  en:
    title: "FreeBSD or Fedora KDE on an EliteBook"
    excerpt: "Two weeks with FreeBSD 14 on an HP EliteBook 830 G7 instead of Fedora KDE. What worked, where I got stuck, and how I set up the Fedora I went back to."
  he:
    title: "FreeBSD או Fedora KDE על EliteBook"
    excerpt: "שבועיים עם FreeBSD 14 על HP EliteBook 830 G7 במקום Fedora KDE. מה עבד, איפה נתקעתי ואיך מוגדרת Fedora שאליה חזרתי."
---

<!-- lang:ru -->

Я поставил FreeBSD 14 на HP EliteBook 830 G7 и две недели работал на ней вместо Fedora KDE. Хотелось ZFS из коробки и системы без лишнего. В итоге я вернулся на Fedora, в основном из-за Wi-Fi и IDE.

## Что заработало

Установка через `bsdinstall` прошла без сюрпризов, ZFS на корне предлагает сам установщик. Графике Intel нужен пакет `drm-kmod`, дальше ставится Plasma 6:

```bash
pkg install drm-kmod kde sddm xorg
sysrc kld_list+="i915kms"
sysrc dbus_enable="YES"
sysrc sddm_enable="YES"
```

Имя пакета с Plasma менялось, перед установкой проверьте его через `pkg search`. Домашний каталог я перенёс через `rsync`, настройки KDE подхватились. Загружалась система заметно быстрее.

## Где споткнулся

- **Wi-Fi.** Intel AX201 работал через `iwlwifi`, но соединение обрывалось. Помогает кабель или USB-адаптер.
- **Wayland.** Сессия Plasma была нестабильной, пришлось работать в X11.
- **IDE.** PyCharm и VS Code запускались через слой совместимости с Linux, PyCharm заметно медленнее.
- **Контейнеры.** Podman, на котором держится моя работа, в Fedora просто есть.

| | FreeBSD 14 | Fedora KDE |
| --- | --- | --- |
| ZFS на корне | Из коробки | Btrfs по умолчанию |
| Wi-Fi на этом ноутбуке | С обрывами | Работает |
| Plasma на Wayland | Нестабильно | Работает |
| PyCharm, VS Code | Через слой Linux | Нативно |

Это опыт одной модели и одной версии. Драйверы Wi-Fi во FreeBSD развиваются, так что сейчас картина может быть лучше.

## Как настроена Fedora

На EliteBook 830 G7 и Dell 5400 графика Intel и Wi-Fi работают сразу. Донастроить стоит немногое:

- **Питание.** Хватает переключателя профилей в виджете батареи. TLP ставьте вместо него, вместе они мешают друг другу.
- **Akonadi.** Если почта и календарь KDE не нужны, отключите его автозапуск: он занимает память.
- **Правила окон KWin.** Я закрепил места для IDE и терминала, а чаты сразу открываются на втором рабочем столе.
- **Корпоративный Wi-Fi и VPN.** Настраиваются в NetworkManager, сертификаты приготовьте заранее.

Я смотрел ещё на openSUSE Tumbleweed, но там обновления иногда что-то ломали, и на NixOS, где долго разбираться. FreeBSD я бы поставил на сервер. Как я потом сделал обновления Fedora обратимыми, описано в [статье об atomic-релизах](/ru/blog/dev/atomic-releases-default-backup-plan/).

<!-- lang:en -->

I installed FreeBSD 14 on an HP EliteBook 830 G7 and worked on it for two weeks instead of Fedora KDE. I wanted ZFS out of the box and a system with nothing extra. In the end I went back to Fedora, mostly because of Wi-Fi and IDEs.

## What worked

Installation with `bsdinstall` went without surprises, and the installer itself offers ZFS on root. Intel graphics needs the `drm-kmod` package, then Plasma 6 is installed:

```bash
pkg install drm-kmod kde sddm xorg
sysrc kld_list+="i915kms"
sysrc dbus_enable="YES"
sysrc sddm_enable="YES"
```

The name of the Plasma package has changed over time, so check it with `pkg search` first. I moved my home directory with `rsync`, and the KDE settings were picked up. The system booted noticeably faster.

## Where I got stuck

- **Wi-Fi.** The Intel AX201 worked through `iwlwifi`, but the connection dropped. A cable or a USB adapter helps.
- **Wayland.** The Plasma session was unstable, so I had to work in X11.
- **IDEs.** PyCharm and VS Code ran through the Linux compatibility layer, PyCharm noticeably slower.
- **Containers.** Podman, which my work depends on, is simply there in Fedora.

| | FreeBSD 14 | Fedora KDE |
| --- | --- | --- |
| ZFS on root | Out of the box | Btrfs by default |
| Wi-Fi on this laptop | With drops | Works |
| Plasma on Wayland | Unstable | Works |
| PyCharm, VS Code | Through the Linux layer | Native |

This is experience with one model and one version. Wi-Fi drivers in FreeBSD keep developing, so things may be better now.

## How Fedora is set up

On the EliteBook 830 G7 and the Dell 5400, Intel graphics and Wi-Fi work right away. There is little left to adjust:

- **Power.** The profile switch in the battery widget is enough. Install TLP instead of it; together they interfere with each other.
- **Akonadi.** If you don't need KDE mail and calendar, turn off its autostart: it takes up memory.
- **KWin window rules.** I pinned places for the IDE and terminal, and chats open on the second desktop.
- **Corporate Wi-Fi and VPN.** These are set up in NetworkManager; have the certificates ready.

I also looked at openSUSE Tumbleweed, where updates sometimes broke something, and NixOS, which takes long to learn. I would install FreeBSD on a server. How I later made Fedora updates reversible is described in the [post on atomic releases](/en/blog/dev/atomic-releases-default-backup-plan/).

<!-- lang:he -->

התקנתי FreeBSD 14 על HP EliteBook 830 G7 ועבדתי עליה שבועיים במקום Fedora KDE. רציתי ZFS מהקופסה ומערכת בלי דברים מיותרים. בסוף חזרתי ל-Fedora, בעיקר בגלל ה-Wi-Fi וה-IDE.

## מה עבד

ההתקנה עם `bsdinstall` עברה בלי הפתעות, והמתקין עצמו מציע ZFS על השורש. לגרפיקה של Intel צריך את החבילה `drm-kmod`, ואחריה מתקינים Plasma 6:

```bash
pkg install drm-kmod kde sddm xorg
sysrc kld_list+="i915kms"
sysrc dbus_enable="YES"
sysrc sddm_enable="YES"
```

שם החבילה של Plasma השתנה עם הזמן, אז בדקו אותו קודם עם `pkg search`. את תיקיית הבית העברתי עם `rsync`, והגדרות KDE נקלטו. המערכת עלתה מהר יותר באופן מורגש.

## איפה נתקעתי

- **Wi-Fi.** ה-Intel AX201 עבד דרך `iwlwifi`, אבל החיבור התנתק. כבל או מתאם USB עוזרים.
- **Wayland.** הסשן של Plasma לא היה יציב, ונאלצתי לעבוד ב-X11.
- **IDE.** PyCharm ו-VS Code רצו דרך שכבת התאימות ל-Linux, ו-PyCharm היה איטי יותר באופן מורגש.
- **קונטיינרים.** Podman, שהעבודה שלי נשענת עליו, פשוט קיים ב-Fedora.

| | FreeBSD 14 | Fedora KDE |
| --- | --- | --- |
| ZFS על השורש | מהקופסה | Btrfs כברירת מחדל |
| Wi-Fi במחשב הזה | עם ניתוקים | עובד |
| Plasma על Wayland | לא יציב | עובד |
| PyCharm, VS Code | דרך שכבת Linux | באופן טבעי |

זה ניסיון עם דגם אחד וגרסה אחת. דרייברי ה-Wi-Fi ב-FreeBSD ממשיכים להתפתח, כך שהיום המצב אולי טוב יותר.

## איך מוגדרת Fedora

על EliteBook 830 G7 ועל Dell 5400 הגרפיקה של Intel וה-Wi-Fi עובדים מיד. נשאר מעט לכוון:

- **חשמל.** מספיק מתג הפרופילים בווידג'ט הסוללה. TLP התקינו במקומו, ביחד הם מפריעים זה לזה.
- **Akonadi.** אם לא צריך את המייל והיומן של KDE, בטלו את ההפעלה האוטומטית שלו: הוא תופס זיכרון.
- **כללי חלונות ב-KWin.** קיבעתי מקומות ל-IDE ולטרמינל, והצ'אטים נפתחים ישר בשולחן העבודה השני.
- **Wi-Fi ארגוני ו-VPN.** מוגדרים ב-NetworkManager, את האישורים הכינו מראש.

הסתכלתי גם על openSUSE Tumbleweed, שבה עדכונים לפעמים שברו משהו, ועל NixOS, שדורשת זמן לימוד ארוך. את FreeBSD הייתי מתקין על שרת. איך הפכתי אחר כך את העדכונים של Fedora להפיכים כתוב ב[פוסט על מהדורות atomic](/he/blog/dev/atomic-releases-default-backup-plan/).
