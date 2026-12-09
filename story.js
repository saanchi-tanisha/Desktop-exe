// ============================================================
// story.js: ALL story events live here
// ============================================================

// Stage only moves forward. Reading an old email later can't undo a stage.
function advanceStage(n) {
  if (gameState.stage < n) setStage(n);
}

// The vault opens only after BOTH the admin unlock AND the recording
function checkVault() {
  if (hasFlag('admin') && hasFlag('heard_recording') && !hasFlag('vault_open')) {
    setFlag('vault_open');
  }
}

// Adds a file to a top-level folder on the fake hard drive
async function addDocument(folderName, fileName, content) {
  const root = await loadData('files');
  const folder = root.children.find(c => c.name === folderName);
  if (folder && !folder.children.some(c => c.name === fileName)) {
    folder.children.push({ name: fileName, type: 'file', content: content });
  }
}

// Stage 4: the I_CAN_SEE_YOU.exe icon appears on the desktop
function revealEchoIcon() {
  if (document.getElementById('echo-icon')) return;

  const el = document.createElement('div');
  el.className = 'desktop-icon echo-icon';
  el.id = 'echo-icon';
  el.setAttribute('role', 'button');
  el.tabIndex = 0;
  el.innerHTML = '<img src="assets/icons/terminal.png" alt=""><span>I_CAN_SEE_YOU.exe</span>';

  el.addEventListener('click', e => {
    e.stopPropagation();
    document.querySelectorAll('.desktop-icon').forEach(i => i.classList.remove('selected'));
    el.classList.add('selected');
  });
  el.addEventListener('dblclick', () => openApp('echo'));
  el.addEventListener('keydown', e => { if (e.key === 'Enter') openApp('echo'); });

  document.getElementById('icons').appendChild(el);

  addDocument('Recycle Bin', 'YOU_SHOULD_NOT_BE_HERE.txt',
    'You opened the folder. ECHO has been waiting for you to find this.');
}
document.addEventListener('flagchange', e => {
  switch (e.detail) {

    case 'read_last_message':
      advanceStage(2);
      notify('Files have changed since your last session.');
      break;

    case 'read_system_message':
      notify('SYSTEM: Session restored.');
      break;

    case 'read_transcript':
      notify('TRANSCRIPT FOUND: Listen to recording_04 in the Music Player.');
      break;

    case 'read_access_log':
        notify('ACCESS LOG: UNKNOWN has been logged in since 1998.');
        break;
    

    case 'unlocked:hidden':
      setFlag('admin');
      notify('Hidden folder unlocked.');
      break;

    case 'admin':
      advanceStage(3);
      glitch(400);
      notify('WARNING: SECOND USER DETECTED');
      checkVault();
      break;

    case 'heard_recording':
      notify('Recording finished. Something in the archive has changed.');
      checkVault();
      break;

    case 'vault_open':
      notify('A dead website has come back online.');
      break;

    case 'echo_revealed':
      advanceStage(4);
      glitch(600);
      revealEchoIcon();
      notify('ECHO has noticed you.');
      break;
  }
});

// On reload, put back anything the story already unlocked
document.addEventListener('DOMContentLoaded', () => {
  if (hasFlag('echo_revealed')) revealEchoIcon();
});