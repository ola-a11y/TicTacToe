var btns = document.querySelector(".btns"),
    btn = document.querySelectorAll(".btns .btn"),
    chosse = document.querySelectorAll(".chosse"),
    o_turn = document.querySelector(".o-turn"),
    x_turn = document.querySelector(".x-turn"),
    showChange = document.querySelector(".showChange"),
    PlayAgain = document.querySelector(".PlayAgain"),
    start = document.querySelector(".start"),
    main = document.querySelector(".main"),
    winner = document.querySelector(".winner"),
    timer = document.querySelector(".timer"),
    winnerName = document.querySelector(".winnerName");

document.getElementById("x-count").textContent = "-1";
document.getElementById("o-count").textContent = "-1";

let changeTurn = false,
    hasWinner = false,
    turnTimer;

function startTimer(){
    clearTimeout(turnTimer);
    resetAnimation();
    turnTimer = setTimeout(() => {
        changeTurn = !changeTurn;
        updateTurnIndicator();
        startTimer();
    }, 4000);
}

function resetAnimation(){
    timer.style.animation = "none";
    timer.offsetHeight;
    timer.style.animation = "animate 4s linear forwards";
}

function updateTurnIndicator(){
    if(changeTurn){
        btns.classList.remove("x");
        btns.classList.add("o");
        timer.style.backgroundColor = "#a80d2a";
        showChange.style.left = window.innerWidth <= 500 ? "120px" : "155px";
        showChange.style.backgroundColor = "#a80d2a";
        o_turn.style.color = "#fff";
        x_turn.style.color = "#000";
    } else {
        btns.classList.remove("o");
        btns.classList.add("x");
        timer.style.backgroundColor = "#183153";
        showChange.style.left = "0";
        showChange.style.backgroundColor = "#183153";
        o_turn.style.color = "#000";
        x_turn.style.color = "#fff";
    }
}

window.addEventListener("resize", updateTurnIndicator);

chosse.forEach(chosseNOW => {
    chosseNOW.addEventListener('click', () => {
        changeTurn = chosseNOW.id !== "playerx";
        updateTurnIndicator();
        start.style.display = "none";
        main.style.display = "block";
        startTimer();
    });   
});

btn.forEach(btn => {
    btn.addEventListener('click', () => {
        if(btn.innerHTML === ""){
            btn.innerHTML = changeTurn ? "O" : "X";
            btn.style.backgroundColor = changeTurn ? "#a80d2a" : "#183153";
            btn.id = changeTurn ? "o" : "x";
            btn.style.pointerEvents = "none";
            changeTurn = !changeTurn;
            updateTurnIndicator();
            startTimer();
            wining();
            if(!hasWinner) drawfunc();
        }
    }); 
});

let winingCombinations = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]   
];

function wining(){
    for(let i = 0; i < winingCombinations.length; i++){
        let [a, b, c] = winingCombinations[i];
        if(btn[a].id === "" || btn[b].id === "" || btn[c].id === "") continue;
        
        if(btn[a].id === "x" && btn[b].id === "x" && btn[c].id === "x"){
            showWinner("X", "#183153");
            break;
        } else if(btn[a].id === "o" && btn[b].id === "o" && btn[c].id === "o"){
            showWinner("O", "#a80d2a");
            break;
        }
    }
}

function showWinner(player, color){
    winnerName.innerHTML = `Player <span class='winnerText'>${player}</span> Win The Game`;
    let winnerText = document.querySelector(".winnerText");
    winnerText.style.color = color;
    PlayAgain.style.backgroundColor = color;
    hasWinner = true;

    console.log(`🏆 استدعاء Count(${player}) لزيادة العداد`);
    Count(player);

    setTimeout(() => {
        main.style.display = 'none';
        winner.style.display = 'block';
    }, 300);
    clearTimeout(turnTimer);
}

function drawfunc() {
    if(!hasWinner && Array.from(btn).every(box => box.id !== '')){
        winnerName.innerHTML = "Match has been Drawn!";
        setTimeout(() => {
            main.style.display = 'none';
            winner.style.display = 'block';
        }, 300); 
        clearTimeout(turnTimer);
    }
}

function Count(player) {
    let counter = document.getElementById(`${player.toLowerCase()}-count`);
    if (counter) {
        let currentCount = parseInt(counter.textContent) || 0;
        counter.textContent = currentCount + 1;
        console.log(`تم تحديث عداد ${player} إلى: ${counter.textContent}`);
    } else {
        console.log(`❌ لم يتم العثور على العنصر ${player}-count`);
    }
}

function resetGame(){
    changeTurn = false;
    hasWinner = false;
    winnerName.innerHTML = '';
    btn.forEach(button => {
        button.innerHTML = "";
        button.id = "";
        button.style.backgroundColor = "";
        button.style.pointerEvents = "auto";
    });
    start.style.display = 'block';
    main.style.display = 'none';
    winner.style.display = 'none';
    updateTurnIndicator();
}

PlayAgain.addEventListener('click', resetGame);

document.addEventListener("DOMContentLoaded", function() {
    console.log("✅ تم تحميل الصفحة بالكامل!");

    let oCount = document.getElementById("o-count");
    let xCount = document.getElementById("x-count");

    console.log("🔍 البحث عن o-count:", oCount ? "تم العثور عليه ✅" : "❌ غير موجود!");
    console.log("🔍 البحث عن x-count:", xCount ? "تم العثور عليه ✅" : "❌ غير موجود!");

    if (!oCount || !xCount) {
        console.error("⚠️ تأكد أن عناصر العدادات `o-count` و `x-count` موجودة في `HTML` وليس هناك أخطاء في الـ `id`.");
    }
});

console.log(Count("X"), Count("O"));
