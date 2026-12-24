---
slug: gitlab-runner-podman-quadlets
view: dev
date: 2025-08-20
tags: ["podman", "gitlab", "systemd"]
series: podman-practice
part: 2
translations:
  ru:
    title: "GitLab Runner в контейнерах: Podman Quadlets и Systemd"
    excerpt: "Настройка GitLab CI с контейнеризированными раннерами через Podman quadlets."
  en:
    title: "GitLab Runner in Containers: Podman Quadlets and Systemd"
    excerpt: "Setting up GitLab CI with containerized runners using Podman quadlets."
  he:
    title: "GitLab Runner בקונטיינרים: Podman Quadlets ו-Systemd"
    excerpt: "הגדרת GitLab CI עם runners בקונטיינרים באמצעות Podman quadlets."
---

<!-- lang:ru -->

<h2>Введение</h2>
<p>GitLab CI — мощная система непрерывной интеграции, но управление раннерами на серверах может быть сложным. Podman Quadlets и systemd предоставляют элегантное решение: раннер работает как systemd-юнит, автоматически перезапускается и управляется стандартными инструментами.</p>

<h2>Podman Quadlets</h2>
<p>Quadlets — относительно новая функция Podman, позволяющая описывать контейнеры в формате systemd-юнитов. Файл .container помещается в ~/.config/containers/systemd/ и автоматически преобразуется в systemd-сервис:</p>

<pre><code><span class="cm"># ~/.config/containers/systemd/gitlab-runner.container</span>
[Container]
Image=docker.io/gitlab/gitlab-runner:latest
Volume=/srv/gitlab-runner/config:/etc/gitlab-runner:Z
Volume=/run/user/1000/podman/podman.sock:/var/run/docker.sock:Z
Environment=DOCKER_HOST=unix:///var/run/docker.sock

[Service]
Restart=always
TimeoutStartSec=300

[Install]
WantedBy=default.target</code></pre>

<h2>Интеграция с systemd</h2>
<p>После создания файла квадлета, systemd автоматически генерирует сервис. Управление происходит через стандартные команды:</p>

<pre><code>systemctl --user daemon-reload
systemctl --user start gitlab-runner
systemctl --user enable gitlab-runner
systemctl --user status gitlab-runner</code></pre>

<h2>Конфигурация раннера</h2>
<p>Конфигурация GitLab Runner хранится в /srv/gitlab-runner/config/config.toml и монтируется в контейнер. Важно настроить executor — для Podman используется executor docker, но с сокетом Podman вместо Docker:</p>

<pre><code><span class="cm"># config.toml</span>
[[runners]]
  name = <span class="str">"podman-runner"</span>
  url = <span class="str">"https://gitlab.example.com"</span>
  token = <span class="str">"RUNNER_TOKEN"</span>
  executor = <span class="str">"docker"</span>
  [runners.docker]
    image = <span class="str">"python:3.12-slim"</span>
    privileged = <span class="kw">false</span>
    volumes = [<span class="str">"/cache"</span>]</code></pre>

<h2>Примеры пайплайнов</h2>
<p>Типичный CI-пайплайн для Python-проекта включает этапы: lint (ruff), test (pytest), build (podman build), deploy (push в реестр). Каждый этап выполняется в изолированном контейнере.</p>

<h2>Безопасность</h2>
<p>Rootless Podman обеспечивает дополнительный уровень безопасности. Раннер работает от непривилегированного пользователя, контейнеры CI изолированы user namespace. Для доступа к реестру используются Podman secrets вместо переменных окружения.</p>

<h2>Мониторинг и логи</h2>
<p>Логи раннера доступны через journalctl --user -u gitlab-runner. Для мониторинга состояния используется systemctl --user is-active, что интегрируется с существующими системами мониторинга через простые check-скрипты.</p>

<h2>Заключение</h2>
<p>Podman Quadlets превращают контейнеры в полноценные systemd-сервисы с автозапуском, перезапуском и стандартным управлением. Для GitLab Runner это означает надёжную, безопасную и легко поддерживаемую CI-инфраструктуру.</p>

<!-- lang:en -->

<h2>Introduction</h2>
<p>GitLab CI is a powerful continuous integration system, but managing runners on servers can be complex. Podman Quadlets and systemd provide an elegant solution: the runner operates as a systemd unit, auto-restarts, and is managed with standard tools.</p>

<h2>Podman Quadlets</h2>
<p>Quadlets are a relatively new Podman feature that lets you describe containers in systemd unit format. A .container file is placed in ~/.config/containers/systemd/ and automatically turned into a systemd service:</p>

<pre><code><span class="cm"># ~/.config/containers/systemd/gitlab-runner.container</span>
[Container]
Image=docker.io/gitlab/gitlab-runner:latest
Volume=/srv/gitlab-runner/config:/etc/gitlab-runner:Z
Volume=/run/user/1000/podman/podman.sock:/var/run/docker.sock:Z
Environment=DOCKER_HOST=unix:///var/run/docker.sock

[Service]
Restart=always
TimeoutStartSec=300

[Install]
WantedBy=default.target</code></pre>

<h2>Systemd Integration</h2>
<p>Once the quadlet file is in place, systemd generates the service automatically. You manage it with the standard commands:</p>

<pre><code>systemctl --user daemon-reload
systemctl --user start gitlab-runner
systemctl --user enable gitlab-runner
systemctl --user status gitlab-runner</code></pre>

