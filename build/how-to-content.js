// Copy for /<lang>/how-to-use/<windows|linux>/. Steps are [id, heading, html, os?] — `os` limits a step to one OS; the
// id is the step's anchor (the home page links to #install).
// Button and status names must match the desktop app's own labels (client/ui/src/lib/i18n.ts in ../outdraft).
const { COMMUNITY_URL } = require('./community');
const WIN_FILE = 'Outdraft-windows-x86_64.exe';
const LINUX_FILE = 'Outdraft-linux-x86_64.AppImage';
const RELEASES = 'https://github.com/vshtykhnov/outdraft-releases/releases';
const LATEST = `${RELEASES}/latest/download/`;

const linuxRun = `<pre><code>chmod +x ${LINUX_FILE}
./${LINUX_FILE}</code></pre>`;
const linuxPkgs = '<code>gstreamer1-plugin-pipewire</code> and <code>gtk-layer-shell</code> (Fedora), <code>gstreamer1.0-pipewire</code> and <code>libgtk-layer-shell0</code> (Ubuntu, Debian), <code>gst-plugin-pipewire</code> and <code>gtk-layer-shell</code> (Arch)';

module.exports = {
  en: {
    crumb: 'How to use', tag: 'Setup guide', other: 'Operating system',
    windows: {
      metaTitle: 'How to install and use Outdraft on Windows | Outdraft',
      title: 'How to use Outdraft on Windows',
      description: 'Install Outdraft on Windows, connect it to Dota 2 and get hero picks, the item build and skills over the game. Includes the Windows SmartScreen warning.',
      lead: 'Install, launch Dota 2, pick your role. Takes a couple of minutes.',
    },
    linux: {
      metaTitle: 'How to install and use Outdraft on Linux | Outdraft',
      title: 'How to use Outdraft on Linux',
      description: 'Run the Outdraft AppImage on Linux, connect it to Dota 2 and get hero picks, the item build and skills over the game.',
      lead: 'Run the AppImage, launch Dota 2, pick your role. Takes a couple of minutes.',
    },
    steps: [
      ['install', 'Install', `<p>Download <a href="${LATEST}${WIN_FILE}"><code>${WIN_FILE}</code></a> and run it. It installs for your user only, no admin rights needed.</p>
<p><b>Windows may warn you.</b> Outdraft isn’t code-signed yet, and Windows warns about any new app until enough people have run it. In SmartScreen click <b>More info</b> → <b>Run anyway</b>; in Edge choose <b>Keep</b>. Each release has a VirusTotal scan on the <a href="${RELEASES}">release page</a>.</p>
<p>Outdraft updates itself.</p>`, 'windows'],
      ['install', 'Install', `<p>Download <a href="${LATEST}${LINUX_FILE}"><code>${LINUX_FILE}</code></a>, make it executable and run it:</p>
${linuxRun}
<p>You need a Wayland session and these packages: ${linuxPkgs}.</p>
<p>Outdraft updates itself.</p>`, 'linux'],
      ['screen', 'Share the Dota monitor', `<p>When Outdraft starts, a screen-sharing window appears. Choose the <b>monitor Dota is on</b>. Usually you only do this once.</p>`, 'linux'],
      ['connect', 'Connect to Dota 2', `<p>Outdraft finds Dota 2 and adds its Game State Integration file, so Dota can send it your hero, items and game time. If Dota was already running, restart it once.</p>
<p>If Outdraft says <b>Dota 2 folder not found</b>, click <b>Choose Dota 2 folder</b> and pick the folder named <code>dota 2 beta</code>. Steam opens it for you: Dota 2 → <b>Manage</b> → <b>Browse local files</b>.</p>`],
      ['display', 'Dota’s display mode', `<p>Set Dota to <b>Desktop-Friendly Fullscreen</b> or <b>Windowed</b>. Windows can’t draw anything over exclusive fullscreen; if Dota is in it, Outdraft tells you.</p>
<p>Any screen shape works: 4:3, 5:4, 16:10, 16:9, 21:9.</p>`, 'windows'],
      ['display', 'Dota’s display mode and desktop', `<p>Set Dota to <b>Fullscreen</b> or <b>Borderless window</b>.</p>
<p>The panels are drawn over Dota on <b>KDE Plasma, Sway and Hyprland</b>. GNOME doesn’t allow apps to draw over the game yet.</p>`, 'linux'],
      ['launch', 'Launch Dota 2', `<p>Click <b>Launch Dota 2</b> in Outdraft’s window. Started this way, Dota hides Outdraft’s advice while you’re in its menu. You can also start Dota as usual: everything else works the same.</p>`],
      ['role', 'Pick your role', `<p>Before or during the draft, pick your role on the panel at the top right over Dota. The draft column shows the best heroes for that role and how each changes your win chance, after every pick.</p>`],
      ['match', 'In the match', `<ul>
<li><b>Item build:</b> start, lane, mid and late items for this draft. What you’ve bought drops off.</li>
<li><b>Skills and neutral items:</b> the next skill and talent, and the neutral item worth taking at each tier.</li>
<li><b>Match stats and Koma’s hints:</b> your farm against the usual pace and your win chance as the game goes.</li>
</ul>
<p>To move panels, click the pencil at the top right during the game. To turn a panel off, open <b>Panels</b> in Outdraft’s window.</p>`],
      ['help', 'Still not working?', `<p>Ask in our <a href="${COMMUNITY_URL}" target="_blank" rel="noopener">Discord</a>, or leave feedback in Outdraft’s settings.</p>`],
    ],
  },

  ru: {
    crumb: 'Инструкция', tag: 'Настройка', other: 'Операционная система',
    windows: {
      metaTitle: 'Как установить Outdraft на Windows и пользоваться им | Outdraft',
      title: 'Как пользоваться Outdraft на Windows',
      description: 'Установи Outdraft на Windows, подключи к Dota 2 и получай пики, сборку предметов и скиллы поверх игры. Что делать, если Windows ругается на установщик.',
      lead: 'Установи, запусти Доту, выбери роль. Пара минут.',
    },
    linux: {
      metaTitle: 'Как установить Outdraft на Linux и пользоваться им | Outdraft',
      title: 'Как пользоваться Outdraft на Linux',
      description: 'Запусти AppImage Outdraft на Linux, подключи к Dota 2 и получай пики, сборку предметов и скиллы поверх игры.',
      lead: 'Запусти AppImage, запусти Доту, выбери роль. Пара минут.',
    },
    steps: [
      ['install', 'Установка', `<p>Скачай <a href="${LATEST}${WIN_FILE}"><code>${WIN_FILE}</code></a> и запусти. Он ставится только для твоего пользователя, права администратора не нужны.</p>
<p><b>Windows может предупредить.</b> У Outdraft пока нет цифровой подписи, а Windows предупреждает о любой новой программе, пока её не запустит достаточно людей. В SmartScreen нажми <b>Подробнее</b> → <b>Выполнить в любом случае</b>, в Edge — <b>Сохранить</b>. У каждой версии есть проверка VirusTotal на <a href="${RELEASES}">странице релиза</a>.</p>
<p>Outdraft обновляется сам.</p>`, 'windows'],
      ['install', 'Установка', `<p>Скачай <a href="${LATEST}${LINUX_FILE}"><code>${LINUX_FILE}</code></a>, сделай его исполняемым и запусти:</p>
${linuxRun}
<p>Нужны сессия Wayland и пакеты: ${linuxPkgs}.</p>
<p>Outdraft обновляется сам.</p>`, 'linux'],
      ['screen', 'Доступ к экрану', `<p>При запуске Outdraft появится окно доступа к экрану. Выбери <b>монитор, на котором Dota</b>. Обычно это нужно один раз.</p>`, 'linux'],
      ['connect', 'Подключение к Dota 2', `<p>Outdraft сам находит Dota 2 и добавляет файл Game State Integration, чтобы Дота присылала ему героя, предметы и время игры. Если Дота уже была запущена, перезапусти её один раз.</p>
<p>Если Outdraft пишет <b>Не нашли папку Dota 2</b>, нажми <b>Выбрать папку Dota 2</b> и выбери папку <code>dota 2 beta</code>. Steam откроет её сам: Dota 2 → <b>Управление</b> → <b>Просмотреть локальные файлы</b>.</p>`],
      ['display', 'Режим экрана в Доте', `<p>Поставь в Доте <b>Desktop-Friendly Fullscreen</b> (полноэкранный без рамки) или <b>оконный</b> режим. Поверх эксклюзивного полноэкранного режима Windows ничего рисовать не даёт; если Дота в нём, Outdraft подскажет.</p>
<p>Подходит любой формат экрана: 4:3, 5:4, 16:10, 16:9, 21:9.</p>`, 'windows'],
      ['display', 'Режим экрана и рабочий стол', `<p>Поставь в Доте <b>полноэкранный</b> режим или <b>окно без рамки</b>.</p>
<p>Панели рисуются поверх Доты в <b>KDE Plasma, Sway и Hyprland</b>. GNOME пока не позволяет программам рисовать поверх игры.</p>`, 'linux'],
      ['launch', 'Запусти Доту', `<p>Нажми <b>Запустить Доту</b> в окне Outdraft. Если запустить так, советы Outdraft прячутся, когда ты в меню Доты. Можно запускать Доту и как обычно: всё остальное работает так же.</p>`],
      ['role', 'Выбери роль', `<p>До или во время драфта выбери роль на панели справа сверху поверх Доты. Колонка драфта покажет лучших героев для этой роли и как каждый меняет шанс победы — после каждого пика.</p>`],
      ['match', 'В матче', `<ul>
<li><b>Сборка предметов:</b> старт, линия, мид и поздняя игра под этот драфт. Купленное уходит из списка.</li>
<li><b>Скиллы и нейтралки:</b> следующий скилл и талант и какую нейтралку брать на каждом тире.</li>
<li><b>Статистика матча и подсказки Комы:</b> твой фарм против обычного темпа и шанс победы по ходу игры.</li>
</ul>
<p>Чтобы передвинуть панели, нажми на карандаш справа сверху во время игры. Чтобы выключить панель, открой <b>Панели</b> в окне Outdraft.</p>`],
      ['help', 'Не работает?', `<p>Спроси в нашем <a href="${COMMUNITY_URL}" target="_blank" rel="noopener">Discord</a> или оставь отзыв в настройках Outdraft.</p>`],
    ],
  },

  uk: {
    crumb: 'Інструкція', tag: 'Налаштування', other: 'Операційна система',
    windows: {
      metaTitle: 'Як встановити Outdraft на Windows і користуватися ним | Outdraft',
      title: 'Як користуватися Outdraft на Windows',
      description: 'Встанови Outdraft на Windows, підключи до Dota 2 і отримуй піки, збірку предметів і скіли поверх гри. Що робити, якщо Windows попереджає про інсталятор.',
      lead: 'Встанови, запусти Доту, обери роль. Кілька хвилин.',
    },
    linux: {
      metaTitle: 'Як встановити Outdraft на Linux і користуватися ним | Outdraft',
      title: 'Як користуватися Outdraft на Linux',
      description: 'Запусти AppImage Outdraft на Linux, підключи до Dota 2 і отримуй піки, збірку предметів і скіли поверх гри.',
      lead: 'Запусти AppImage, запусти Доту, обери роль. Кілька хвилин.',
    },
    steps: [
      ['install', 'Встановлення', `<p>Завантаж <a href="${LATEST}${WIN_FILE}"><code>${WIN_FILE}</code></a> і запусти. Він ставиться лише для твого користувача, права адміністратора не потрібні.</p>
<p><b>Windows може попередити.</b> Outdraft поки не має цифрового підпису, а Windows попереджає про будь-яку нову програму, доки її не запустить достатньо людей. У SmartScreen натисни <b>Докладніше</b> → <b>Усе одно запустити</b>, в Edge — <b>Зберегти</b>. Кожна версія має перевірку VirusTotal на <a href="${RELEASES}">сторінці релізу</a>.</p>
<p>Outdraft оновлюється сам.</p>`, 'windows'],
      ['install', 'Встановлення', `<p>Завантаж <a href="${LATEST}${LINUX_FILE}"><code>${LINUX_FILE}</code></a>, зроби його виконуваним і запусти:</p>
${linuxRun}
<p>Потрібні сесія Wayland і пакети: ${linuxPkgs}.</p>
<p>Outdraft оновлюється сам.</p>`, 'linux'],
      ['screen', 'Доступ до екрана', `<p>Під час запуску Outdraft з’явиться вікно доступу до екрана. Обери <b>монітор, на якому Dota</b>. Зазвичай це потрібно один раз.</p>`, 'linux'],
      ['connect', 'Підключення до Dota 2', `<p>Outdraft сам знаходить Dota 2 і додає файл Game State Integration, щоб Дота надсилала йому героя, предмети й час гри. Якщо Дота вже була запущена, перезапусти її один раз.</p>
<p>Якщо Outdraft пише, що не знайшов папку Dota 2, обери папку <code>dota 2 beta</code>. Steam відкриє її сам: Dota 2 → <b>Керування</b> → <b>Переглянути локальні файли</b>.</p>`],
      ['display', 'Режим екрана в Доті', `<p>Постав у Доті <b>Desktop-Friendly Fullscreen</b> (повноекранний без рамки) або <b>віконний</b> режим. Поверх ексклюзивного повноекранного режиму Windows нічого малювати не дає; якщо Дота в ньому, Outdraft підкаже.</p>
<p>Підходить будь-який формат екрана: 4:3, 5:4, 16:10, 16:9, 21:9.</p>`, 'windows'],
      ['display', 'Режим екрана і робочий стіл', `<p>Постав у Доті <b>повноекранний</b> режим або <b>вікно без рамки</b>.</p>
<p>Панелі малюються поверх Доти в <b>KDE Plasma, Sway і Hyprland</b>. GNOME поки не дозволяє програмам малювати поверх гри.</p>`, 'linux'],
      ['launch', 'Запусти Доту', `<p>Натисни кнопку запуску Доти у вікні Outdraft. Якщо запустити так, поради Outdraft ховаються, коли ти в меню Доти. Можна запускати Доту і як зазвичай: усе інше працює так само.</p>`],
      ['role', 'Обери роль', `<p>До або під час драфту обери роль на панелі праворуч угорі поверх Доти. Колонка драфту покаже найкращих героїв для цієї ролі і як кожен змінює шанс перемоги — після кожного піку.</p>`],
      ['match', 'У матчі', `<ul>
<li><b>Збірка предметів:</b> старт, лінія, мід і пізня гра під цей драфт. Куплене зникає зі списку.</li>
<li><b>Скіли й нейтралки:</b> наступний скіл і талант і яку нейтралку брати на кожному тирі.</li>
<li><b>Статистика матчу й підказки Коми:</b> твій фарм проти звичного темпу і шанс перемоги під час гри.</li>
</ul>
<p>Щоб пересунути панелі, натисни олівець праворуч угорі під час гри. Щоб вимкнути панель, відкрий <b>Панелі</b> у вікні Outdraft.</p>`],
      ['help', 'Не працює?', `<p>Запитай у нашому <a href="${COMMUNITY_URL}" target="_blank" rel="noopener">Discord</a> або залиш відгук у налаштуваннях Outdraft.</p>`],
    ],
  },
};
