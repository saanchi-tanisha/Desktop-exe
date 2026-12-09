registerApp('mail', {
  title: 'Mail',
  width: 580,
  height: 380,

  async render(body) {
    const emails = await loadData('emails');

    body.innerHTML = `
      <div class="mail">
        <div class="mail-list"></div>
        <div class="mail-view"><p>Select an email to read it.</p></div>
      </div>`;

    const listEl = body.querySelector('.mail-list');
    const viewEl = body.querySelector('.mail-view');

    emails.forEach(mail => {
      const row = document.createElement('div');
      row.className = 'mail-row' + (mail.read ? '' : ' unread');
      row.textContent = `${mail.from}: ${mail.subject}`;

      row.addEventListener('click', () => {
        listEl.querySelectorAll('.mail-row').forEach(r => r.classList.remove('open'));
        row.classList.add('open');
        row.classList.remove('unread');
        mail.read = true;
        if (mail.setsFlag) setFlag(mail.setsFlag);

        viewEl.innerHTML = `
          <div class="mail-meta"></div>
          <div class="mail-body"></div>`;
        viewEl.querySelector('.mail-meta').textContent =
          `From: ${mail.from}\nSubject: ${mail.subject}\nDate: ${mail.date}`;
        viewEl.querySelector('.mail-body').textContent = mail.body;
      });

      listEl.appendChild(row);
    });
  }
});