registerApp('browser',{
    title:'Browser',
    width:620,
    height:400,

    async reader(body){
        const sites=await loadData('websites');

        body.innerHtml=`
        <div class="browser">
            <div class="br-bar">
                <span>Address:</span>
                <input class="br-url" type="text" spellcheck="false">
                <button class="br-go">Go</button>
            </div>
            <div class="br-page"><p>Enter a web address.</p></div>
        </div>`;

        const urlInput=body.querySelector('.br-url');
        const page=body.querySelector('.br-page');

        function go(){
            const url=urlInput.value.trim().toLowerCase().replace(/^https?:\/\//,'');
            const site=sites.find(s=> s.url===url);
            page.innerHtml=site?site.html:'<h2>THIS WEBSITE IS NO LONGER AVAILABLE.</h2>';
        }
        body.querySelector('.br-go').addEventListener('click',go);
        urlInput.addEventListener('keydown',e=>{if(e.key==='Enter')go();});
        urlInput.focus();
    }
});

registerApp('browser',{
    title:'Browser',
    width:620,
    height:400,

    async reader(body){
        const sites=await loadData('websites');

        body.innerHtml=`
            <div class="browser">
                <div class="br-bar">
                    <span>Address:</span>
                    <input class="br-url" type="text" spellcheck="false">
                     <button class="br-go">Go</button>
                </div>
                <div class="br-page"><p>Enter a web address.</p></div>
            </div>`;

        const urlInput=body.querySelector('.br-url');
        const page=body.querySelector('.br-page');

        function go(){
            const url=urlInput.value.trim().toLowerCase().replace(/^https?:\/\//, '');
            const site=sites.find(s=>s.url===url);
            let html = site ? site.html : '<h2>THIS WEBSITE IS NO LONGER AVAILABLE.</h2>';
            if (site && site.revealFlag && hasFlag(site.revealFlag)) {
                html = site.revealedHtml;
            }
            page.innerHTML = html;
        }

        body.querySelector('.br-go').addEventListener('click',go);
        urlInput.addEventListener('keydown',e=>{if(e.key==='Enter')go();});
        urlInput.focus();
    }
});