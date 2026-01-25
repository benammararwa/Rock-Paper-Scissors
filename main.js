function getComputerChoice() {
  let value = Math.floor(Math.random() * 3);
  switch (value) {
    case 0:
      return "rock";
    case 1:
      return "paper";
    case 2:
      return "scissors";
  }
}


let HumanScore = 0;
let ComputerScore = 0;
let result = document.getElementById("result");
let finalResult = document.getElementById("finalResult");

function playRound(HC, CC) {
  if (HC == CC) {
    result.textContent = "Tie";
  } else if (HC == "rock") {
    if (CC == "paper") {
      result.textContent = "You lose! paper beat rock";
      ComputerScore += 1;
    } else {
      result.textContent = "You win! rock beat scissors";
      HumanScore += 1;
    }
  } else if (HC == "paper") {
    if (CC == "rock") {
      result.textContent = "You win! paper beat rock";
      HumanScore += 1;
    } else {
      result.textContent = "You lose! scissors beat paper";
      ComputerScore += 1;
    }
  } else if (HC == "scissors") {
    if (CC == "paper") {
      result.textContent = "You win! scissors beat paper";
      HumanScore += 1;
    } else {
      result.textContent = "You lose! rock beat scissors";
      ComputerScore += 1;
    }

    if (HumanScore == 5 || ComputerScore == 5) {

      if (HumanScore > ComputerScore) {
        finalResult.textContent = "You are the Winner!";
      } else {
        finalResult.textContent = "Computer is the winner!";
      }
    }
  }

}

let rock = document.getElementById("rock");
let paper = document.getElementById("paper");
let scissors = document.getElementById("scissors");

rock.addEventListener("click", () => playRound("rock", getComputerChoice()));
paper.addEventListener("click", () => playRound("paper", getComputerChoice()));
scissors.addEventListener("click", () => playRound("scissors", getComputerChoice()));

