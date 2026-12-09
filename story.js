document.addEventListener('flagchange', e => {
  switch (e.detail) {

    case 'read_last_message':
      setStage(2);
      notify('Files have changed since your last session.');
      break;

    case 'read_system_message':
      notify('SYSTEM: Session restored.');
      break;

    case 'unlocked:hidden':
      setFlag('admin');
      notify('Hidden folder unlocked.');
      break;

    case 'admin':
      setStage(3);
      glitch(400);
      notify('WARNING: SECOND USER DETECTED');
      break;

    case 'vault_open':
      notify('A dead website has come back online.');
      break;
  }
});