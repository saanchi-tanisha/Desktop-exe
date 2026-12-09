const BOOT_LINES = [
  'DESKTOP.exe',
  '',
  'INITIALIZING SYSTEM...',
  'LOADING USER PROFILE...',
  'CHECKING FILE SYSTEM...',
  'WARNING: UNKNOWN FILES DETECTED',
  '',
  'Welcome back.',
  'Your last session ended unexpectedly.',
  '',
  'Press any key or click to start...'
];

function runBoot() {
  const screen = document.getElementById('boot');
  const text = document.getElementById('boot-text');
  let i = 0;
  playSound('startup');

  const typeNext = () => {
    if (i < BOOT_LINES.length) {
      text.textContent += BOOT_LINES[i] + '\n';
      i++;
      setTimeout(typeNext, 350);
    }
  };
  typeNext();

  const finish = () => {
    if (i < BOOT_LINES.length) return;       // ignore clicks until typing finishes
    screen.classList.add('hidden');
    screen.removeEventListener('click', finish);
    document.removeEventListener('keydown', finish);
    notify('You have 1 new message.');
  };

  screen.addEventListener('click', finish);
  document.addEventListener('keydown', finish);
}

// Shutdown: save, show the message, and click to restart
function shutDown() {
  saveGame();
  document.body.innerHTML = `
    <pre class="off-screen">IT IS NOW SAFE TO TURN OFF YOUR COMPUTER.

(click to restart)</pre>`;
  document.body.addEventListener('click', () => location.reload());
}

document.addEventListener('DOMContentLoaded', runBoot);