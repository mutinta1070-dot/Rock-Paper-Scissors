let humanScore = 0;
let computerScore = 0;

const buttons = document.querySelectorAll("#choices button");
const resultsDiv = document.querySelector("#results");
const scoreDiv = document.querySelector("#score");
const restartBtn = document.querySelector("#restart");

function getComputerChoice() {
  const randomNumber = Math.random();
  if (randomNumber < 0.33) {
    return "rock";
  } else if (randomNumber < 0.66) {
    return "paper";
  } else {
    return "scissors";
  }
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    resultsDiv.textContent = `It's a tie! You both chose ${humanChoice}.`;
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++;
    resultsDiv.textContent = `You win! ${humanChoice} beats ${computerChoice}.`;
  } else {
    computerScore++;
    resultsDiv.textContent = `You lose! ${computerChoice} beats ${humanChoice}.`;
  }

  scoreDiv.textContent = `You: ${humanScore} | Computer: ${computerScore}`;

  if (humanScore === 5 || computerScore === 5) {
    const winner = humanScore === 5 ? "You win the game!" : "Computer wins the game!";
    resultsDiv.textContent = `Game Over! ${winner}`;
    buttons.forEach((btn) => (btn.disabled = true));
    restartBtn.hidden = false;
  }
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    playRound(button.id, getComputerChoice());
  });
});

restartBtn.addEventListener("click", () => {
  humanScore = 0;
  computerScore = 0;
  resultsDiv.textContent = "Choose a move to start!";
  scoreDiv.textContent = "You: 0 | Computer: 0";
  buttons.forEach((btn) => (btn.disabled = false));
  restartBtn.hidden = true;
});