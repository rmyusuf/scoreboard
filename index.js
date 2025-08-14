let scoreHome = document.getElementById("score-home");
let scoreGuest = document.getElementById("score-guest");

function addOneHome() {
  scoreHome.textContent = parseInt(scoreHome.textContent) + 1;
}

function addTwoHome() {
  scoreHome.textContent = parseInt(scoreHome.textContent) + 2;
}

function addThreeHome() {
  scoreHome.textContent = parseInt(scoreHome.textContent) + 3;
}

function addOneGuest() {
  scoreGuest.textContent = parseInt(scoreGuest.textContent) + 1;
}

function addTwoGuest() {
  scoreGuest.textContent = parseInt(scoreGuest.textContent) + 2;
}

function addThreeGuest() {
  scoreGuest.textContent = parseInt(scoreGuest.textContent) + 3;
}

