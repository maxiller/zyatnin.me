---
slug: facts-before-fix
view: dev
date: 2026-12-14
updated: 2026-12-26
tags: [ci-cd, podman, networking]
translations:
  ru:
    title: "Сначала факт, потом правка: разбор упавшего пайплайна"
    excerpt: "Деплой падал на каждом пуше. Как я шёл от строки в логе к причине, почему перезапуск не помог бы и что подсказал соседний рабочий пайплайн."
  en:
    title: "The fact first, then the fix: a failed pipeline"
    excerpt: "The deployment failed on every push. How I went from a log line to the cause, why a restart wouldn't have helped, and what a neighboring working pipeline told me."
  he:
    title: "קודם עובדה, אחר כך תיקון: פייפליין שנפל"
    excerpt: "הפריסה נפלה בכל push. איך הלכתי משורה בלוג אל הסיבה, למה הפעלה מחדש לא הייתה עוזרת ומה לימד אותי פייפליין שכן שעובד."
---

<!-- lang:ru -->

Задача пришла одной строкой: «исправь падение пайплайна». Новый сервис, workflow `Deploy` красный три запуска подряд. Хотелось открыть последний коммит и поправить в нём что-нибудь подозрительное. Я решил ничего не менять, пока причину не подтвердит лог.

## Читать строку, а не дифф

`gh run view --log-failed` показал:

```text
line 5: podman: command not found
Process completed with exit code 127
```

Код 127 означает, что команда не найдена. То же самое было во всех трёх запусках, значит последний коммит ни при чём.

Я добавил шаг, который ставит `podman` сам. Он упал: `sudo: a password is required`. Раннер живёт в контейнере, и прав там нет. Зато один запуск закрыл эту идею.

## Connection refused и ключи

Сборку перенесли на хост деплоя, по SSH. Теперь падало подключение. Ключ добавили в `authorized_keys` и попросили перезапустить. Но в логе было `Connection refused`: сервер отказал до того, как дело дошло до ключа. Неверный ключ дал бы `Permission denied (publickey)`. Перезапуск всё-таки случился, ошибка осталась прежней.

| Строка в логе | Где искать |
| --- | --- |
| `command not found`, код 127 | Инструмент не установлен или его нет в `PATH` |
| `Could not resolve hostname` | Адрес или DNS |
| `Connection refused` | Порт никто не слушает, или адрес не тот |
| `timed out`, `No route to host` | Маршрут, файрвол |
| `Permission denied (publickey)` | Ключ |

Ещё была версия, что в секрете лишний символ. Проверил временным шагом, который печатал длину значений: GitHub прячет сами секреты, а длину видно. Длины совпали.

## Откуда смотреть

С хоста подключение проходило, из CI нет. Адрес один и тот же, но раннер сидит в контейнере, и сеть у него своя. Пока я сравнивал проверку с хоста и проверку из контейнера, версии только множились.

Рядом на том же раннере работал похожий пайплайн. В его комментариях было написано, что хост из контейнера доступен по имени `host.containers.internal`. Я поменял адрес в секрете, и подключение прошло.

## После переезда

Сборка теперь шла на хосте, и часть шагов потеряла смысл. `podman pull` падал с `denied`, потому что у токена не было прав на новый пакет. Права я чинить не стал: образ уже лежал на этом хосте. Шаг удалил.

Последним пайплайн споткнулся о файл с настройками, которого на хосте не было. В нём доступы к Jira и мессенджеру, создавать его должен человек. Здесь я остановился и сделал так, чтобы шаг печатал, какой файл создать и с какими правами.

Из всего этого я забрал две привычки: смотреть, где именно выполняется проверка, и искать рядом такую же систему, которая уже работает.

<!-- lang:en -->

The task came in one line: "fix the failing pipeline." A new service, and the `Deploy` workflow was red three runs in a row. I wanted to open the last commit and fix something suspicious in it. Instead, I decided to change nothing until the log confirmed the cause.

## Read the line, not the diff

`gh run view --log-failed` showed:

```text
line 5: podman: command not found
Process completed with exit code 127
```

Code 127 means the command wasn't found. All three runs had the same thing, so the last commit wasn't to blame.

I added a step that installs `podman` itself. It failed: `sudo: a password is required`. The runner lives in a container and has no rights there. But a single run ruled that idea out.

## Connection refused and keys

The build moved to the deployment host, over SSH. Now the connection failed. The key was added to `authorized_keys`, and I was asked to restart. But the log said `Connection refused`: the server had refused before it ever got to the key. A wrong key would have given `Permission denied (publickey)`. The restart happened anyway, and the error stayed the same.

