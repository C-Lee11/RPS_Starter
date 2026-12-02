
// Prompt to get the user's name or default to nac

let playerName = prompt("What is your name?");

if (playerName === "" || playerName === "null") {
    playerName = "Nicholas Antonio Carmichael";
}

document.getElementById("greeting").textContent = "Welcome, " + playerName + "!";
document.getElementById("playerLabel").textContent = playerName;

// Set scoring variables

let playerWins = 0;
let computerWins = 0;

// Run the fade with the computer

function playRound (playerChoice) {
    console.log("Player has picked : " + playerChoice);

    // Get computer's choice
    let randomNumber = Math.floor(Math.random() * 3);
    let computerChoice

    if (randomNumber === 0) 
    {
        computerChoice = "rock";
    }
    else if (randomNumber = 1) 
    {
        computerChoice = "paper";
    }
    else 
    {
        computerChoice = "scissors"
    }
    console.log("computer choice is: " + computerChoice)

    // Show choice as an image on the screen
    document.getElementById("playerImg").src = "images/" + playerChoice + ".svg";
    document.getElementById("computerImg").src = "images/" + computerChoice + ".svg";

}


