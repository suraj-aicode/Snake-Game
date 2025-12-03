const board = document.querySelector('.board');
const blockHeight = 50;
const blockWidth = 50;
let intervalId = null;
let timerIntervalId = null;
const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);
const highScoreElement = document.querySelector("#highScore");
const scoureElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");
let highScore = localStorage.getItem("highScore") || 0;
let score = 0;
highScoreElement.innerText = `${highScore}`;
let time = `00:00`;
let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols)  
}
let direction = "right";
const blocks = [];
let snake = [
    { x: 1, y: 3 }
]; 
const startbutton = document.querySelector('.btn-start');
const modal = document.querySelector('.modal');
const startgamemodal = document.querySelector('.start-game');
const gameovermodal = document.querySelector('.game-over');
const restartbutton = document.querySelector('.btn-restart');


for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement("div");
        block.classList.add("block");
        board.appendChild(block);
        // block.innerText = `${row}-${col}`;
        blocks[`${row}-${col}`] = block;
    }
}

function render() {
   let head = null;

  blocks[`${food.x}-${food.y}`].classList.add("food");
  
   if (direction === "left") {
     head = { x: snake[0].x, y: snake[0].y - 1 };
   } else if (direction === "right") {
     head = { x: snake[0].x, y: snake[0].y + 1 };
   } else if (direction === "up") {
     head = { x: snake[0].x - 1, y: snake[0].y };
   } else if (direction === "down") {
     head = { x: snake[0].x + 1, y: snake[0].y };
   }

   if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
     clearInterval(intervalId);
     modal.style.display = 'flex';
     startgamemodal.style.display = 'none';
     gameovermodal.style.display = 'flex';
     return;
   }

    if (head.x === food.x && head.y === food.y) {
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };
    blocks[`${food.x}-${food.y}`].classList.add("food");
    snake.unshift(head);
    score += 10;
    scoureElement.innerText = `${score}`;

    if (score > highScore) {
      highScore = score;
      localStorage.setItem("highScore", highScore.toString());
    }
  }
  
   snake.forEach((segment) => {
     blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
     
   });

   snake.unshift(head);
   snake.pop();
   snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.add("fill");
  });
}

startbutton.addEventListener('click', () => {
  modal.style.display = 'none';
  intervalId = setInterval(() => {
    render();
  }, 300);
  timerIntervalId = setInterval(() => { 
    let [mins, secs] = time.split(':').map(Number);

    if(secs === 59) {
      mins += 1;
      secs = 0;
    } else {
      secs += 1;
    }
    time = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    timeElement.innerText = time;
  }, 1000);
});

restartbutton.addEventListener('click', restartGame) 
function restartGame() {
  blocks[`${food.x}-${food.y}`].classList.remove("food");
  snake.forEach((segment) => {
  blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
  });

  score = 0;
  time = `00:00`;
  scoureElement.innerText = score;
  timeElement.innerText = time;
  highScoreElement.innerText = highScore;
  modal.style.display = 'none';
  direction = "down";
  snake = [
    { x: 1, y: 3 }
  ];
  food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols)  
  }
  intervalId = setInterval(() => {

    render();
  }, 300);
}

addEventListener('keydown', (e) => {
  if (e.key === "ArrowLeft") {
    direction = "left";

  } else if (e.key === "ArrowRight") {
    direction = "right";

  } else if (e.key === "ArrowUp") {
    direction = "up";

  } else if (e.key === "ArrowDown") {
    direction = "down";
  }
  console.log(direction);
});
