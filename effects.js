function playSound(name){
    const audio=new Audio(`sounds/${name}.mp3`);
    audio.volume=0.5;
    audio.play().catch(()=>{});
}

function notify(message){
    const box=document.createElement('div');
    box.className='toast';
    box.textContent=message;
    document.body.appendChild(box);
    playSound('notification');
    setTimeout(()=>box.remove(),4000);
}

function glitch(duration=300){
    document.body.classList.add('glitch');
    playSound('glitch');
    setTimeout(()=>document.body.classList.remove('glitch'),duration);
}

function setStage(stage,save=true){
    gameState=stage;
    document.body.dataset.stage=stage;
    if(save) saveGame();
}

document.addEventListener('DOMContentLoaded',()=>{
    setStage(gameState.stage,false);
});