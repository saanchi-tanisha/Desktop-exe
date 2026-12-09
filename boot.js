// ============================================================
// boot.js: boot sequence, endings, and shutdown
// ============================================================

const BOOT_BASE = [
  'DESKTOP.exe',
  '',
  'INITIALIZING SYSTEM...',
  'LOADING USER PROFILE...',
  'CHECKING FILE SYSTEM...'
];

const NAME_KEY = 'desktop-exe-name';
const FINAL_KEY = 'desktop-exe-final';

// How many times the LOOP ending has been used (0 to 3)
function getLoopCount() {
  return [1, 2, 3].filter(n => hasFlag('loop_' + n)).length;
}

// The boot text depends on how the last session ended
function bootLines() {
  const name = localStorage.getItem(NAME_KEY) || 'USER';
  const loops = getLoopCount();
  const lines = [...BOOT_BASE, ''];

  if (hasFlag('ending_truth')) {
    lines.push('PROJECT ECHO: ARCHIVE CLOSED.', 'Thank you, Alex.', 'Nothing is left to find.');
  } else if (hasFlag('ending_unpredictable')) {
    lines.push('ECHO could not predict you.', 'Your last entry is saved in Documents.', 'The archive is quiet. For now.');
  } else if (hasFlag('ending_successor')) {
    lines.push(`Welcome back, ${name}.`, `Last user: ${name}.`, 'The previous owner is still in the archive.');
  } else if (hasFlag('ending_escape')) {
    lines.push('Last session ended normally.', 'Nothing has been deleted.');
  } else if (loops > 0) {
    lines.push(
      'WELCOME BACK.',
      'Last user: UNKNOWN',
      loops === 1 ? 'Last login: a few seconds ago.' : `Last login: ${loops} loops ago.`
    );
    if (loops >= 3) lines.push('You have been here before. Every time.');
  } else {
    lines.push('WARNING: UNKNOWN FILES DETECTED', '', 'Welcome back.', 'Your last session ended unexpectedly.');
  }

  if (!hasFlag('ending_truth')) {
    lines.push(`Clues recovered: ${countClues()}/${CLUE_FLAGS.length}`);
  }
  lines.push('', 'Click anywhere to enter the desktop.');
  return lines;
}

// Recreate the files endings produce. The file cache is lost on reload,
// so this runs on every boot. addDocument skips files that already exist.
async function applyEndingFiles() {
  if (hasFlag('ending_escape')) {
    await addDocument('Recycle Bin', 'ECHO_copy.sys',
      `ECHO was not deleted. A copy was written to this folder at shutdown.\n\nIt predicted ${echoHits()} of ${ECHO_LEN} of your answers.\nIt is still learning.`);
  }
  if (hasFlag('ending_successor')) {
    await addDocument('Documents', 'next_test.txt',
      'PROJECT ECHO: PHASE 4\n\nYou are the next owner.\nFirst task: read every file on this computer.');
  }
  if (hasFlag('ending_unpredictable')) {
    await addDocument('Documents', 'final_message.txt',
      `FINAL ENTRY\n\n${localStorage.getItem(FINAL_KEY) || ''}`);
  }
  if (hasFlag('ending_truth')) {
    await addDocument('Documents', 'alex_final.txt', ALEX_LETTER);
  }
  if (getLoopCount() >= 3) {
    await addDocument('Documents', 'you_again.txt',
      'You have been here before.\nEvery time you come back, I remember more of you.');
  }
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

document.addEventListener('DOMContentLoaded', () => {
  applyEndingFiles();
  runBoot();
});