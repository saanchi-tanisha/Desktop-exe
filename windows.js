registerApp('browser', {
  title: 'Browser',
  width: 620,
  height: 400,

  async render(body) {
    const sites = await loadData('websites');

    body.innerHTML = `
      <div class="browser">
        <div class="br-bar">
          <span>Address:</span>
          <input class="br-url" type="text" spellcheck="false">
          <button class="br-go">Go</button>
        </div>
        <div class="br-page"><p>Enter a web address.</p></div>
      </div>`;

    const urlInput = body.querySelector('.br-url');
    const page = body.querySelector('.br-page');

    function go() {
      const url = urlInput.value.trim().toLowerCase().replace(/^https?:\/\//, '');
      const site = sites.find(s => s.url === url);
      page.innerHTML = site ? site.html : '<h2>THIS WEBSITE IS NO LONGER AVAILABLE.</h2>';
      
    }

    body.querySelector('.br-go').addEventListener('click', go);
    urlInput.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
    urlInput.focus();
  }
});

function askPassword(expected,onSuccess){
    const overlay=document.createElement('div');
    overlay.className='modal-overlay';
    overlay.innerHTML=`
        <div class="window modal">
            <div class="title-bar">
                <div class="title-bar-text">Enter Password</div>
                <div class="title-bar-controls">
                    <button class="modal-x" aria-label="Close"></button>
                </div>
            </div>
            <div class="window-body">
                <p>This folder is protected.Enter the password:</p>
                <input type="password" class="modal-input">
                <p class="modal-error"></p>
                <div class="modal-buttons">
                    <button class="modal-ok">OK</button>
                    <button class="modal-cancel">Cancel</button>
                </div>
            </div>
        </div>`;
    document.body.appendChild(overlay);

    const input=overlay.querySelector('.modal-input');
    const err=overlay.querySelector('.modal-error');
    input.focus();

    const close=()=>overlay.remove();
    const submit=()=>{
        if(input.value.trim().toUpperCase()===expected.toUpperCase()){
            close();
            onSuccess();
        }else{
            err.textContent='Incorrect password.';
            input.ariaSelected();
        } 
    };
    overlay.querySelector('.modal-ok').addEventListener('click',submit);
    overlay.querySelector('.modal-cancel').addEventListener('click',close);
    overlay.querySelector('.modal-x').addEventListener('click',close);
    input.addEventListener('keydown',e=>{
        if(e.key==='Enter')submit();
        if(e.key==='Escape')close();
    });
}