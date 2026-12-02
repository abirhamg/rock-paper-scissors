let score = JSON.parse(localStorage.getItem('score')) || {
  wins: 0,
  losses: 0,
  ties: 0
};
updateScore();

let isPlaying = false;
let intervalId;

function autoPlay() {
  if (!isPlaying) {
    const playerMove = pickComputerMove();
    intervalId = setInterval(() => {
      playGame(playerMove);
    }, 1000)
    document.querySelector('.auto-hello').innerHTML = 'Stop Playing';
    isPlaying = true;
  }
  else {
    clearInterval(intervalId);
    isPlaying = false;
    document.querySelector('.auto-hello').innerHTML = 'Auto Play';
  }
}
document.querySelector('.rock-hello').addEventListener('click', () => {
  playGame('rock');
});
document.querySelector('.paper-hello').addEventListener('click', () => {
  playGame('paper');
});
document.querySelector('.scissors-hello').addEventListener('click', () => {
  playGame('scissors');
});

document.querySelector('.auto-hello').addEventListener('click', () => {
  autoPlay();
});

document.querySelector('.reset-hello').addEventListener('click', () => {

  score.wins = 0;
  score.losses = 0;
  score.ties = 0;
  localStorage.removeItem('score');
  alert('Score has been reset!');
  updateScore();
});

document.body.addEventListener('keydown', (hello) => {
  if (hello.key === 'r') {
    playGame('rock');
  }
  else if (hello.key === 'p') {
    playGame('paper');
  }

  else if (hello.key === 's') {
    playGame('scissors');
  }
  if (hello.key === 'a') {
    autoPlay();
  }

  if (hello.key === 'Backspace') {
    score.wins = 0;
    score.losses = 0;
    score.ties = 0;
    localStorage.removeItem('score');
    alert('Score has been reset!');
    updateScore();
  }


});

function playGame(playerMove) {
  const computerMove = pickComputerMove();

  let result = '';

  if (playerMove === 'scissors') {
    if (computerMove === 'rock') {
      result = 'You lose.';
    } else if (computerMove === 'paper') {
      result = 'You win.';
    } else if (computerMove === 'scissors') {
      result = 'Tie.';
    }

  } else if (playerMove === 'paper') {
    if (computerMove === 'rock') {
      result = 'You win.';
    } else if (computerMove === 'paper') {
      result = 'Tie.';
    } else if (computerMove === 'scissors') {
      result = 'You lose.';
    }

  } else if (playerMove === 'rock') {
    if (computerMove === 'rock') {
      result = 'Tie.';
    } else if (computerMove === 'paper') {
      result = 'You lose.';
    } else if (computerMove === 'scissors') {
      result = 'You win.';
    }
  }

  if (result === 'You win.') {
    score.wins += 1;
  } else if (result === 'You lose.') {
    score.losses += 1;
  } else if (result === 'Tie.') {
    score.ties += 1;
  }

  localStorage.setItem('score', JSON.stringify(score));

  updateScore();
  document.querySelector('.js-result').innerHTML = result;

  document.querySelector('.js-move').innerHTML = `you <img width="40px"  src="${playerMove}.png" alt="rock image">
  
   <img width="40px"  src="${computerMove}.png" alt="rock image"> computer`;


}

function updateScore() {
  document.querySelector('.js-score').innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
}

function pickComputerMove() {
  const randomNumber = Math.random();

  let computerMove = '';

  if (randomNumber >= 0 && randomNumber < 1 / 3) {
    computerMove = 'rock';
  } else if (
    randomNumber >= 1 / 3 &&
    randomNumber < 2 / 3
  ) {
    computerMove = 'paper';
  } else if (
    randomNumber >= 2 / 3 &&
    randomNumber < 1
  ) {
    computerMove = 'scissors';
  }

  return computerMove;
}