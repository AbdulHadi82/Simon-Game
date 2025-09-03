let gameSeq = [];
let playerSeq = [];
let btns = ["red", "yellow", "green", "purple"];
let highNum;
let scores = [1, 1];

let started = false;
let level = 0;
let h2 = document.querySelector("h2");
let h3 = document.querySelector("h3");
let body = document.querySelector("body");

document.addEventListener("keypress", function () {
  if (started == false) {
    console.log("Game started");
    started = true;
  }
  levelUp();
});

let btnFlash = function (btn) {
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
  }, 250);
};

let levelUp = function () {
  level++;
  playerSeq = [];
  h2.innerText = `Level ${level}`;
  let randIdx = Math.floor(Math.random() * 3);
  let randColor = btns[randIdx];
  let randBtn = document.querySelector(`.${randColor}`);
  gameSeq.push(randColor);
  console.log(gameSeq);

  btnFlash(randBtn);
};

let check = function (idx) {
  if (playerSeq[idx] === gameSeq[idx]) {
    if (playerSeq.length == gameSeq.length) {
      setTimeout(levelUp, 1000);
      // console.log("going well");
    }
  } else {
    h2.innerHTML = `Game over! Your Score is:<b>${level}</b><br>Press key to start again`;
    body.style.backgroundColor = "red";
    setTimeout(() => {
      body.style.backgroundColor = "white";
    }, 100);
    reset();
  }
};

let btnPress = function () {
  let btn = this;
  btnFlash(btn);

  userColor = btn.getAttribute("id");
  playerSeq.push(userColor);
  console.log(`playerSeq is ${playerSeq}`);

  check(playerSeq.length - 1);
};
let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
  btn.addEventListener("click", btnPress);
}

let reset = function () {
  scores.push(level);
  h3.innerHTML = `Your High Score is:${Math.max(...scores)}`;
  started = false;
  playerSeq = [];
  gameSeq = [];
  level = 0;
};

let highReset = document.querySelector(".resetS");
highReset.addEventListener("click", () => {
  h3.innerText = "Play For High Score";
  scores = [];
});
