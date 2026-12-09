// ============================================================
// apps/explorer.js: FILE EXPLORER ("My Computer")
// ============================================================

// Turns a path like "Documents" into a stack of folder objects
function buildStack(root, pathStr) {
  const stack = [root];
  pathStr.split('/').filter(Boolean).forEach(name => {
    const parent = stack[stack.length - 1];
    const child = (parent.children || []).find(
      c => c.type === 'folder' && c.name.toLowerCase() === name.toLowerCase()
    );
    if (child) stack.push(child);
  });
  return stack;
}

// One icon-and-label item in the file list
function makeItem(item, onOpen) {
  const el = document.createElement('div');
  el.className = 'ex-item';
  const isFolder = item.type === 'folder' || item.type === 'up';
  el.innerHTML = `<img src="${isFolder ? 'assets/icons/folder.png' : 'assets/icons/file.png'}" alt=""><span></span>`;
  el.querySelector('span').textContent = item.name;

  el.addEventListener('click', e => {
    e.stopPropagation();
    el.parentElement.querySelectorAll('.ex-item.selected').forEach(i => i.classList.remove('selected'));
    el.classList.add('selected');
  });
  el.addEventListener('dblclick', onOpen);
  return el;
}

async function drawExplorer(body, options) {
  const root = await loadData('files');
  const stack = buildStack(root, options.path || '');

  body.innerHTML = `
    <div class="ex-address"></div>
    <div class="ex-list"></div>`;
  const address = body.querySelector('.ex-address');
  const list = body.querySelector('.ex-list');

  function open(item) {
    if (item.type === 'folder') {
      const flag = 'unlocked:' + item.name;
      if (item.locked && !hasFlag(flag)) {
        askPassword(item.password, () => {
          setFlag(flag);
          stack.push(item);
          draw();
        });
        return;
      }
      stack.push(item);
      draw();
    } else {
      if (item.setsFlag) setFlag(item.setsFlag);
      openApp('notepad', { name: item.name, content: item.content, image: item.image });
    }
  }

  function draw() {
    const folder = stack[stack.length - 1];
    address.textContent = 'C:\\' + stack.slice(1).map(f => f.name).join('\\');
    list.innerHTML = '';

    if (stack.length > 1) {
      list.appendChild(makeItem({ name: '..', type: 'up' }, () => {
        stack.pop();
        draw();
      }));
    }

    (folder.children || []).forEach(item => {
      const el = makeItem(item, () => open(item));
      if (item.locked && !hasFlag('unlocked:' + item.name)) {
        el.querySelector('span').textContent = '🔒 ' + item.name;
      }
      list.appendChild(el);
    });
  }

  draw();
}

registerApp('explorer', {
  title: 'My Computer',
  width: 560,
  height: 380,
  render(body, options = {}) {
    drawExplorer(body, options);
  },
  update(body, options = {}) {
    drawExplorer(body, options);
  }
});