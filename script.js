let humanScore = 0;
let computerScore = 0;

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

function getHumanChoice() {
  const choice = prompt("Enter rock, paper, or scissors:");
  return choice;
}

function playRound(humanChoice, computerChoice) {
  const cleanHumanChoice = humanChoice.toLowerCase();

  if (cleanHumanChoice === computerChoice) {
    console.log(`It's a tie! You both chose ${cleanHumanChoice}.`);
  } else if (
    (cleanHumanChoice === "rock" && computerChoice === "scissors") ||
    (cleanHumanChoice === "paper" && computerChoice === "rock") ||
    (cleanHumanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++;
    console.log(`You win! ${cleanHumanChoice} beats ${computerChoice}.`);
  } else {
    computerScore++;
    console.log(`You lose! ${computerChoice} beats ${cleanHumanChoice}.`);
  }
}