| Line in the log | Where to look |
| --- | --- |
| `command not found`, code 127 | The tool isn't installed or isn't in `PATH` |
| `Could not resolve hostname` | The address or DNS |
| `Connection refused` | Nothing listens on the port, or the address is wrong |
| `timed out`, `No route to host` | Routing, firewall |
| `Permission denied (publickey)` | The key |

There was also a theory that the secret had an extra character. I checked with a temporary step that printed the length of the values: GitHub hides the secrets themselves, but the length is visible. The lengths matched.

## Where you look from

The connection worked from the host but not from CI. The address was the same, but the runner sits in a container with its own network. As long as I compared a check from the host with a check from the container, theories only multiplied.

A similar pipeline worked next to it on the same runner. Its comments said that from the container the host is reachable as `host.containers.internal`. I changed the address in the secret, and the connection went through.

## After the move

The build now ran on the host, and some steps no longer made sense. `podman pull` failed with `denied` because the token had no rights to the new package. I didn't fix the rights: the image was already on that host. I removed the step.

The last thing the pipeline tripped over was a settings file missing from the host. It holds access to Jira and the messenger, and a person has to create it. I stopped there and made the step print which file to create and with what permissions.

I took two habits from all this: check where exactly a test runs, and look nearby for a similar system that already works.

<!-- lang:he -->

המשימה הגיעה בשורה אחת: «תתקן את הנפילה של הפייפליין». שירות חדש, וה-workflow `Deploy` אדום שלוש הרצות ברצף. רציתי לפתוח את הקומיט האחרון ולתקן בו משהו חשוד. החלטתי לא לשנות דבר עד שהלוג יאשר את הסיבה.

## לקרוא את השורה, לא את ה-diff

`gh run view --log-failed` הראה:

```text
line 5: podman: command not found
Process completed with exit code 127
```

קוד 127 אומר שהפקודה לא נמצאה. אותו דבר היה בכל שלוש ההרצות, כלומר הקומיט האחרון לא קשור.

הוספתי שלב שמתקין `podman` בעצמו. הוא נפל: `sudo: a password is required`. ה-runner חי בקונטיינר ואין לו שם הרשאות. לפחות הרצה אחת סגרה את הרעיון הזה.

## Connection refused ומפתחות

הבנייה עברה למארח הפריסה, דרך SSH. עכשיו נפל החיבור. המפתח נוסף ל-`authorized_keys`, וביקשו ממני להפעיל מחדש. אבל בלוג היה כתוב `Connection refused`: השרת סירב עוד לפני שהגיע למפתח. מפתח שגוי היה נותן `Permission denied (publickey)`. ההפעלה מחדש קרתה בכל זאת, והשגיאה נשארה אותה שגיאה.

| שורה בלוג | איפה לחפש |
| --- | --- |
| `command not found`, קוד 127 | הכלי לא מותקן או לא נמצא ב-`PATH` |
| `Could not resolve hostname` | הכתובת או DNS |
| `Connection refused` | אף אחד לא מאזין לפורט, או שהכתובת שגויה |
| `timed out`, `No route to host` | ניתוב, חומת אש |
| `Permission denied (publickey)` | המפתח |

הייתה גם השערה שבסוד יש תו מיותר. בדקתי בשלב זמני שהדפיס את אורך הערכים: GitHub מסתיר את הסודות עצמם, אבל את האורך רואים. האורכים התאימו.

## מאיפה מסתכלים

מהמארח החיבור עבד, ומה-CI לא. הכתובת אותה כתובת, אבל ה-runner יושב בקונטיינר עם רשת משלו. כל עוד השוויתי בדיקה מהמארח לבדיקה מהקונטיינר, ההשערות רק התרבו.

לידו, על אותו runner, עבד פייפליין דומה. בהערות שלו היה כתוב שמתוך הקונטיינר המארח נגיש בשם `host.containers.internal`. החלפתי את הכתובת בסוד, והחיבור עבר.

## אחרי המעבר

הבנייה רצה עכשיו על המארח, וחלק מהשלבים איבדו טעם. `podman pull` נפל עם `denied`, כי לטוקן לא היו הרשאות לחבילה החדשה. לא תיקנתי את ההרשאות: האימג' כבר היה על אותו מארח. מחקתי את השלב.

הדבר האחרון שהפייפליין נתקל בו היה קובץ הגדרות שלא היה על המארח. יש בו גישה ל-Jira ולמסנג'ר, ואדם צריך ליצור אותו. כאן עצרתי, וגרמתי לשלב להדפיס איזה קובץ ליצור ועם אילו הרשאות.

מכל זה לקחתי שני הרגלים: לבדוק איפה בדיוק רצה הבדיקה, ולחפש בסביבה מערכת דומה שכבר עובדת.
