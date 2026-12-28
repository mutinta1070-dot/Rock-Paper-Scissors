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

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    if (!humanChoice) {
      console.log("Round skipped (no choice entered).");
      return;
    }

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

  for (let round = 1; round <= 5; round++) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
  }

  if (humanScore > computerScore) {
    console.log(`Game over! You win the game ${humanScore} to ${computerScore}!`);
  } else if (computerScore > humanScore) {
    console.log(`Game over! Computer wins the game ${computerScore} to ${humanScore}!`);
  } else {
    console.log(`Game over! It's an overall tie at ${humanScore} each!`);
  }
}

playGame();
