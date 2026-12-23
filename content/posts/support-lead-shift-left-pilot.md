---
slug: support-lead-shift-left-pilot
view: leader
date: 2026-12-05
tags: [process, knowledge, support-management]
series: support-strategy
part: 12
translations:
  ru:
    title: "Самообслуживание как Shift Left: пилот с честным измерением"
    excerpt: "Shift Left — перенос простых решений к клиенту: пилот на топ-3–5 сценариях, формат инструкции и честное измерение эффекта."
  en:
    title: "Self-service as shift left: a pilot with honest measurement"
    excerpt: "Shift left moves simple resolutions to the client: a pilot on the top three to five scenarios, an instruction format, and an honest measurement."
  he:
    title: "שירות עצמי כ-Shift Left: פיילוט עם מדידה ישרה"
    excerpt: "Shift Left מקרב את הפתרון הפשוט אל הלקוח: פיילוט על שלושה עד חמישה תרחישים, פורמט ההוראה ומדידה ישרה של ההשפעה."
---

<!-- lang:ru -->

## Введение

Однажды я собрал портал самообслуживания: аккуратные статьи, красивый поиск, ссылка в письмах. Через квартал обращений меньше не стало — порталом пользовались те же три инженера, которые и без него знали, что делать.

С тех пор я считаю, что самообслуживание не про портал. Оно про то, чтобы клиент закрыл свой вопрос без нас, а мы могли доказать это цифрами. В терминах ITIL 4 это {{Shift Left | перенос решения к пользователю через самообслуживание}}: сценарий, не требующий нашей экспертизы, уходит из очереди к клиенту. Пилот на трёх-пяти сценариях с честным измерением полезнее большого портала без метрик. В [дорожной карте года](/ru/blog/lead/support-lead-year-roadmap/) он стоит третьим кварталом — после базы знаний и до разговора с продуктом.

## Почему «просто напишите инструкции» не работает

Выложить клиентам статьи из базы знаний — первая идея, и обычно она ничего не даёт.

**Текст написан не для клиента.** Внутренняя статья отвечает инженеру: где смотреть, что проверить. Клиенту нужно другое — что нажать и как понять, что получилось.

**Нет точки входа.** Клиент ищет там, где ему больно: в почте, в чате, в поисковике. До инструкции на отдельном сайте за тремя ссылками дойдут единицы.

**Нет измерения и обслуживания.** Снижение потока объясняется чем угодно, а устаревшая инструкция один раз подведёт клиента — и он ей больше не поверит.

Инструкция для клиента — отдельный продукт, а не выгрузка внутренней базы.

## Выбор сценариев по данным потока

Первый шаг — не написать инструкции, а выбрать, для чего их писать. Хороший кандидат проходит все четыре фильтра:

| Критерий | Вопрос к данным | Почему важно |
| --- | --- | --- |
| Объём | Сколько обращений по теме за период | На большом потоке виден эффект |
| Простота | Решается ли без доступа к внутренним системам | Клиент не сможет сделать шаг за нас |
| Повторяемость | Один сценарий или множество вариантов | Инструкция должна покрывать большинство случаев |
| Риск ошибки | Что будет, если клиент сделает не так | Цена неверного шага должна быть нулевой |

Массовый сценарий, требующий административных прав или действий на нашей стороне, — не кандидат: его место в другом механизме.

<!-- вилка: ваши сценарии-кандидаты — какие темы попали в топ по объёму и почему выбрали именно их. -->

Обычно в топ попадают самые скучные вещи: восстановление доступа, статус заявки, забытые пароли. Самообслуживание начинается не с интересного, а с частого.

## Формат инструкции для клиента

- **Заголовок — словами клиента.** Не «Ошибка авторизации в ЛК», а «Не открывается личный кабинет после смены пароля».
- **Без диагноза, один шаг — одно действие.** Причина — наша забота; клиенту нужен нумерованный список, который можно пройти, не возвращаясь назад, и проверка, что получилось.
- **Что делать, если не помогло.** Прямой маршрут в поддержку и список того, что приложить. Инструкция, после которой человек остаётся один, хуже её отсутствия.

Ссылка на инструкцию ставится туда, где клиент уже находится: в письмо, форму заявки, чат. И инструкция должна говорить, для какой версии продукта она написана, — иначе первое же расхождение обнулит доверие.

## Сигналы полезности

