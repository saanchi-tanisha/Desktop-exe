registerApp('music', {
  title: 'Music Player',
  width: 360,
  height: 180,

  render(body) {
    body.innerHTML = `
      <div class="music">
        <div class="music-track">recording_04.wav</div>
        <div class="music-controls">
          <button class="mu-play">Play</button>
          <button class="mu-stop">Stop</button>
          <span class="mu-status"></span>
        </div>
      </div>`;

    const status = body.querySelector('.mu-status');
    const audio = new Audio('sounds/recording_04.mp3');
    body.audio = audio;   // stored so onClose can stop it

    audio.addEventListener('error', () => {
      status.textContent = 'Missing file: sounds/recording_04.mp3';
    });

    body.querySelector('.mu-play').addEventListener('click', () => {
      audio.play().catch(() => { status.textContent = 'Could not play audio.'; });
    });
    body.querySelector('.mu-stop').addEventListener('click', () => {
      audio.pause();
      audio.currentTime = 0;
    });
  },

  onClose(body) {
    if (body.audio) body.audio.pause();
  }
});