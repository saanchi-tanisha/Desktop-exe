const NOTES_KEY='desktop-exe-notes';

registerApp('notes',{
    title:'Notes',
    width:380,
    height:300,

    render(body){
        body.innerHTML=`<textarea class="notes-area" placeholder="Write your clues here...."></textarea>`;
        const area=body.querySelector('.notes-area');
        area.value=localStorage.getItem(NOTES_KEY)||'';
        area.addEventListener('input',()=>localStorage.setItem(NOTES_KEY,area.value));
    }
});