Метрики определяются заранее: что считаем, за какое окно, с чем сравниваем. Я смотрю на обращения по теме до и после, на повторные обращения от тех, кто инструкцию уже прочитал, и на жалобы «я всё сломал по вашей инструкции». Повторное обращение после прочтения ценнее любого роста открытий страницы.

Снижение потока — признак, а не доказательство:

```mermaid
flowchart TD
    D["Обращений по теме стало меньше"]:::neutral --> A{"Что ещё менялось в этот период?"}:::neutral
    A -->|"только инструкция"| C["Эффект можно приписать пилоту"]:::good
    A -->|"сезонность, релиз, другой состав клиентов"| B["Причина не доказана"]:::bad
    B --> E["Расширять рано, наблюдать дальше"]:::neutral
```

<!-- вилка: измерение до и после — какая метрика, за какое окно, что ещё менялось в этот период. -->

Если эффект объясняется не инструкцией, это тоже результат: настоящая причина потока была в другом месте, и теперь её видно.

## Критерии продолжения пилота

Решение о расширении лучше сформулировать до того, как появятся цифры и захочется их защищать. Пилот расширяется, если:

- **эффект устойчив** — снижение держится хотя бы два сопоставимых периода, а жалоб «стало хуже» не прибавилось;
- **знание не разошлось** — статья в базе знаний обновлена и говорит то же, что инструкция;
- **поддержание посильно** — у кого-то есть часы на обновление инструкций при каждом изменении продукта.

Если условие не выполнено, пилот не закрывается, а доводится до ума на текущих сценариях. Расширять раньше, чем отлажен первый цикл обновления, — самый частый способ получить мёртвый портал.

<!-- вилка: критерии, по которым вы решали расширять или сворачивать пилот, и что в итоге сделали. -->

Shift Left не отменяет поддержку, а переносит её туда, где она нужна: клиент, который сам восстановил доступ, приходит к нам с вопросом, на который мы действительно ответим лучше него.

<!-- lang:en -->

## Introduction

At one point I built a self-service portal: tidy articles, a pretty search, a link in the emails. A quarter later there were no fewer requests — the portal was used by the same three engineers who knew what to do without it anyway.

Since then I believe self-service is not about a portal. It is about the client closing their question without us, and us being able to prove that with numbers. In ITIL 4 terms this is {{shift left | moving the resolution to the user through self-service}}: a scenario that does not need our expertise moves out of the queue to the client. A pilot on three to five scenarios with honest measurement is more useful than a large portal without metrics. In the [yearly roadmap](/en/blog/lead/support-lead-year-roadmap/) it sits in the third quarter — after the knowledge base and before the conversation with product.

## Why "just write instructions" does not work

Publishing knowledge base articles for clients is the first idea, and it usually yields nothing.

**The text is not written for the client.** An internal article answers the engineer: where to look, what to check. The client needs something else — what to click and how to tell that it worked.

**There is no entry point.** Clients search where it hurts: in email, in chat, in a search engine. Very few will reach an instruction on a separate site three links away.

**There is no measurement and no maintenance.** A drop in flow can be explained by anything, and a stale instruction fails a client once — after which they never trust it again.

An instruction for clients is a separate product, not an export of the internal base.

## Choosing scenarios from the flow data

The first step is not writing instructions but choosing what to write them for. A good candidate passes all four filters:

| Criterion | The question to the data | Why it matters |
| --- | --- | --- |
| Volume | How many requests on the topic in the period | The effect is visible on a large flow |
| Simplicity | Is it solvable without access to internal systems | The client cannot take a step for us |
| Repeatability | One scenario or a multitude of variants | The instruction must cover the majority of cases |
| Risk of error | What happens if the client does it wrong | The cost of a wrong step must be zero |

A massive scenario that needs admin rights or actions on our side is not a candidate: it belongs to a different mechanizm.

<!-- вилка: ваши сценарии-кандидаты — какие темы попали в топ по объёму и почему выбрали именно их. -->

Usually the top is occupied by the dullest things: restoring access, ticket status, forgotten passwords. Self-service starts with the frequent, not with the interesting.

## The instruction format for clients

- **The title in the client's words.** Not "Authorization error in the portal" but "The portal won't open after a password change".
- **No diagnosis; one step, one action.** The cause is our business; the client needs a numbered list they can follow without going back, and a way to check that it worked.
- **What to do if it did not help.** A direct route into support and a list of what to attach. An instruction that leaves a person alone is worse than none.

