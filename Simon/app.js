let level = 0;
let count = 0;
let gameSeq = [];
let userSeq = [];
let colors = ['red', 'green', 'yellow', 'blue'];
let isOn = false;

let startBtn = document.querySelector('#start-btn');
let scoreDisplay = document.querySelector('#score-display');
startBtn.addEventListener('click', function () {
  if (!isOn) {
    isOn = true;
    startBtn.textContent = 'Stop';
    setTimeout(() => {
      gamePlay();
    }, 1000);
  } else {
    stop();
  }
});


let gameBtns = document.querySelectorAll('.game-btn');
for (let i = 0; i < gameBtns.length; i++) {
  gameBtns[i].addEventListener('click', function () {
    if (isOn) {
      userPlay(gameBtns[i]);
      displayResult();
    }
  });
}

function gameFlash(btn, color) {
  if (color === 'red') {
    btn.classList.add('flash-red');
    setTimeout(() => {
      btn.classList.remove('flash-red');
    }, 500);
  } else if (color === 'green') {
    btn.classList.add('flash-green');
    setTimeout(() => {
      btn.classList.remove('flash-green');
    }, 500);
  } else if (color === 'yellow') {
    btn.classList.add('flash-yellow');
    setTimeout(() => {
      btn.classList.remove('flash-yellow');
    }, 500);
  } else {
    btn.classList.add('flash-blue');
    setTimeout(() => {
      btn.classList.remove('flash-blue');
    }, 500);
  }
}

function gamePlay() {
  count = 0;
  scoreDisplay.textContent = `Level ${++level}`;
  scoreDisplay.style.backgroundColorolor = 'green';
  setTimeout(() => {
    scoreDisplay.style.backgroundColor = 'lightgoldenrodyellow';
  }, 500);

  let random = Math.floor(Math.random() * colors.length);
  let color = colors[random];
  let btn = document.querySelector(`#${color}`);
  gameFlash(btn, color);

  gameSeq.push(color);
  userSeq = [];
}

function userPlay(btn) {
  if (count <= level) {
    let btnColor = btn.getAttribute('id');
    userSeq.push(btnColor);
    if (userSeq[count] === gameSeq[count]) {
      count++;
    } else {
      stop();
      document.body.style.backgroundColor = 'red';
      setTimeout(() => {
        document.body.style.backgroundColor = 'lightblue';
      }, 1000);
      return;
    }

    if (count === level) {
      setTimeout(() => {
        gamePlay();
      }, 1000);
    }
  }
}

function stop() {
  isOn = false;
  level = 0;
  count = 0;
  gameSeq = [];
  userSeq = [];

  scoreDisplay.textContent = 'Press Start to Start';
  startBtn.textContent = 'Start';
}