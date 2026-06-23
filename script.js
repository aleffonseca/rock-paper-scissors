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


function playRound (humanChoice, computerChoice) {
    if (humanChoice == "paper") {
        if (computerChoice == "rock") {
            humanScore++;
            return "You win! " + humanChoice +" beats  " + computerChoice;
            
        }
        else if (computerChoice == humanChoice)
            return "You tied!"
        else {
            computerScore++;  
            return "You lose! " + computerChoice + " beats " + humanChoice;
            
        } 
    }
    if (humanChoice == "rock") {
        if (computerChoice == "scissors") {
            humanScore++;
            return "You win! " + humanChoice +" beats  " + computerChoice;
            
        }
        else if (computerChoice == humanChoice) {
            return "You tied!";
        }
        else {
            computerScore++;
            return "You lose! " + computerChoice + " beats " + humanChoice;  
            
        } 
    }
    if (humanChoice == "scissors") {
        if (computerChoice == "paper") {
            humanScore++;
            return "You win! " + humanChoice +" beats  " + computerChoice;
            
        }
        else if (computerChoice == humanChoice)
            return "You tied!"
        else { 
            computerScore++;
            return "You lose! " + computerChoice + " beats " + humanChoice;  
             
        }
    }
    console.log("human selection : " + humanSelection);
    console.log("computer selection: " + computerSelection);
}


const rock = document.getElementById("rock");
const paper = document.getElementById("paper");
const scissors = document.getElementById("scissors");
const buttons = document.getElementById("buttons");

const btns = document.querySelectorAll(".btn");


let message = document.createElement("p");

const resultList = document.querySelector("#results");
const unoList = document.createElement("ul");
resultList.appendChild(unoList);
let clickbutton = 0;


btns.forEach(btn => {
    btn.addEventListener("click", () => {
        let humanSelection = btn.id, computerSelection = getComputerChoice(), round;
        const list = document.createElement("li");
        round = playRound(humanSelection, computerSelection);
        message.textContent = round;
        buttons.appendChild(message);
        list.textContent = `User choice: ${humanSelection} | Computer choice: ${computerSelection}`;
        unoList.appendChild(list);
        console.log(humanScore, computerScore);
        clickbutton++;
        if(humanScore == 5 || computerScore == 5){
            document.querySelectorAll(".btn").forEach (e => {e.disabled = true;})

          //btn.disabled = true;
          const textResult = document.createElement("h2");
          if(humanScore > computerScore){
            textResult.textContent = `Winner! You won ${humanScore} and the CPU won ${computerScore} in ${clickbutton} rounds`;
          }
          else {
            textResult.textContent = `You Lost! You only won ${humanScore} and the CPU won ${computerScore} in ${clickbutton} rounds`;
          }
          buttons.appendChild(textResult);
        } 
    })
});
