registerApp('terminal', {
  title: 'Terminal',
  width: 560,
  height: 340,

  async render(body) {
    // Load the file system first, so commands never run before the data exists
    const root = await loadData('files');

    body.innerHTML = `
      <div class="term">
        <div class="term-out"></div>
        <div class="term-line">
          <span class="term-prompt"></span>
          <input class="term-input" type="text" spellcheck="false" autocomplete="off">
        </div>
      </div>`;

    const out = body.querySelector('.term-out');
    const input = body.querySelector('.term-input');
    const promptEl = body.querySelector('.term-prompt');
    body.querySelector('.term').addEventListener('click', () => input.focus());
    input.focus();

    let cwd = [];          // folder names from the root, e.g. ['Documents']
    const history = [];
    let historyIndex = 0;

    // ---------- helpers ----------
    const print = (text = '', cls = '') => {
      const line = document.createElement('div');
      line.className = cls;
      line.textContent = text;
      out.appendChild(line);
      out.scrollTop = out.scrollHeight;
    };

    const currentFolder = () => {
      let node = root;
      cwd.forEach(name => {
        node = node.children.find(c => c.name === name);
      });
      return node;
    };

    const findChild = (folder, name, type) =>
      (folder.children || []).find(
        c => c.name.toLowerCase() === name.toLowerCase() && (!type || c.type === type)
      );

    const showPrompt = () => {
      promptEl.textContent = 'C:\\' + cwd.join('\\') + '>';
    };

    // ---------- commands ----------
    const commands = {
      help() {
        print('Available commands:');
        print('  help          show this list');
        print('  ls            list files in this folder');
        print('  cd NAME       enter a folder (cd .. goes up, cd \\ goes to the root)');
        print('  read NAME     open a file');
        print('  search WORD   search every file for a word');
        print('  whoami        show the current user');
        print('  status        system status');
        print('  clear         clear the screen');
      },

      ls() {
        currentFolder().children.forEach(c => {
          print((c.type === 'folder' ? '<DIR>  ' : '       ') + c.name);
        });
      },

      cd(arg) {
        if (!arg) return print('C:\\' + cwd.join('\\'));
        if (arg === '..') {
          if (cwd.length) cwd.pop();
          return;
        }
        if (arg === '\\' || arg === '/') {
          cwd = [];
          return;
        }

        const target = findChild(currentFolder(), arg, 'folder');
        if (!target) return print('The system cannot find the path specified.', 'err');

        if (target.locked && !hasFlag('unlocked:' + target.name)) {
          return print('ACCESS DENIED. Open this folder from My Computer to enter the password.', 'err');
        }
        cwd.push(target.name);
      },

      read(arg) {
        if (!arg) return print('Usage: read FILENAME', 'err');
        const file = findChild(currentFolder(), arg, 'file');
        if (!file) return print('File not found: ' + arg, 'err');
        if (file.setsFlag) setFlag(file.setsFlag);
        (file.content || '').split('\n').forEach(line => print(line));
      },

      search(arg) {
        if (!arg) return print('Usage: search WORD', 'err');
        const word = arg.toLowerCase();
        let hits = 0;

        const walk = (node, path) => {
          (node.children || []).forEach(c => {
            if (c.type === 'folder') {
              // Locked folders stay hidden from search until unlocked
              if (c.locked && !hasFlag('unlocked:' + c.name)) return;
              walk(c, path + '\\' + c.name);
            } else if ((c.content || '').toLowerCase().includes(word)) {
              print(path + '\\' + c.name);
              hits++;
            }
          });
        };
        walk(root, 'C:');
        print(hits ? `${hits} match(es) found.` : 'No matches.');
      },

      whoami() {
        print('USER: UNKNOWN');
        print(hasFlag('admin') ? 'ACCESS LEVEL: ADMINISTRATOR' : 'ACCESS LEVEL: RESTRICTED');
        if (hasFlag('admin')) print('WARNING: SECOND USER DETECTED', 'err');
      },

      status() {
        print('SYSTEM STATUS: NOMINAL');
        if (gameState.stage >= 4) print('ECHO: I CAN SEE YOU.', 'err');
      },

      clear() {
        out.innerHTML = '';
      }
    };

    // ---------- run a line ----------
    const run = line => {
      print(promptEl.textContent + line);

      const [cmdRaw, ...rest] = line.trim().split(/\s+/);
      if (!cmdRaw) return;

      const cmd = cmdRaw.toLowerCase();
      const arg = rest.join(' ');

      if (commands[cmd]) {
        commands[cmd](arg);
      } else {
        print(`'${cmdRaw}' is not recognized as a command.`, 'err');
        playSound('error');
      }

      showPrompt();
    };

    // ---------- keyboard ----------
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        const line = input.value;
        if (line.trim()) history.push(line);
        historyIndex = history.length;
        input.value = '';
        run(line);
      } else if (e.key === 'ArrowUp' && history.length) {
        e.preventDefault();
        historyIndex = Math.max(0, historyIndex - 1);
        input.value = history[historyIndex];
      } else if (e.key === 'ArrowDown') {
        historyIndex = Math.min(history.length, historyIndex + 1);
        input.value = history[historyIndex] || '';
      }
    });

    // ---------- welcome ----------
    print('DESKTOP.exe COMMAND SHELL');
    print("Type 'help' for a list of commands.");
    print('');
    showPrompt();
  }
});