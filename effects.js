// ============================================================
// effects.js: sound, notifications, glitches, corruption stages
// ============================================================

function playSound(name) {
  const audio = new Audio(`sounds/${name}.mp3`);
  audio.volume = 0.5;
  audio.play().catch(err => {
    console.warn(`Sound "${name}" did not play:`, err.message);
  });
}

function notify(message) {
  let stack = document.getElementById('toast-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.id = 'toast-stack';
    document.body.appendChild(stack);
  }

  // Keep at most 4 toasts so they never cover the whole screen
  while (stack.children.length >= 4) {
    stack.firstElementChild.remove();
  }

  const box = document.createElement('div');
  box.className = 'toast';
  box.textContent = message;
  stack.appendChild(box);

  playSound('notification');
  setTimeout(() => box.remove(), 4000);
}

function glitch(duration = 300) {
  document.body.classList.add('glitch');
  playSound('glitch');
  setTimeout(() => document.body.classList.remove('glitch'), duration);
}

// Stage 1 = normal, 2 = suspicious, 3 = corrupted, 4 = ECHO
function setStage(stage, save = true) {
  gameState.stage = stage;
  document.body.dataset.stage = stage;
  if (save) saveGame();
}

document.addEventListener('DOMContentLoaded', () => {
  setStage(gameState.stage, false);   // re-apply the saved stage on load
});

// Click sound for every button and desktop icon
document.addEventListener('click', e => {
  if (e.target.closest('button, .desktop-icon, .ex-item, .mail-row, .start-item')) {
    playSound('click');
  }
});