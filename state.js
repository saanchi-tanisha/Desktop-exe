const SAVE_KEY='desktop-exe-save';

const gameState={
    flags:{},
    stage:1
};

function setFlag(name){
    if(gameState.flags[name])return;
    gameState.flags[name]=true;
    saveGame();
    document.dispatchEvent(new CustomEvent('flagchange',{detail:name}));
}

function hasFlag(name){
    return !!gameState.flags[name];
}

function saveGame(){
    localStorage.setItem(SAVE_KEY,JSON.stringify(gameState));
}
function loadGame(){
    const raw=localStorage.getItem(SAVE_KEY);
    if(raw){
        const saved=JSON.parse(raw);
        gameState.flags=saved.flags||{};
        gameState.stage=saved.stage||1;
    }
}

// Wipe all progress and start a new game
function resetGame() {
  localStorage.removeItem(SAVE_KEY);
  localStorage.removeItem('desktop-exe-name');
  localStorage.removeItem('desktop-exe-final');
  location.reload();
}