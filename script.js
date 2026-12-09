// ============================================================
// script.js: CORE
// Desktop icons, Start menu, clock, and the app registry.
// Apps register themselves with registerApp() from apps/*.js.
// ============================================================

// ---------- GLOBAL STATE (shared by all files) ----------
const apps = {};          // id -> app definition
const openWindows = {};   // id -> { el, body, taskBtn, minimized }
let topZ = 10;            // z-index counter; the focused window goes on top
let focusedId = null;     // id of the focused window

// Apps call this to add themselves to the system
function registerApp(id, definition) {
  apps[id] = { width: 520, height: 360, ...definition, id };
}

// ---------- SHORTCUTS (desktop icons AND Start menu entries) ----------
const shortcuts = [
  { label: 'My Computer', icon: 'assets/icons/computer.png', app: 'explorer', options: { path: '' } },
  { label: 'Documents',   icon: 'assets/icons/folder.png',   app: 'explorer', options: { path: 'Documents' } },
  { label: 'Recycle Bin', icon: 'assets/icons/recycle.png',  app: 'explorer', options: { path: 'Recycle Bin' } },
  { label: 'Browser',     icon: 'assets/icons/browser.png',  app: 'browser',  options: {} },
  { label: 'Mail',        icon: 'assets/icons/mail.png',     app: 'mail',     options: {} },
  { label: 'Terminal',    icon: 'assets/icons/terminal.png', app: 'terminal', options: {} },
  { label: 'Notes',       icon: 'assets/icons/notes.png',    app: 'notes',    options: {} },
  { label: 'Music',       icon: 'assets/icons/music.png',    app: 'music',    options: {} },
];

function renderShortcuts() {
  const iconsBox = document.getElementById('icons');

  shortcuts.forEach(s => {
    const el = document.createElement('div');
    el.className = 'desktop-icon';
    el.innerHTML = `<img src="${s.icon}" alt=""><span>${s.label}</span>`;

    // Single click = select (Windows style)
    el.addEventListener('click', e => {
      e.stopPropagation();
      document.querySelectorAll('.desktop-icon').forEach(i => i.classList.remove('selected'));
      el.classList.add('selected');
    });

    // Double click = open
    el.addEventListener('dblclick', () => openApp(s.app, s.options));

    iconsBox.appendChild(el);
  });
}

// ---------- START MENU ----------
function renderStartMenu() {
  const list = document.getElementById('start-list');

  shortcuts.forEach(s => {
    const btn = document.createElement('button');
    btn.className = 'start-item';
    btn.innerHTML = `<img src="${s.icon}" alt=""><span>${s.label}</span>`;
    btn.addEventListener('click', () => {
      openApp(s.app, s.options);
      hideStartMenu();
    });
    list.appendChild(btn);
  });
}

function hideStartMenu() {
  document.getElementById('start-menu').classList.add('hidden');
}

function setupStartButton() {
  const startBtn = document.getElementById('start-button');
  const menu = document.getElementById('start-menu');

  startBtn.addEventListener('click', e => {
    e.stopPropagation();
    menu.classList.toggle('hidden');
  });

  // Clicking anywhere else closes the Start menu
  document.addEventListener('click', e => {
    if (!menu.contains(e.target) && e.target !== startBtn) hideStartMenu();
  });

  // Clicking empty desktop deselects icons
  document.getElementById('desktop').addEventListener('click', () => {
    document.querySelectorAll('.desktop-icon').forEach(i => i.classList.remove('selected'));
  });
}

// ---------- CLOCK ----------
function startClock() {
  const clock = document.getElementById('clock');
  const tick = () => {
    clock.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  tick();
  setInterval(tick, 1000);
}

// ---------- INIT ----------
document.addEventListener('DOMContentLoaded', () => {
  renderShortcuts();
  renderStartMenu();
  setupStartButton();
  startClock();
});