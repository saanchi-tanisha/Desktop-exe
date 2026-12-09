// ============================================================
// apps/echo.js: I_CAN_SEE_YOU.exe, the three endings
// ============================================================

registerApp('echo', {
  title: 'I_CAN_SEE_YOU.exe',
  width: 460,
  height: 280,

  render(body) {
    body.innerHTML = `
      <div class="echo">
        <p>ECHO has finished learning. It is waiting for you to decide what happens next.</p>
        <button class="echo-btn" data-end="escape">Shut the machine down</button>
        <button class="echo-btn" data-end="successor">Continue the previous owner's work</button>
        <button class="echo-btn" data-end="loop">Return to the login screen</button>
        <p class="echo-out"></p>
      </div>`;

    const out = body.querySelector('.echo-out');
    const buttons = [...body.querySelectorAll('.echo-btn')];
    const alreadyChosen = hasFlag('ending_escape') || hasFlag('ending_successor') || hasFlag('ending_loop');

    if (alreadyChosen) {
      buttons.forEach(b => { b.disabled = true; });
      out.textContent = 'You have already made your choice.';
      return;
    }

    const endings = {
      escape() {
        setFlag('ending_escape');
        out.textContent = 'THE ESCAPE.\n\nYou shut the machine down. The screen goes dark. For a moment the fan keeps spinning, then it stops too.';
        setTimeout(shutDown, 4000);
      },
      successor() {
        setFlag('ending_successor');
        addDocument('Documents', 'next_test.txt',
          'PROJECT ECHO: PHASE 4\n\nThe previous owner stopped. You have not.\nFirst task: read every file on this computer.');
        out.textContent = 'THE SUCCESSOR.\n\nYou open the project plan and keep going. A new file appears in Documents: next_test.txt.\n\nECHO is quiet now. It is waiting for your next move.';
      },
      loop() {
        setFlag('ending_loop');
        out.textContent = 'THE LOOP.\n\nThe desktop folds in on itself. The login screen returns.';
        setTimeout(() => location.reload(), 4000);
      }
    };

    buttons.forEach(b => {
      b.addEventListener('click', () => {
        buttons.forEach(x => { x.disabled = true; });
        endings[b.dataset.end]();
      });
    });
  }
});