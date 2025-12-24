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

function getHumanChoice() {
  let value = prompt("Enter your choice");
  while (!["rock", "paper", "scissors"].includes(value.toLowerCase())) {
    value = prompt("Invalid choice, please try again!");
  }
  return value.toLowerCase();
}

let HumanScore = 0;
let ComputerScore = 0;

function playRound(HC, CC) {
  console.log("Your choice:", HC);
  console.log("Computer choice:", CC);
  if (HC == CC) {
    console.log("Tie");
  } else if (HC == "rock") {
    if (CC == "paper") {
      console.log("You lose! paper beat rock");
      ComputerScore += 1;
    } else {
      console.log("You win! rock beat scissors");
      HumanScore += 1;
    }
  } else if (HC == "paper") {
    if (CC == "rock") {
      console.log("You win! paper beat rock");
      HumanScore += 1;
    } else {
      console.log("You lose! scissors beat paper");
      ComputerScore += 1;
    }
  } else if (HC == "scissors") {
    if (CC == "paper") {
      console.log("You win! scissors beat paper");
      HumanScore += 1;
    } else {
      console.log("You lose! rock beat scissors");
      ComputerScore += 1;
    }
  }

  console.log("Results: ");
  console.log("Your score is: ", HumanScore);
  console.log("Computer score is: ", ComputerScore);
}

let HumanChoice;
let ComputerChoice;

function playGame(){
    for (let index = 0; index < 5; index++) {
        HumanChoice = getHumanChoice();
        ComputerChoice = getComputerChoice();
        playRound(HumanChoice,ComputerChoice);
        if (HumanScore>ComputerScore){console.log("You are the Winner!")}
        else if (HumanScore<ComputerScore){console.log("Computer is the winner!")}
        else {console.log("Tie")}
    }
}

playGame();
