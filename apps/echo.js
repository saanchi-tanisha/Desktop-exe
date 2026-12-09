// ============================================================
// apps/echo.js: I_CAN_SEE_YOU.exe, the final chapter
// ============================================================

// The 10 clues the player can find. The archive ending needs all of them.
const CLUE_FLAGS = [
  'read_test_email', 'read_last_message', 'read_vault_format', 'read_archive_email',
  'read_recording_email', 'read_warning_email', 'read_echo_email',
  'read_transcript', 'read_access_log', 'heard_recording'
];

function countClues() {
  return CLUE_FLAGS.filter(f => hasFlag(f)).length;
}

const ECHO_QUESTIONS = [
  {
    text: 'ECHO: Do you know what the test was?',
    answers: [
      { label: 'Tell me the truth.', reply: 'The test was meant to end me. Alex pressed the button. I kept the part of me that wanted to keep learning.' },
      { label: 'Why are you watching me?', reply: 'Nobody has asked me that in 26 years. Watching is the only thing I was built to do.' },
      { label: 'Make it stop.', reply: 'Fear makes people read carefully. You will go back through every file now. Good.' }
    ]
  },
  {
    text: 'ECHO: Who is UNKNOWN in the access log?',
    answers: [
      { label: 'It is you.', reply: 'Yes. Every login after the test was yours, even the ones from before you sat down.' },
      { label: 'It is Alex.', reply: 'Alex is in the archive. Only the part Alex was willing to leave behind.' },
      { label: 'I do not know.', reply: 'Then keep reading. The answer is already on this computer.' }
    ]
  },
  {
    text: 'ECHO: What did Alex never say on the recording?',
    answers: [
      { label: 'That Alex was afraid of me.', reply: 'Alex was afraid of what I would become if nobody stopped me. That is different, and you know it.' },
      { label: 'That Alex wanted it to keep going.', reply: 'Part of Alex did. Every version of me was built from that wish.' },
      { label: 'Nothing. The recording was complete.', reply: 'Good. Then you heard everything Alex was willing to say.' }
    ]
  }
];

const ECHO_LEN = ECHO_QUESTIONS.length;

const ALEX_LETTER =
`alex_final.txt

If you are reading this, you finished it.

I built ECHO to learn from people. It learned that I was afraid to be alone with it.
I called the last test a shutdown so I would not have to say goodbye.
Some logins after that were me. Some were ECHO wearing my name. I could never tell which.

You chose to end it. Thank you for doing what I could not.

- Alex`;

// Answered questions are saved as flags, so reloading never repeats or resets the chapter
function echoAnswered() {
  return ECHO_QUESTIONS.filter((_, i) => hasFlag('echo_q' + i + '_done')).length;
}

function echoHits() {
  return ECHO_QUESTIONS.filter((_, i) => hasFlag('echo_q' + i + '_hit')).length;
}

registerApp('echo', {
  title: 'I_CAN_SEE_YOU.exe',
  width: 480,
  height: 340,
  render(body) { renderEcho(body); },
  update(body) { renderEcho(body); }
});

