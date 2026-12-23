---
slug: kpi-system-technical-support
view: leader
date: 2025-08-04
tags: [kpi, support-management, process]
translations:
  ru:
    title: "Проектирование KPI-систем для команд технической поддержки"
    excerpt: "ITIL-подход к измерению эффективности L3-инженеров поддержки."
  en:
    title: "Designing KPI Systems for Technical Support Teams"
    excerpt: "ITIL-based approach to measuring L3 support engineer performance."
  he:
    title: "תכנון מערכות KPI לצוותי תמיכה טכנית"
    excerpt: "גישה מבוססת ITIL למדידת ביצועי מהנדסי תמיכה L3."
---

<!-- lang:ru -->

<h2>Введение</h2>
<p>Измерение эффективности команды {{L3 | третья линия поддержки}}-поддержки — нетривиальная задача. Стандартные метрики (количество закрытых задач, время ответа) не учитывают сложность инцидентов и качество решений. В этой статье я представляю комплексную KPI-систему на основе ITIL-методологии.</p>

<h2>Блок A (70%): Взвешенный SLA с коэффициентами сложности</h2>
<p>Основной блок оценки учитывает приоритет задачи и её сложность. Каждый приоритет имеет свой целевой {{SLA | Service Level Agreement — соглашение об уровне сервиса с клиентом}} и вес:</p>
<ul>
<li><strong>P1 (Критичный)</strong> — SLA 4 часа, вес 4.0. Полный сбой сервиса.</li>
<li><strong>P2 (Высокий)</strong> — SLA 8 часов, вес 2.5. Значительное снижение функциональности.</li>
<li><strong>P3 (Средний)</strong> — SLA 24 часа, вес 1.5. Частичная деградация.</li>
<li><strong>P4 (Низкий)</strong> — SLA 72 часа, вес 1.0. Косметические проблемы.</li>
</ul>

<h2>Модификаторы сложности</h2>
<p>Дополнительные коэффициенты учитывают специфику задач:</p>
<ul>
<li><strong>R&D-взаимодействие</strong> (×1.3) — задачи, требующие координации с командой разработки</li>
<li><strong>Astra Linux ЗПС/МКЦ</strong> (×1.5) — работа с сертифицированными системами безопасности</li>
<li><strong>Мультисервисный инцидент</strong> (×1.4) — затрагивает несколько компонентов TermiDesk</li>
<li><strong>Проактивное обнаружение</strong> (×1.2) — инженер обнаружил проблему до обращения клиента</li>
</ul>

<h2>Оценка проактивности</h2>
<p>Проактивность — отдельная метрика в блоке A. Оценивается по количеству инцидентов, предотвращённых или обнаруженных инженером самостоятельно: анализ логов, мониторинг метрик, автоматизированные проверки.</p>

<h2>Блок B (30%): Персональная, групповая и корпоративная ответственность</h2>
<p>Блок B разделён на три уровня:</p>
<ul>
<li><strong>Персональный (40%)</strong> — соблюдение рабочего графика, качество документирования, обучение</li>
<li><strong>Групповой (35%)</strong> — помощь коллегам, обмен знаниями, менторинг</li>
<li><strong>Корпоративный (25%)</strong> — участие в улучшении процессов, инициативы, обратная связь</li>
</ul>

<h2>Пилотный период</h2>
<p>Внедрение KPI-системы требует пилотного периода 2-3 месяца. В этот период метрики собираются, но не влияют на оценку. Цель — калибровка коэффициентов и пороговых значений на реальных данных команды.</p>

<h2>Методология сбора данных</h2>
<p>Данные блока A собираются автоматически через Jira API: время реакции, время решения, приоритет, категория. Данные блока B — через регулярные оценки руководителя и peer-review. Автоматизация сбора критична для объективности.</p>

<h2>Заключение</h2>
<p>Двухблочная KPI-система с взвешенным SLA и модификаторами сложности обеспечивает справедливую оценку, учитывающую реальную сложность работы L3-инженера. Пилотный период и итеративная калибровка гарантируют адекватность метрик.</p>

<!-- lang:en -->

<h2>Introduction</h2>
<p>Measuring the effectiveness of an {{L3 | third-line support}} support team is not trivial. Standard metrics (closed tickets, response time) ignore the complexity of incidents and the quality of solutions. In this article, I present a comprehensive KPI system based on ITIL methodology.</p>

<h2>Block A (70%): Weighted SLA with Complexity Coefficients</h2>
<p>The main evaluation block accounts for task priority and complexity. Each priority has its target {{SLA | Service Level Agreement — the service commitment made to a customer}} and weight:</p>
<ul>
<li><strong>P1 (Critical)</strong> — SLA 4 hours, weight 4.0. Complete service failure.</li>
<li><strong>P2 (High)</strong> — SLA 8 hours, weight 2.5. Significant functionality reduction.</li>
<li><strong>P3 (Medium)</strong> — SLA 24 hours, weight 1.5. Partial degradation.</li>
<li><strong>P4 (Low)</strong> — SLA 72 hours, weight 1.0. Cosmetic issues.</li>
</ul>

<h2>Complexity Modifiers</h2>
<p>Additional coefficients account for the specifics of each task:</p>
<ul>
<li><strong>R&D collaboration</strong> (×1.3) — tasks that require coordination with the development team</li>
<li><strong>Astra Linux closed software environment / mandatory integrity control</strong> (×1.5) — work with certified security systems</li>
<li><strong>Multi-service incident</strong> (×1.4) — affects several TermiDesk components</li>
<li><strong>Proactive detection</strong> (×1.2) — the engineer found the problem before the customer reported it</li>
</ul>

