---
slug: podman-vs-docker
view: dev
date: 2026-01-19
updated: 2026-12-26
tags: ["podman", "containers"]
series: podman-practice
part: 1
translations:
  ru:
    title: "Почему я предпочитаю Podman вместо Docker"
    excerpt: "Контейнеры без root-демона, поды с общей сетью и сервисы под systemd. Почему я выбираю Podman для новых задач и когда оставил бы Docker."
  en:
    title: "Why I prefer Podman over Docker"
    excerpt: "Containers without a root daemon, pods with a shared network, and services under systemd. Why I choose Podman for new work and when I would keep Docker."
  he:
    title: "למה אני מעדיף Podman על פני Docker"
    excerpt: "קונטיינרים בלי daemon של root, פודים עם רשת משותפת ושירותים תחת systemd. למה אני בוחר ב-Podman למשימות חדשות ומתי הייתי נשאר עם Docker."
---

<!-- lang:ru -->

Для инфраструктуры поддержки и автоматизации я по умолчанию беру Podman. Причины две: он работает без root и умеет поды.

## Без root

В обычной установке Docker демон работает от root, а клиент общается с ним через `docker.sock`. Кто получил доступ к сокету, фактически получил root на хосте. Rootless-режим у Docker есть, но его надо включать отдельно.

Podman запускает контейнеры от имени обычного пользователя, постоянного демона нет. Настроить придётся диапазоны subuid и subgid, а порты ниже 1024 по умолчанию недоступны.

## Поды

Под объединяет несколько контейнеров в одну сеть, и они видят друг друга через `localhost`. У меня в одном поде живут Valkey, воркер и временный SSH-туннель. Наружу открыты только нужные порты.

Как это устроено, я показал на [туннеле в поде](/ru/blog/dev/ssh-tunnels-containers/) и на [воркере с очередями](/ru/blog/dev/multi-queue-worker-rq-podman/).

## systemd

Контейнер или под описывается quadlet-файлом, и systemd управляет им как обычным сервисом: зависимости, перезапуск, журнал. Для сервисов пользователя хватает `systemctl --user`, а чтобы они жили после выхода из системы, нужен `loginctl enable-linger`.

## Переезд

Команды почти те же, часто хватает `alias docker=podman`. Образы общие. Compose-файлы запускаются через `podman compose`, но сети и права на тома проверьте отдельно. У меня переезд обычно сводился к правкам в CI.

## Когда оставить Docker

Если проект держится на Docker Swarm, на инструментах, которым нужен именно Docker, или так решила компания. Работающую систему я бы ради смены рантайма не трогал.

<!-- lang:en -->

For support infrastructure and automation, I use Podman by default. There are two reasons: it works without root, and it has pods.

## Without root

In a regular Docker installation, the daemon runs as root and the client talks to it through `docker.sock`. Whoever gets access to the socket effectively gets root on the host. Docker has a rootless mode, but you have to turn it on separately.

Podman runs containers as a regular user, with no permanent daemon. You will have to set up subuid and subgid ranges, and ports below 1024 are unavailable by default.

## Pods

A pod puts several containers in one network, where they see each other through `localhost`. In one of my pods live Valkey, a worker, and a temporary SSH tunnel. Only the ports that are needed are open to the outside.

I showed how this works with [a tunnel in a pod](/en/blog/dev/ssh-tunnels-containers/) and [a worker with queues](/en/blog/dev/multi-queue-worker-rq-podman/).

## systemd

A container or pod is described in a quadlet file, and systemd manages it like any other service: dependencies, restarts, the journal. `systemctl --user` is enough for user services; to keep them alive after logout, you need `loginctl enable-linger`.

## Moving over

The commands are almost the same, and `alias docker=podman` is often enough. Images are shared. Compose files run through `podman compose`, but check networks and volume permissions separately. For me, moving usually came down to edits in CI.

## When to keep Docker

If the project relies on Docker Swarm or on tools that need Docker specifically, or if the company has decided so. I wouldn't touch a working system just to change the runtime.

<!-- lang:he -->

לתשתיות תמיכה ולאוטומציה אני בוחר כברירת מחדל ב-Podman. יש שתי סיבות: הוא עובד בלי root ויש בו פודים.

## בלי root

בהתקנה רגילה של Docker ה-daemon רץ כ-root, והלקוח מדבר איתו דרך `docker.sock`. מי שקיבל גישה לסוקט קיבל למעשה root על המארח. ל-Docker יש מצב rootless, אבל צריך להפעיל אותו בנפרד.

Podman מריץ קונטיינרים בשם משתמש רגיל, בלי daemon קבוע. צריך להגדיר טווחי subuid ו-subgid, ופורטים מתחת ל-1024 לא זמינים כברירת מחדל.

## פודים

פוד מחבר כמה קונטיינרים לרשת אחת, והם רואים זה את זה דרך `localhost`. באחד הפודים שלי חיים Valkey, וורקר ומנהרת SSH זמנית. החוצה פתוחים רק הפורטים הנחוצים.

איך זה בנוי הראיתי עם [מנהרה בפוד](/he/blog/dev/ssh-tunnels-containers/) ועם [וורקר עם תורים](/he/blog/dev/multi-queue-worker-rq-podman/).

## systemd

קונטיינר או פוד מתוארים בקובץ quadlet, ו-systemd מנהל אותם כמו כל שירות: תלויות, הפעלה מחדש, יומן. לשירותי משתמש מספיק `systemctl --user`, וכדי שימשיכו לחיות אחרי יציאה מהמערכת צריך `loginctl enable-linger`.

## המעבר

הפקודות כמעט זהות, ולעתים קרובות מספיק `alias docker=podman`. האימג'ים משותפים. קובצי Compose רצים דרך `podman compose`, אבל את הרשתות ואת ההרשאות על ה-volumes בדקו בנפרד. אצלי המעבר הסתכם בדרך כלל בתיקונים ב-CI.

## מתי להישאר עם Docker

אם הפרויקט נשען על Docker Swarm או על כלים שצריכים דווקא Docker, או אם כך החליטה החברה. במערכת שעובדת לא הייתי נוגע רק כדי להחליף runtime.
