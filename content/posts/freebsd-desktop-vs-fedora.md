---
slug: freebsd-desktop-vs-fedora
view: dev
date: 2025-09-08
tags: ["linux", "desktop"]
series: linux-desktop
part: 1
translations:
  ru:
    title: "FreeBSD как десктопная ОС: может ли она заменить Fedora KDE?"
    excerpt: "Реальное сравнение FreeBSD и Fedora для повседневной разработки."
  en:
    title: "FreeBSD as a Desktop OS: Can It Replace Fedora KDE?"
    excerpt: "Real-world comparison of FreeBSD vs Fedora for daily development work."
  he:
    title: "FreeBSD כמערכת הפעלה שולחנית: האם היא יכולה להחליף את Fedora KDE?"
    excerpt: "השוואה מעשית בין FreeBSD ל-Fedora לעבודת פיתוח יומיומית."
---

<!-- lang:ru -->

<h2>Введение</h2>
<p>FreeBSD привлекает своей стабильностью, чистой архитектурой и ZFS из коробки. Но может ли она заменить Fedora KDE для повседневной разработки? Я провёл эксперимент, установив FreeBSD 14 на HP EliteBook 830 G7 и проработав на ней две недели.</p>

<h2>Установка на HP EliteBook 830 G7</h2>
<p>Установка прошла гладко через bsdinstall. ZFS на корневом разделе — приятный бонус, отсутствующий в большинстве Linux-дистрибутивов из коробки. Первая проблема — WiFi. Чип Intel AX201 поддерживается через iwlwifi, но требуется загрузка firmware вручную.</p>

<h2>Графический стек: drm-kmod для Intel UHD</h2>
<p>Для Intel UHD 620 необходим пакет drm-kmod. Установка через pkg install drm-kmod и добавление в /boot/loader.conf. После перезагрузки — X11 с аппаратным ускорением. Wayland пока экспериментален на FreeBSD.</p>

<pre><code><span class="cm"># Установка графических драйверов</span>
pkg install drm-kmod
sysrc kld_list+=<span class="str">"i915kms"</span>

<span class="cm"># Установка KDE Plasma 6</span>
pkg install kde6 sddm xorg
sysrc dbus_enable=<span class="str">"YES"</span>
sysrc sddm_enable=<span class="str">"YES"</span></code></pre>

<h2>KDE Plasma 6 через порты</h2>
<p>KDE Plasma 6 доступен в пакетах FreeBSD. Установка через pkg install kde6 занимает время, но результат работоспособен. Большинство KDE-приложений функционируют корректно. Однако Wayland-сессия нестабильна — рекомендуется X11.</p>

<h2>Сравнение производительности</h2>
<p>Загрузка системы на FreeBSD ощутимо быстрее благодаря минималистичному init. ZFS с компрессией lz4 показывает лучшую производительность на SSD, чем ext4 на Linux. Потребление памяти KDE сопоставимо. Однако общая отзывчивость рабочего стола ниже из-за менее оптимизированного графического стека.</p>

<h2>Миграция данных через rsync</h2>
<p>Перенос домашней директории с Fedora на FreeBSD через rsync -av --progress прошёл без проблем. Конфигурации KDE переносятся из ~/.config/. Следует учитывать различия в путях — /usr/local/ вместо /usr/ для установленных пакетов.</p>

<h2>IDE и средства разработки</h2>
<p>PyCharm доступен через Linux-эмуляцию (Linuxulator), но производительность ниже нативной. VS Code работает через electron, также под Linuxulator. Нативные альтернативы — Kate (из KDE) и Vim/Neovim. Для Python-разработки FreeBSD предоставляет все необходимые пакеты.</p>

<h2>Проблемы с WiFi</h2>
<p>Главный болевой пункт — WiFi. iwlwifi на FreeBSD не поддерживает все режимы работы, возможны отключения. Для стабильной работы рекомендуется USB WiFi-адаптер с чипом Ralink или Atheros, или проводное подключение.</p>

<h2>Итоговое сравнение</h2>
<p>FreeBSD — отличная серверная ОС и интересный десктоп для энтузиастов. Но для повседневной DevOps-разработки Fedora KDE остаётся более практичным выбором: лучшая поддержка оборудования, стабильный Wayland, нативные IDE и Podman из коробки.</p>

<!-- lang:en -->

<h2>Introduction</h2>
<p>FreeBSD is attractive for its stability, clean architecture, and built-in ZFS. But can it replace Fedora KDE for daily development work? To find out, I installed FreeBSD 14 on an HP EliteBook 830 G7 and worked on it for two weeks.</p>

<h2>Installation on HP EliteBook 830 G7</h2>
<p>Installation with bsdinstall went smoothly. ZFS on the root partition is a nice bonus that most Linux distros don't offer out of the box. The first problem was WiFi. The Intel AX201 chip is supported via iwlwifi, but the firmware has to be loaded manually.</p>

<h2>Graphics Stack: drm-kmod for Intel UHD</h2>
<p>Intel UHD 620 needs the drm-kmod package. Install it with pkg install drm-kmod and add it to /boot/loader.conf. After a reboot you get X11 with hardware acceleration. Wayland is still experimental on FreeBSD.</p>

<pre><code><span class="cm"># Install graphics drivers</span>
pkg install drm-kmod
sysrc kld_list+=<span class="str">"i915kms"</span>

<span class="cm"># Install KDE Plasma 6</span>
pkg install kde6 sddm xorg
sysrc dbus_enable=<span class="str">"YES"</span>
sysrc sddm_enable=<span class="str">"YES"</span></code></pre>

<h2>KDE Plasma 6 via Ports</h2>
<p>KDE Plasma 6 is available in FreeBSD packages. Installation via pkg install kde6 takes time but produces a working result. Most KDE applications function correctly. However, the Wayland session is unstable — X11 is recommended.</p>