<h2>Proactivity Scoring</h2>
<p>Proactivity is a separate metric in Block A. It measures incidents prevented or discovered independently: log analysis, metric monitoring, automated checks. This encourages engineers to be proactive rather than purely reactive.</p>

<h2>Block B (30%): Personal, Group, and Corporate Responsibility</h2>
<p>Block B is divided into three levels:</p>
<ul>
<li><strong>Personal (40%)</strong> — keeping to the work schedule, documentation quality, training</li>
<li><strong>Group (35%)</strong> — helping colleagues, knowledge sharing, mentoring</li>
<li><strong>Corporate (25%)</strong> — taking part in process improvement, initiatives, feedback</li>
</ul>

<h2>Pilot Period</h2>
<p>Rolling out the KPI system requires a pilot period of 2–3 months. During this time metrics are collected but don't affect evaluations. The goal is to calibrate the coefficients and thresholds on the team's real data.</p>

<h2>Data Collection Methodology</h2>
<p>Block A data is collected automatically via Jira API: response time, resolution time, priority, category. Block B data comes through regular manager evaluations and peer review. Collection automation is critical for objectivity.</p>

<h2>Conclusion</h2>
<p>A two-block KPI system with weighted SLA and complexity modifiers provides fair evaluation that accounts for the real complexity of L3 engineering work. Pilot periods and iterative calibration ensure metric adequacy.</p>

<!-- lang:he -->

<h2>מבוא</h2>
<p>מדידת היעילות של צוות תמיכה {{L3 | קו התמיכה השלישי}} היא משימה לא פשוטה. מדדים מקובלים (מספר הפניות שנסגרו, זמן תגובה) לא מביאים בחשבון את מורכבות התקלות ואת איכות הפתרונות. במאמר הזה אציג מערכת KPI מקיפה המבוססת על מתודולוגיית ITIL.</p>

<h2>בלוק A (‏70%): SLA משוקלל עם מקדמי מורכבות</h2>
<p>בלוק ההערכה העיקרי מביא בחשבון את עדיפות המשימה ואת מורכבותה. לכל עדיפות יש יעד {{SLA | Service Level Agreement — הסכם רמת השירות עם הלקוח}} ומשקל משלה:</p>
<ul>
<li><strong>P1 (קריטי)</strong> — ‏SLA של 4 שעות, משקל 4.0. השבתה מלאה של השירות.</li>
<li><strong>P2 (גבוה)</strong> — ‏SLA של 8 שעות, משקל 2.5. פגיעה משמעותית בתפקוד.</li>
<li><strong>P3 (בינוני)</strong> — ‏SLA של 24 שעות, משקל 1.5. פגיעה חלקית.</li>
<li><strong>P4 (נמוך)</strong> — ‏SLA של 72 שעות, משקל 1.0. בעיות קוסמטיות.</li>
</ul>

<h2>מקדמי מורכבות</h2>
<p>מקדמים נוספים משקפים את אופי המשימה:</p>
<ul>
<li><strong>עבודה עם R&D</strong> (‎×1.3) — משימות שדורשות תיאום עם צוות הפיתוח</li>
<li><strong>סביבת תוכנה סגורה ובקרת שלמות מחייבת ב-Astra Linux</strong> (‎×1.5) — עבודה עם מערכות אבטחה מוסמכות</li>
<li><strong>תקלה חוצת שירותים</strong> (‎×1.4) — משפיעה על כמה רכיבים של TermiDesk</li>
<li><strong>זיהוי יזום</strong> (‎×1.2) — המהנדס גילה את הבעיה לפני שהלקוח פנה</li>
</ul>

<h2>הערכת יוזמה</h2>
<p>יוזמה היא מדד נפרד בבלוק A. היא נמדדת לפי מספר התקלות שהמהנדס מנע או גילה בעצמו: ניתוח לוגים, ניטור מדדים, בדיקות אוטומטיות.</p>

<h2>בלוק B (‏30%): אחריות אישית, צוותית וארגונית</h2>
<p>בלוק B מחולק לשלוש רמות:</p>
<ul>
<li><strong>אישית (40%)</strong> — עמידה בלוח הזמנים, איכות התיעוד, למידה</li>
<li><strong>צוותית (35%)</strong> — עזרה לעמיתים, שיתוף ידע, חונכות</li>
<li><strong>ארגונית (25%)</strong> — השתתפות בשיפור תהליכים, יוזמות, משוב</li>
</ul>

<h2>תקופת פיילוט</h2>
<p>הטמעת מערכת KPI דורשת פיילוט של חודשיים-שלושה. בתקופה הזאת המדדים נאספים אבל לא משפיעים על ההערכה. המטרה היא לכייל את המקדמים ואת ערכי הסף על הנתונים האמיתיים של הצוות.</p>

<h2>איסוף הנתונים</h2>
<p>נתוני בלוק A נאספים אוטומטית דרך Jira API: זמן תגובה, זמן פתרון, עדיפות וקטגוריה. נתוני בלוק B מגיעים מהערכות שוטפות של המנהל ומהערכת עמיתים. האוטומציה של האיסוף חיונית לאובייקטיביות.</p>

<h2>סיכום</h2>
<p>מערכת KPI של שני בלוקים, עם SLA משוקלל ומקדמי מורכבות, מאפשרת הערכה הוגנת שמשקפת את המורכבות האמיתית של עבודת מהנדס L3. תקופת הפיילוט והכיול ההדרגתי שומרים על מדדים רלוונטיים.</p>
