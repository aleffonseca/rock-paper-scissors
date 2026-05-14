/*
Pseudocode:
1. get a user choice
2. decide randomly a computer choice
3. return the user choice and computer choice
4. show the players score

Ps.: 
    -the game will play rounded by rounded
    -the user call the function on console browser
    -humanChoice function is case-insensitive
    - 
*/

let humanScore = 0, computerScore = 0; 

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function getComputerChoice() {
    let randomInt = getRandomInt(3);
    let computerChoice = (randomInt == 0) ? "rock":
        (randomInt == 1) ? "paper":
        "scissors";
    return computerChoice;
}

function getHumanChoice (){
    let humanChoice = prompt("Digit your choice (rock, paper, scissors): ");
    return humanChoice.toLowerCase();
}


function playRound (humanChoice, computerChoice) {
    if (humanChoice == "paper") {
        if (computerChoice == "rock") {
            console.log("You win! " + humanChoice +" beats  " + computerChoice);
            humanScore++;
        }
        else if (computerChoice == humanChoice)
            console.log("You tied!")
        else {
            console.log("You lose! " + computerChoice + " beats " + humanChoice);
            computerScore++;  
        } 
    }
    if (humanChoice == "rock") {
        if (computerChoice == "scissors") {
            console.log("You win! " + humanChoice +" beats  " + computerChoice);
            humanScore++;
        }
        else if (computerChoice == humanChoice) {
            console.log("You tied!");
        }
        else {
            console.log("You lose! " + computerChoice + " beats " + humanChoice);  
            computerScore++;
        } 
    }
    if (humanChoice == "scissors") {
        if (computerChoice == "paper") {
            console.log("You win! " + humanChoice +" beats  " + computerChoice);
            humanScore++;
        }
        else if (computerChoice == humanChoice)
            console.log("You tied!")
        else { 
            console.log("You lose! " + computerChoice + " beats " + humanChoice);  
            computerScore++; 
        }
    }
    console.log("human selection : " + humanSelection);
    console.log("computer selection: " + computerSelection);
}

function playGame () {
    playRound(humanSelection = getHumanChoice(), computerSelection = getComputerChoice());
    playRound(humanSelection = getHumanChoice(), computerSelection = getComputerChoice());
    playRound(humanSelection = getHumanChoice(), computerSelection = getComputerChoice());
    playRound(humanSelection = getHumanChoice(), computerSelection = getComputerChoice());
    playRound(humanSelection = getHumanChoice(), computerSelection = getComputerChoice());
    console.log("You score: " + humanScore + " | Computer score: " + computerScore);
}

playGame();