
function openApp(appId, options = {}) {
  const app = apps[appId];
  if (!app) {
    console.warn(`App "${appId}" is not registered yet.`);
    return;
  }
 
  if (openWindows[appId]) {
    if (app.update) app.update(openWindows[appId].body, options);
    restoreWindow(appId);
    return;
  }

  const count = Object.keys(openWindows).length;
  const win = document.createElement('div');
  win.className = 'window';
  win.style.width = app.width + 'px';
  win.style.height = app.height + 'px';
  win.style.left = (40 + ((count * 30) % 300)) + 'px';
  win.style.top = (30 + ((count * 30) % 200)) + 'px';
  win.innerHTML = `
    <div class="title-bar">
      <div class="title-bar-text"></div>
      <div class="title-bar-controls">
        <button data-action="min" aria-label="Minimize"></button>
        <button data-action="max" aria-label="Maximize"></button>
        <button data-action="close" aria-label="Close"></button>
      </div>
    </div>
    <div class="window-body"></div>`;
  win.querySelector('.title-bar-text').textContent = app.title;
  document.getElementById('windows').appendChild(win);

  
  const taskBtn = document.createElement('button');
  taskBtn.className = 'taskbar-btn';
  taskBtn.textContent = app.title;
  taskBtn.addEventListener('click', () => taskbarClick(appId));
  document.getElementById('taskbar-apps').appendChild(taskBtn);

  const body = win.querySelector('.window-body');
  openWindows[appId] = { el: win, body, taskBtn, minimized: false };


  win.querySelector('[data-action="min"]').addEventListener('click', () => minimizeWindow(appId));
  win.querySelector('[data-action="max"]').addEventListener('click', () => toggleMaximize(appId));
  win.querySelector('[data-action="close"]').addEventListener('click', () => closeWindow(appId));

  win.addEventListener('mousedown', () => focusWindow(appId));
  makeDraggable(win, win.querySelector('.title-bar'));

  app.render(body, options);
  focusWindow(appId);
}


function focusWindow(appId) {
  const w = openWindows[appId];
  if (!w || w.minimized) return;

  w.el.style.zIndex = ++topZ;
  focusedId = appId;

  Object.entries(openWindows).forEach(([id, win]) => {
    win.taskBtn.classList.toggle('active', id === appId && !win.minimized);
  });
}


  const w = openWindows[appId];
  if (!w) return;
  w.minimized = true;
  w.el.classList.add('hidden');
  w.taskBtn.classList.remove('active');
  if (focusedId === appId) focusedId = null;
}

function restoreWindow(appId) {
  const w = openWindows[appId];
  if (!w) return;
  w.minimized = false;
  w.el.classList.remove('hidden');
  focusWindow(appId);
}

function toggleMaximize(appId) {
  const w = openWindows[appId];
  if (!w) return;
  w.el.classList.toggle('maximized');
  focusWindow(appId);
}

function closeWindow(appId) {
  const w = openWindows[appId];
  if (!w) return;
  if (apps[appId].onClose) apps[appId].onClose(w.body);  
  w.el.remove();
  w.taskBtn.remove();
  delete openWindows[appId];
  if (focusedId === appId) focusedId = null;
}


  const w = openWindows[appId];
  if (!w) return;
  if (w.minimized) restoreWindow(appId);
  else if (focusedId === appId) minimizeWindow(appId);
  else focusWindow(appId);
}


function makeDraggable(win, handle) {
  let dragging = false;
  let offsetX = 0;
  let offsetY = 0;

  handle.addEventListener('mousedown', e => {
    if (e.target.closest('button')) return;         
    if (win.classList.contains('maximized')) return;
    dragging = true;
    const rect = win.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
    e.preventDefault();                       
  });

  document.addEventListener('mousemove', e => {
    if (!dragging) return;
    const area = document.getElementById('windows').getBoundingClientRect();
    let x = e.clientX - offsetX - area.left;
    let y = e.clientY - offsetY - area.top;
   
    x = Math.max(0, Math.min(x, area.width - 80));
    y = Math.max(0, Math.min(y, area.height - 30));
    win.style.left = x + 'px';
    win.style.top = y + 'px';
  });

  document.addEventListener('mouseup', () => { dragging = false; });
}