<h2>Runner Configuration</h2>
<p>The GitLab Runner configuration lives in /srv/gitlab-runner/config/config.toml and is mounted into the container. The important part is the executor: with Podman you use the docker executor, but point it at the Podman socket instead of Docker's:</p>

<pre><code><span class="cm"># config.toml</span>
[[runners]]
  name = <span class="str">"podman-runner"</span>
  url = <span class="str">"https://gitlab.example.com"</span>
  token = <span class="str">"RUNNER_TOKEN"</span>
  executor = <span class="str">"docker"</span>
  [runners.docker]
    image = <span class="str">"python:3.12-slim"</span>
    privileged = <span class="kw">false</span>
    volumes = [<span class="str">"/cache"</span>]</code></pre>

<h2>Pipeline Examples</h2>
<p>A typical CI pipeline for a Python project includes stages: lint (ruff), test (pytest), build (podman build), and deploy (push to registry). Each stage runs in an isolated container.</p>

<h2>Security Considerations</h2>
<p>Rootless Podman provides an additional security layer. The runner runs as an unprivileged user, CI containers are isolated by user namespaces. Registry credentials use Podman secrets instead of environment variables.</p>

<h2>Monitoring and Logs</h2>
<p>Runner logs are available via journalctl --user -u gitlab-runner. To monitor its state, use systemctl --user is-active, which plugs into existing monitoring systems through simple check scripts.</p>

<h2>Conclusion</h2>
<p>Podman Quadlets turn containers into full systemd services with auto-start, restart, and standard management. For GitLab Runner, this means reliable, secure, and easily maintainable CI infrastructure.</p>

<!-- lang:he -->

<h2>מבוא</h2>
<p>GitLab CI היא מערכת אינטגרציה רציפה חזקה, אבל ניהול runners על שרתים עלול להיות מורכב. Podman Quadlets ו-systemd מציעים פתרון אלגנטי: ה-runner רץ כיחידת systemd, עולה מחדש אוטומטית ומנוהל בכלים הרגילים.</p>

<h2>Podman Quadlets</h2>
<p>Quadlets הם יכולת חדשה יחסית ב-Podman שמאפשרת לתאר קונטיינרים בפורמט של יחידות systemd. שמים קובץ ‎.container בתיקייה ~/.config/containers/systemd/, והוא הופך אוטומטית לשירות systemd:</p>

<pre><code><span class="cm"># ~/.config/containers/systemd/gitlab-runner.container</span>
[Container]
Image=docker.io/gitlab/gitlab-runner:latest
Volume=/srv/gitlab-runner/config:/etc/gitlab-runner:Z
Volume=/run/user/1000/podman/podman.sock:/var/run/docker.sock:Z
Environment=DOCKER_HOST=unix:///var/run/docker.sock

[Service]
Restart=always
TimeoutStartSec=300

[Install]
WantedBy=default.target</code></pre>

<h2>שילוב עם systemd</h2>
<p>אחרי שיוצרים את קובץ ה-quadlet,‏ systemd מייצר את השירות אוטומטית. מנהלים אותו בפקודות הרגילות:</p>

<pre><code>systemctl --user daemon-reload
systemctl --user start gitlab-runner
systemctl --user enable gitlab-runner
systemctl --user status gitlab-runner</code></pre>

<h2>תצורת ה-runner</h2>
<p>התצורה של GitLab Runner נשמרת ב-/srv/gitlab-runner/config/config.toml ומחוברת לקונטיינר כ-volume. חשוב להגדיר נכון את ה-executor: עם Podman משתמשים ב-executor מסוג docker, אבל עם ה-socket של Podman במקום זה של Docker:</p>

<pre><code><span class="cm"># config.toml</span>
[[runners]]
  name = <span class="str">"podman-runner"</span>
  url = <span class="str">"https://gitlab.example.com"</span>
  token = <span class="str">"RUNNER_TOKEN"</span>
  executor = <span class="str">"docker"</span>
  [runners.docker]
    image = <span class="str">"python:3.12-slim"</span>
    privileged = <span class="kw">false</span>
    volumes = [<span class="str">"/cache"</span>]</code></pre>

<h2>דוגמאות ל-pipelines</h2>
<p>pipeline טיפוסי לפרויקט Python כולל את השלבים lint (ruff),‏ test (pytest),‏ build (podman build) ו-deploy (push ל-registry). כל שלב רץ בקונטיינר מבודד.</p>

<h2>אבטחה</h2>
<p>Podman ללא root מוסיף שכבת אבטחה. ה-runner רץ תחת משתמש ללא הרשאות מיוחדות, וקונטיינרי ה-CI מבודדים באמצעות user namespace. לגישה ל-registry משתמשים ב-Podman secrets במקום במשתני סביבה.</p>

<h2>ניטור ולוגים</h2>
<p>הלוגים של ה-runner זמינים דרך journalctl --user -u gitlab-runner. למעקב אחר מצב השירות משתמשים ב-systemctl --user is-active, שמשתלב במערכות ניטור קיימות באמצעות סקריפטים פשוטים.</p>

<h2>סיכום</h2>
<p>Podman Quadlets הופכים קונטיינרים לשירותי systemd לכל דבר, עם עלייה אוטומטית, הפעלה מחדש וניהול סטנדרטי. עבור GitLab Runner המשמעות היא תשתית CI אמינה, מאובטחת וקלה לתחזוקה.</p>
