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

/*
function getHumanChoice (){
    let humanChoice = prompt("Digit your choice (rock, paper, scissors): ");
    return humanChoice.toLowerCase();
}
*/

function playRound (humanChoice, computerChoice) {
    if (humanChoice == "paper") {
        if (computerChoice == "rock") {
            return "You win! " + humanChoice +" beats  " + computerChoice;
            humanScore++;
        }
        else if (computerChoice == humanChoice)
            return "You tied!"
        else {
            return "You lose! " + computerChoice + " beats " + humanChoice;
            computerScore++;  
        } 
    }
    if (humanChoice == "rock") {
        if (computerChoice == "scissors") {
            return "You win! " + humanChoice +" beats  " + computerChoice;
            humanScore++;
        }
        else if (computerChoice == humanChoice) {
            return "You tied!";
        }
        else {
            return "You lose! " + computerChoice + " beats " + humanChoice;  
            computerScore++;
        } 
    }
    if (humanChoice == "scissors") {
        if (computerChoice == "paper") {
            return "You win! " + humanChoice +" beats  " + computerChoice;
            humanScore++;
        }
        else if (computerChoice == humanChoice)
            return "You tied!"
        else { 
            return "You lose! " + computerChoice + " beats " + humanChoice;  
            computerScore++; 
        }
    }
    console.log("human selection : " + humanSelection);
    console.log("computer selection: " + computerSelection);
}
/*
function playGame (humanSelection) {
    playRound(humanSelection, computerSelection = getComputerChoice());
    playRound(humanSelection = getHumanChoice(), computerSelection = getComputerChoice());
    playRound(humanSelection = getHumanChoice(), computerSelection = getComputerChoice());
    playRound(humanSelection = getHumanChoice(), computerSelection = getComputerChoice());
    playRound(humanSelection = getHumanChoice(), computerSelection = getComputerChoice());
    console.log("You score: " + humanScore + " | Computer score: " + computerScore);
    
}
*/

const rock = document.getElementById("rock");
const paper = document.getElementById("paper");
const scissors = document.getElementById("scissors");
const buttons = document.getElementById("buttons");

const btns = document.querySelectorAll(".btn");

let message = document.createElement("p");

const resultList = document.querySelector("#results");
const unoList = document.createElement("ul");
resultList.appendChild(unoList);


btns.forEach(btn => {
    btn.addEventListener("click", () => {
        if(humanScore >= 5 && computerScore >=5){
          btn.setAttribute("disabled", "true");
        } else {
          let humanSelection = btn.id, computerSelection = getComputerChoice(), round;
          const list = document.createElement("li");
          round = playRound(humanSelection, computerSelection);
          message.textContent = round;
          buttons.appendChild(message);
          list.textContent = `User choice: ${humanSelection} | Computer choice: ${computerSelection}`;
          unoList.appendChild(list); 
        }
    })    
});


/*
rock.addEventListener("click", () => {
    let humanSelection = rock.value, computerSelection = getComputerChoice(), round;
    const list = document.createElement("li");
    round = playRound(humanSelection, computerSelection);
    message.textContent = round;
    buttons.appendChild(message);
    list.textContent = `User choice: ${humanSelection} | Computer choice: ${computerSelection}`;
    unoList.appendChild(list);
});

paper.addEventListener("click", () => {
    let humanSelection = paper.value, computerSelection = getComputerChoice(), round;
    const list = document.createElement("li");
    round = playRound(humanSelection, computerSelection);
    message.textContent = round;
    buttons.appendChild(message);
    list.textContent = `User choice: ${humanSelection} | Computer choice: ${computerSelection}`;
    unoList.appendChild(list);
});

scissors.addEventListener("click", () => {
    let humanSelection = scissors.value, computerSelection = getComputerChoice(), round;
    const list = document.createElement("li");
    round = playRound(humanSelection, computerSelection);
    message.textContent = round;
    buttons.appendChild(message);
    list.textContent = `User choice: ${humanSelection} | Computer choice: ${computerSelection}`;
    unoList.appendChild(list);
});

*/



