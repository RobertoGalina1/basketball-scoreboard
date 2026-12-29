let scoreHome=0
let scoreAway=0
document.getElementById("score-home").textContent = scoreHome
document.getElementById("score-away").textContent = scoreAway

function plus1home() {
    scoreHome += 1
    document.getElementById("score-home").textContent = scoreHome
}

function plus2home() {
    scoreHome += 2
    document.getElementById("score-home").textContent = scoreHome
}

function plus3home() {
    scoreHome += 3
    document.getElementById("score-home").textContent = scoreHome
}


function plus1away() {
    scoreAway += 1
    document.getElementById("score-away").textContent = scoreAway
}

function plus2away() {
    scoreAway += 2
    document.getElementById("score-away").textContent = scoreAway
}

function plus3away() {
    scoreAway += 3
    document.getElementById("score-away").textContent = scoreAway


}
function restart(){
    scoreHome = 0
    scoreAway = 0
    document.getElementById("score-home").textContent = scoreHome
    document.getElementById("score-away").textContent = scoreAway


}