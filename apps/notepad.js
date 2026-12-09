
function showNotepadText(body, options) {
  body.innerHTML = `<textarea class="np-text" readonly></textarea>`;
  body.querySelector('.np-text').value = options.content || '';
}

registerApp('notepad', {
  title: 'Notepad',
  width: 460,
  height: 300,
  render(body, options = {}) {
    showNotepadText(body, options);
  },
  update(body, options = {}) {
    showNotepadText(body, options);   
  }
});