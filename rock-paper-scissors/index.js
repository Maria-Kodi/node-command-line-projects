const userChoice = process.argv[2];

const choices = ["rock", "paper", "scissors"];

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function playRound(userChoice) {
  const computerChoice = getComputerChoice();

  console.log("You chose:", userChoice);
  console.log("Computer chose:", computerChoice);

  const isValid = choices.some(choice => choice === userChoice);

  if (!isValid) {
    console.log("Please choose: rock, paper, or scissors");
    return;
  }

  if (userChoice === computerChoice) {
    console.log("😐 It's a draw!");
  } else if (
    (userChoice === "rock" && computerChoice === "scissors") ||
    (userChoice === "paper" && computerChoice === "rock") ||
    (userChoice === "scissors" && computerChoice === "paper")
  ) {
    console.log("🎉 You win!");
  } else {
    console.log("😢 You lose!");
  }
}

playRound(userChoice);