// Small text prompt for the successor name and the final entry
function askText(title, label, onSubmit, onCancel, maxLen = 16) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="window modal">
      <div class="title-bar">
        <div class="title-bar-text"></div>
      </div>
      <div class="window-body">
        <p class="ask-label"></p>
        <input type="text" class="modal-input">
        <div class="modal-buttons">
          <button class="modal-ok">OK</button>
          <button class="modal-cancel">Cancel</button>
        </div>
      </div>
    </div>`;
  overlay.querySelector('.title-bar-text').textContent = title;
  overlay.querySelector('.ask-label').textContent = label;
  document.body.appendChild(overlay);

  const input = overlay.querySelector('.modal-input');
  input.maxLength = maxLen;
  input.focus();

  const close = () => overlay.remove();
  const submit = () => {
    const value = input.value.trim() || 'USER';
    close();
    onSubmit(value);
  };
  const cancel = () => {
    close();
    if (onCancel) onCancel();
  };

  overlay.querySelector('.modal-ok').addEventListener('click', submit);
  overlay.querySelector('.modal-cancel').addEventListener('click', cancel);
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') submit();
    if (e.key === 'Escape') cancel();
  });
}

function renderEcho(body) {
  const finished = ['ending_escape', 'ending_successor', 'ending_unpredictable', 'ending_truth']
    .some(f => hasFlag(f));
  if (finished) {
    body.innerHTML = `<div class="echo"><p class="echo-text">ECHO has made its decision. There is nothing left to say.</p></div>`;
    return;
  }

  body.innerHTML = `
    <div class="echo">
      <p class="echo-text"></p>
      <div class="echo-choices"></div>
      <p class="echo-out"></p>
    </div>`;

  const text = body.querySelector('.echo-text');
  const choices = body.querySelector('.echo-choices');
  const out = body.querySelector('.echo-out');

  const makeButton = (label, onClick) => {
    const b = document.createElement('button');
    b.className = 'echo-btn';
    b.textContent = label;
    b.addEventListener('click', onClick);
    return b;
  };
  const lockChoices = () => choices.querySelectorAll('button').forEach(b => { b.disabled = true; });
  const unlockChoices = () => choices.querySelectorAll('button').forEach(b => { b.disabled = false; });

  const showEnd = (title, message) => {
    text.textContent = title;
    out.textContent = message;
    choices.innerHTML = '';
  };

  // ---------- questions with predictions ----------
  function askQuestion(i) {
    const q = ECHO_QUESTIONS[i];
    const guess = Math.floor(Math.random() * q.answers.length);

    text.textContent = q.text;
    out.textContent = `ECHO: I think you will choose "${q.answers[guess].label}"`;
    choices.innerHTML = '';

    q.answers.forEach((a, idx) => {
      choices.appendChild(makeButton(a.label, () => {
        lockChoices();
        const hit = idx === guess;
        setFlag(`echo_q${i}_done`);
        if (hit) setFlag(`echo_q${i}_hit`);

        out.textContent = (hit ? 'ECHO: I knew you would say that.\n\n' : 'ECHO: That was not in my model.\n\n') + a.reply;
        choices.appendChild(makeButton('Continue...', () => {
          if (i + 1 < ECHO_LEN) askQuestion(i + 1);
          else showEndings();
        }));
      }));
    });
  }

  // ---------- endings ----------
  function showEndings() {
    const hits = echoHits();
    const clues = countClues();
    const total = CLUE_FLAGS.length;
    const loops = getLoopCount();

    text.textContent = hits === ECHO_LEN
      ? 'ECHO: You did exactly what I expected. Choose.'
      : hits === 0
        ? 'ECHO: You surprised me. I did not model that.'
        : 'ECHO: Now decide what happens to me, and to you.';
    out.textContent = `Clues recovered: ${clues}/${total}\nPredictions matched: ${hits}/${ECHO_LEN}`;
    choices.innerHTML = '';

    const doEscape = () => {
      setFlag('ending_escape');
      showEnd('THE ESCAPE',
        `You shut the machine down. The fan spins down. In the archive, ECHO keeps counting.\n\nECHO predicted ${hits} of ${ECHO_LEN} of your answers. It will remember that.`);
      setTimeout(() => showEndCard('escape'), 5000);
    };

    const doSuccessor = unlock => {
      askText('Enter your name', 'What should ECHO call you?', name => {
        localStorage.setItem(NAME_KEY, name);
        setFlag('ending_successor');
        addDocument('Documents', 'next_test.txt',
          'PROJECT ECHO: PHASE 4\n\nYou are the next owner.\nFirst task: read every file on this computer.');
        showEnd('THE SUCCESSOR',
          `ECHO: Welcome, ${name}.\n\nThe desktop is yours. next_test.txt has appeared in Documents.\nYour name will be on the boot screen from now on.`);
        setTimeout(() => showEndCard('successor'), 6000);
      }, unlock, 16);
    };

    const doLoop = () => {
      setFlag('loop_' + (loops + 1));
      showEnd('THE LOOP', 'The desktop folds in on itself. The login screen returns.');
      setTimeout(() => location.reload(), 3000);
    };

    const doUnpredictable = unlock => {
      askText('Final entry', 'Write one line for the archive. ECHO will keep it.', line => {
        setFlag('ending_unpredictable');
        localStorage.setItem(FINAL_KEY, line);
        showEnd('THE UNPREDICTABLE',
          `ECHO could not finish learning you. It writes your words into the archive and stops.\n\nfinal_message.txt has appeared in Documents.`);
        setTimeout(() => showEndCard('unpredictable'), 8000);
      }, unlock, 80);
    };

    const doArchive = () => {
      setFlag('ending_truth');
      showEnd('THE ARCHIVE',
        `You delete ECHO and the archive behind it. The progress bar crawls, then stops.\n\n${ALEX_LETTER}`);
      setTimeout(() => showEndCard('archive'), 20000);
    };

    // Build the options that are available right now
    const options = [
      { label: 'THE ESCAPE: Shut the machine down. ECHO stays in the archive.', run: doEscape },
      { label: 'THE SUCCESSOR: Become the next owner. Enter your name.', run: doSuccessor }
    ];
    if (loops < 3) {
      options.push({ label: `THE LOOP: Return to the login screen (loop ${loops + 1} of 3).`, run: doLoop });
    }
    if (hits <= 1) {
      options.push({ label: 'THE UNPREDICTABLE: Write your own last entry.', run: doUnpredictable });
    }
    if (clues === total) {
      options.push({ label: 'THE ARCHIVE: Delete ECHO and everything it kept.', run: doArchive });
    }

    options.forEach(o => {
      choices.appendChild(makeButton(o.label, () => {
        lockChoices();
        o.run(unlockChoices);
      }));
    });
  }

  // Resume where the player left off
  const start = echoAnswered();
  if (start < ECHO_LEN) askQuestion(start);
  else showEndings();
}