The link to the instruction goes where the client already is: the email, the request form, the chat. And the instruction has to say which product version it is for — otherwise the first discrepancy wipes out trust.

## Signals of usefulness

The metrics are defined in advance: what is counted, over which window, against what. I look at requests on the topic before and after, at repeat requests from people who already read the instruction, and at "I broke everything following your instruction" complaints. A repeat request after reading is worth more than any growth in page opens.

A drop in flow is a sign, not proof:

```mermaid
flowchart TD
    D["Fewer requests on the topic"]:::neutral --> A{"What else changed in this period?"}:::neutral
    A -->|"only the instruction"| C["The effect can be attributed to the pilot"]:::good
    A -->|"seasonality, a release, different clients"| B["The cause is not proven"]:::bad
    B --> E["Too early to expand, keep watching"]:::neutral
```

<!-- вилка: измерение до и после — какая метрика, за какое окно, что ещё менялось в этот период. -->

If the instruction does not explain the effect, that is a result too: the real cause of the flow was elsewhere, and now you can see it.

## Criteria for continuing the pilot

The expansion decision is better stated before the numbers appear and you want to defend them. The pilot expands if:

- **the effect is stable** — the drop holds for at least two comparable periods, and "it got worse" complaints did not grow;
- **knowledge has not diverged** — the knowledge base article is updated and says the same as the instruction;
- **maintenance is affordable** — somebody has hours to update instructions on every product change.

If a condition fails, the pilot does not close; it gets refined on the current scenarios. Expanding before the first update cycle is tuned is the most common way to end up with a dead portal.

<!-- вилка: критерии, по которым вы решали расширять или сворачивать пилот, и что в итоге сделали. -->

Shift left does not cancel support; it moves support to where it is needed. A client who restored access on their own comes to us with a question we genuinely can answer better than they can.

<!-- lang:he -->

## מבוא

בשלב מסוים בניתי פורטל שירות עצמי: מאמרים מסודרים, חיפוש נעים, קישור במכתבים. כעבור רבעון הפניות לא התמעטו — השתמשו בפורטל אותם שלושה מוקדנים שידעו מה לעשות גם בלעדיו.

מאז אני חושב ששירות עצמי הוא לא עניין של פורטל. הוא עניין של כך שהלקוח יסגור את השאלה שלו בלעדינו, ושנוכל להוכיח את זה במספרים. במונחי ITIL 4 זה {{Shift Left | קירוב הפתרון למשתמש דרך שירות עצמי}}: תרחיש שלא דורש את המומחיות שלנו יוצא מהתור אל הלקוח. פיילוט על שלושה עד חמישה תרחישים עם מדידה ישרה מועיל יותר מפורטל גדול בלי מדדים. ב[מפת הדרכים של השנה](/he/blog/lead/support-lead-year-roadmap/) הוא נמצא ברבעון השלישי — אחרי בסיס הידע ולפני השיחה עם המוצר.

## למה "פשוט לכתוב הוראות" לא עובד

לפרסם ללקוחות מאמרים מבסיס הידע — זה הרעיון הראשון, ובדרך כלל הוא לא נותן כלום.

**הטקסט לא נכתב בשביל הלקוח.** מאמר פנימי עונה למוקדן: איפה להסתכל, מה לבדוק. הלקוח צריך משהו אחר — על מה ללחוץ ואיך להבין שזה הצליח.

**אין נקודת כניסה.** הלקוח מחפש במקום שכואב לו: במייל, בצ'אט, במנוע חיפוש. להוראה באתר נפרד, במרחק שלושה קישורים, יגיעו מעטים.

**אין מדידה ואין תחזוקה.** ירידה בזרימה אפשר להסביר בכל דבר, והוראה שהתיישנה תכשיל את הלקוח פעם אחת — ואחר כך הוא לא יאמין בה שוב.

הוראה ללקוח היא מוצר נפרד, לא ייצוא של הבסיס הפנימי.

## בחירת תרחישים לפי נתוני הזרימה

הצעד הראשון הוא לא לכתוב הוראות אלא לבחור בשביל מה לכתוב אותן. מועמד טוב עובר את כל ארבעת המסננים:

| קריטריון | השאלה לנתונים | למה זה חשוב |
| --- | --- | --- |
| היקף | כמה פניות בנושא בתקופה | על זרימה גדולה רואים השפעה |
| פשטות | אפשר לפתור בלי גישה למערכות פנימיות | הלקוח לא יוכל לעשות צעד במקומנו |
| חזרתיות | תרחיש אחד או מגוון גרסאות | ההוראה חייבת לכסות את רוב המקרים |
| סיכון טעות | מה יקרה אם הלקוח יעשה לא נכון | מחיר צעד שגוי צריך להיות אפס |

תרחיש המוני שדורש הרשאות ניהול או פעולות בצד שלנו אינו מועמד: מקומו במנגנון אחר.

<!-- вилка: ваши сценарии-кандидаты — какие темы попали в топ по объёму и почему выбрали именно их. -->

בדרך כלל בראש הרשימה נמצאים הדברים המשעממים ביותר: שחזור גישה, סטטוס פנייה, סיסמאות שנשכחו. שירות עצמי מתחיל בתכוף ולא במעניין.

## פורמט ההוראה ללקוח

- **כותרת במילים של הלקוח.** לא "שגיאת הזדהות באזור האישי" אלא "האזור האישי לא נפתח אחרי החלפת סיסמה".
- **בלי אבחון, צעד אחד — פעולה אחת.** הסיבה היא העסק שלנו; הלקוח צריך רשימה ממוספרת שאפשר לעבור בלי לחזור אחורה, ודרך לוודא שזה הצליח.
- **מה לעשות אם לא עזר.** מסלול ישיר לתמיכה ורשימת מה לצרף. הוראה שאחריה האדם נשאר לבד גרועה מאין הוראה.

את הקישור להוראה שמים במקום שבו הלקוח כבר נמצא: במייל, בטופס הפנייה, בצ'אט. וההוראה חייבת לומר לאיזו גרסה של המוצר היא נכתבה — אחרת הפער הראשון ימחק את האמון.

## אותות של תועלת

המדדים נקבעים מראש: מה סופרים, על איזה חלון, לעומת מה. אני מסתכל על הפניות בנושא לפני ואחרי, על פניות חוזרות ממי שכבר קרא את ההוראה, ועל תלונות מסוג "שברתי הכל לפי ההוראה שלכם". פנייה חוזרת אחרי קריאה שווה יותר מכל גידול בפתיחות של העמוד.

ירידה בזרימה היא סימן ולא הוכחה:

```mermaid
flowchart TD
    D["פחות פניות בנושא"]:::neutral --> A{"מה עוד השתנה בתקופה?"}:::neutral
    A -->|"רק ההוראה"| C["אפשר לייחס את ההשפעה לפיילוט"]:::good
    A -->|"עונתיות, גרסה, הרכב לקוחות אחר"| B["הסיבה לא הוכחה"]:::bad
    B --> E["מוקדם להרחיב, ממשיכים להסתכל"]:::neutral
```

<!-- вилка: измерение до и после — какая метрика, за какое окно, что ещё менялось в этот период. -->

אם ההוראה לא מסבירה את ההשפעה, גם זו תוצאה: הסיבה האמיתית של הזרימה היתה במקום אחר, ועכשיו רואים אותה.

## קריטריונים להמשך הפיילוט

את ההחלטה על הרחבה עדיף לנסח לפני שמופיעים המספרים ומתחשק להגן עליהם. הפיילוט מתרחב אם:

- **ההשפעה יציבה** — הירידה מחזיקה לפחות שתי תקופות בנות השוואה, ותלונות "החמיר" לא התרבו;
- **הידע לא התפצל** — המאמר בבסיס הידע עודכן ואומר אותו דבר כמו ההוראה;
- **התחזוקה בהישג יד** — למישהו יש שעות לעדכן הוראות בכל שינוי במוצר.

אם תנאי לא מתקיים, הפיילוט לא נסגר אלא מלוטש על התרחישים הנוכחיים. להתרחב לפני שמחזור העדכון הראשון מכוון זו הדרך הנפוצה ביותר לקבל פורטל מת.

<!-- вилка: критерии, по которым вы решали расширять или сворачивать пилот, и что в итоге сделали. -->

Shift Left לא מבטל את התמיכה אלא מעביר אותה למקום שבו היא נדרשת: לקוח ששחזר גישה בעצמו מגיע אלינו עם שאלה שאנחנו באמת עונים עליה טוב יותר ממנו.
