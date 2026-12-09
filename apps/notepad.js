// ============================================================
// apps/notepad.js: text viewer, and image viewer for photos
// ============================================================

function showNotepad(body, options = {}) {
  if (options.image) {
    body.innerHTML = `
      <div class="np-image">
        <img src="${options.image}" alt="${options.name || ''}">
        <p class="np-caption"></p>
      </div>`;
    body.querySelector('.np-caption').textContent = options.content || '';

    // If the photo file is missing, show a message instead of a broken image
    body.querySelector('img').addEventListener('error', () => {
      body.querySelector('.np-image').innerHTML =
        `<p class="np-caption">Missing image: ${options.image}</p>
         <p class="np-caption">${options.content || ''}</p>`;
    });
  } else {
    body.innerHTML = `<textarea class="np-text" readonly></textarea>`;
    body.querySelector('.np-text').value = options.content || '';
  }
}

registerApp('notepad', {
  title: 'Notepad',
  width: 460,
  height: 300,
  render(body, options = {}) {
    showNotepad(body, options);
  },
  update(body, options = {}) {
    showNotepad(body, options);
  }
});