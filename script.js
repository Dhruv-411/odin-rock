function getComputerChoice(){
    const num= Math.random();
    if (num<0.33){
        return "rock"
    } else if(num<0.67){
        return "scissor"
    } else {
        return "paper"
    }
}

function getHumanChoice(){
    const humanChoice = prompt("Do you wanna play!")
    return humanChoice
}

let humanScore = 0;
let computerScore = 0;

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    const human = humanChoice.toLowerCase();
    const computer = computerChoice.toLowerCase();

    if (human === computer) {
      console.log(`It's a tie! Both chose ${human}.`);
      return;
    }

    if (
      (human === "rock" && computer === "scissor") ||
      (human === "paper" && computer === "rock") ||
      (human === "scissor" && computer === "paper")
    ) {
      humanScore++;
      console.log(`You win! ${human} beats ${computer}.`);
    } else {
      computerScore++;
      console.log(`You lose! ${computer} beats ${human}.`);
    }
  }

  for (let i = 1; i <= 5; i++) {
    console.log(`--- Round ${i} ---`);
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
  }

  console.log("=== Final Results ===");
  console.log(`Final Score -> You: ${humanScore}, Computer: ${computerScore}`);

  if (humanScore > computerScore) {
    console.log("Congratulations! You won the game!");
  } else if (computerScore > humanScore) {
    console.log("Game over! The computer won the game.");
  } else {
    console.log("The game ended in a tie!");
  }
}

playGame();

