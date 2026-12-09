const apps = {};          
const openWindows = {};   
let topZ = 10;            
let focusedId = null;     


function registerApp(id, definition) {
  apps[id] = { width: 520, height: 360, ...definition, id };
}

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


    el.addEventListener('click', e => {
      e.stopPropagation();
      document.querySelectorAll('.desktop-icon').forEach(i => i.classList.remove('selected'));
      el.classList.add('selected');
    });

  
    el.addEventListener('dblclick', () => openApp(s.app, s.options));

    iconsBox.appendChild(el);
  });
}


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

  document.addEventListener('click', e => {
    if (!menu.contains(e.target) && e.target !== startBtn) hideStartMenu();
  });

  document.getElementById('desktop').addEventListener('click', () => {
    document.querySelectorAll('.desktop-icon').forEach(i => i.classList.remove('selected'));

  const list = document.getElementById('start-list');

  const saveBtn = document.createElement('button');
  saveBtn.className = 'start-item';
  saveBtn.textContent = '💾 Save Game';
  saveBtn.addEventListener('click', () => {
    saveGame();
    notify('Progress saved.');
    hideStartMenu();
  });

  const offBtn = document.createElement('button');
  offBtn.className = 'start-item';
  offBtn.textContent = '⏻ Shut Down';
  offBtn.addEventListener('click', () => {
    hideStartMenu();
    shutDown();
  });

  list.appendChild(saveBtn);
  list.appendChild(offBtn);
    });
  }

function startClock() {
  const clock = document.getElementById('clock');
  const tick = () => {
    clock.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  tick();
  setInterval(tick, 1000);
}

document.addEventListener('DOMContentLoaded', () => {
  loadGame();                 // restore saved progress first
  renderShortcuts();
  renderStartMenu();
  setupStartButton();
  startClock();
});

const dataCache={};

async function loadData(name){
  if(!dataCache[name]){
    const res=await fetch(`data/${name}.json`);
    if(!res.ok)throw new Error(`Could not load data/${name}.json`);
    dataCache[name]=await res.json();
  }
  return dataCache[name];
}