<h2>Performance Comparison</h2>
<p>System boot on FreeBSD is noticeably faster thanks to the minimalist init. ZFS with lz4 compression shows better SSD performance than ext4 on Linux. KDE memory consumption is comparable. However, overall desktop responsiveness is lower due to a less optimized graphics stack.</p>

<h2>Data Migration via rsync</h2>
<p>Transferring the home directory from Fedora to FreeBSD via rsync went without issues. KDE configurations migrate from ~/.config/. Note the path differences — /usr/local/ instead of /usr/ for installed packages.</p>

<h2>IDEs and Development Tools</h2>
<p>PyCharm is available through Linux emulation (Linuxulator), but performance is below native. VS Code runs through Electron, also under Linuxulator. Native alternatives include Kate (from KDE) and Vim/Neovim. For Python development, FreeBSD provides all necessary packages.</p>

<h2>WiFi Challenges</h2>
<p>The main pain point is WiFi. iwlwifi on FreeBSD doesn't support all operating modes, and the connection may drop. For stable connectivity, use a USB WiFi adapter with a Ralink or Atheros chipset, or a wired connection.</p>

<h2>Final Comparison</h2>
<p>FreeBSD is an excellent server OS and an interesting desktop for enthusiasts. But for daily DevOps development, Fedora KDE remains the more practical choice: better hardware support, stable Wayland, native IDEs, and Podman out of the box.</p>

<!-- lang:he -->

<h2>מבוא</h2>
<p>FreeBSD מושכת ביציבות שלה, בארכיטקטורה הנקייה וב-ZFS המובנה. אבל האם היא יכולה להחליף את Fedora KDE בעבודת הפיתוח היומיומית? ערכתי ניסוי: התקנתי FreeBSD 14 על HP EliteBook 830 G7 ועבדתי איתה שבועיים.</p>

<h2>התקנה על HP EliteBook 830 G7</h2>
<p>ההתקנה דרך bsdinstall עברה חלק. ZFS על מחיצת השורש הוא בונוס נחמד, שברוב הפצות Linux לא מקבלים כברירת מחדל. הבעיה הראשונה הייתה ה-WiFi. השבב Intel AX201 נתמך דרך iwlwifi, אבל את הקושחה צריך לטעון ידנית.</p>

<h2>המערך הגרפי: drm-kmod ל-Intel UHD</h2>
<p>ל-Intel UHD 620 צריך את החבילה drm-kmod. מתקינים אותה עם pkg install drm-kmod ומוסיפים ל-/boot/loader.conf. אחרי הפעלה מחדש מקבלים X11 עם האצת חומרה. התמיכה ב-Wayland ב-FreeBSD עדיין ניסיונית.</p>

<pre><code><span class="cm"># התקנת דרייברים גרפיים</span>
pkg install drm-kmod
sysrc kld_list+=<span class="str">"i915kms"</span>

<span class="cm"># התקנת KDE Plasma 6</span>
pkg install kde6 sddm xorg
sysrc dbus_enable=<span class="str">"YES"</span>
sysrc sddm_enable=<span class="str">"YES"</span></code></pre>

<h2>KDE Plasma 6 דרך ה-ports</h2>
<p>KDE Plasma 6 זמינה בחבילות של FreeBSD. ההתקנה עם pkg install kde6 לוקחת זמן, אבל התוצאה עובדת. רוב יישומי KDE פועלים כראוי. עם זאת, סשן ה-Wayland לא יציב, ולכן מומלץ להשתמש ב-X11.</p>

<h2>השוואת ביצועים</h2>
<p>ב-FreeBSD המערכת עולה מהר יותר באופן מורגש בזכות init מינימליסטי. ZFS עם דחיסת lz4 מציגה ביצועים טובים יותר על SSD מאשר ext4 ב-Linux. צריכת הזיכרון של KDE דומה. עם זאת, שולחן העבודה מגיב לאט יותר, כי המערך הגרפי פחות ממוטב.</p>

<h2>העברת נתונים עם rsync</h2>
<p>העברת תיקיית הבית מ-Fedora ל-FreeBSD עם rsync -av --progress עברה בלי בעיות. את הגדרות KDE מעבירים מ-~/.config/. שימו לב להבדלים בנתיבים: חבילות מותקנות נמצאות תחת /usr/local/ ולא תחת /usr/.</p>

<h2>סביבות פיתוח וכלים</h2>
<p>PyCharm זמין דרך אמולציה של Linux (Linuxulator), אבל הביצועים נמוכים מאלה של הרצה נייטיב. VS Code מבוסס על Electron, וגם הוא רץ תחת Linuxulator. החלופות הנייטיב הן Kate (מ-KDE) ו-Vim/Neovim. לפיתוח ב-Python יש ב-FreeBSD את כל החבילות הדרושות.</p>

<h2>בעיות WiFi</h2>
<p>נקודת הכאב העיקרית היא WiFi. הדרייבר iwlwifi ב-FreeBSD לא תומך בכל מצבי העבודה, וייתכנו ניתוקים. לחיבור יציב מומלץ להשתמש במתאם WiFi בחיבור USB עם שבב Ralink או Atheros, או בחיבור קווי.</p>

<h2>השוואה מסכמת</h2>
<p>FreeBSD היא מערכת הפעלה מצוינת לשרתים ושולחן עבודה מעניין לחובבים. אבל לעבודת DevOps יומיומית Fedora KDE נשארת הבחירה המעשית יותר: תמיכה טובה יותר בחומרה, Wayland יציב, סביבות פיתוח נייטיב ו-Podman כחלק מהמערכת.</p>
