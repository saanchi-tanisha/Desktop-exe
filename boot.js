// ============================================================
// boot.js: boot sequence and shutdown
// ============================================================

const BOOT_BASE = [
  'DESKTOP.exe',
  '',
  'INITIALIZING SYSTEM...',
  'LOADING USER PROFILE...',
  'CHECKING FILE SYSTEM...'
];

// The boot text changes depending on how the last session ended
function bootLines() {
  if (hasFlag('ending_loop')) {
    return [...BOOT_BASE, '', 'WELCOME BACK.', 'Last user: UNKNOWN', 'Last login: 0 seconds ago.', '', 'Click anywhere to enter the desktop.'];
  }
  if (hasFlag('ending_escape')) {
    return [...BOOT_BASE, '', 'Last session ended normally.', 'Nothing has been deleted.', '', 'Click anywhere to enter the desktop.'];
  }
  return [...BOOT_BASE, 'WARNING: UNKNOWN FILES DETECTED', '', 'Welcome back.', 'Your last session ended unexpectedly.', '', 'Click anywhere to enter the desktop.'];
}

function runBoot() {
  const screen = document.getElementById('boot');
  const text = document.getElementById('boot-text');
  const lines = bootLines();

  let started = false;   // true after the first click or key
  let typed = false;     // true when every line has been typed
  let i = 0;

  text.textContent = 'DESKTOP.exe\n\nPress any key or click to start...';

  const typeNext = () => {
    if (i < lines.length) {
      text.textContent += lines[i] + '\n';
      i++;
      setTimeout(typeNext, 350);
    } else {
      typed = true;
    }
  };

  // First interaction: browsers only allow sound after a user action
  const start = () => {
    started = true;
    text.textContent = '';
    playSound('startup');
    typeNext();
  };

  // Second interaction, after the text has finished: enter the desktop
  const finish = () => {
    screen.classList.add('hidden');
    screen.removeEventListener('click', onInteract);
    document.removeEventListener('keydown', onInteract);
    notify('You have 1 new message.');
  };

  const onInteract = () => {
    if (!started) start();
    else if (typed) finish();
  };

  screen.addEventListener('click', onInteract);
  document.addEventListener('keydown', onInteract);
}

// Shutdown: save, show the message, then click to restart
function shutDown() {
  saveGame();
  document.body.innerHTML = `
    <pre class="off-screen">IT IS NOW SAFE TO TURN OFF YOUR COMPUTER.

(click to restart)</pre>`;
  // Wait before adding the listener, so the click that caused shutdown can't trigger a reload
  setTimeout(() => {
    document.body.addEventListener('click', () => location.reload());
  }, 500);
}

document.addEventListener('DOMContentLoaded', runBoot);