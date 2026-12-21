
// Prompt to get the user's name or default to nac

let playerName = prompt("What is your name?");

if (playerName === "" || playerName === null) {
    playerName = "Nicholas Antonio Carmichael";
}

document.getElementById("greeting").textContent = "Welcome, " + playerName + "!";
document.getElementById("playerLabel").textContent = playerName;

// Set scoring variables

let playerWins = 0;
let computerWins = 0;

function getChoiceImage(choice) {
    let buttonImage = document.querySelector('#choiceButtons [data-choice="' + choice + '"] img');
    let mobileSource = buttonImage.closest("picture").querySelector("source");

    if (mobileSource && window.matchMedia(mobileSource.media).matches) {
        return mobileSource.srcset;
    }

    return buttonImage.src;
}

// Run the fade with the computer

function playRound (playerChoice) {
    let choice = playerChoice.toLowerCase();
    console.log("Player has picked : " + choice);

    // Get computer's choice
    let randomNumber = Math.floor(Math.random() * 3);
    let computerChoice;

    if (randomNumber === 0) {
        computerChoice = "rock";
    }
    else if (randomNumber === 1) {
        computerChoice = "paper";
    }
    else {
        computerChoice = "scissors";
    }

    console.log("computer choice is: " + computerChoice);

    // Reuse each move's responsive button image in the choice cards.
    let playerChoiceImage = getChoiceImage(choice);
    let computerChoiceImage = getChoiceImage(computerChoice);
    document.getElementById("playerImg").src = playerChoiceImage;
    document.getElementById("computerImg").src = computerChoiceImage;

    let roundResult = "";

    if (choice === computerChoice) {
        roundResult = "It's a tie!";
    }
    else if (
        (choice === "rock" && computerChoice === "scissors") ||
        (choice === "paper" && computerChoice === "rock") ||
        (choice === "scissors" && computerChoice === "paper")
    ) {
        playerWins = playerWins + 1;
        roundResult = "You win this round!";
    }
    else {
        computerWins = computerWins + 1;
        roundResult = "The computer wins this round!";
    }

    document.getElementById("playerScore").textContent = playerWins;
    document.getElementById("computerScore").textContent = computerWins;
    document.getElementById("roundResult").textContent = roundResult;

    if (playerWins === 2 || computerWins === 2) {
        let winBanner = document.getElementById("winBanner");
        let winMessage = document.getElementById("winMessage");

        if (playerWins === 2) {
            winMessage.textContent = playerName + " wins the series!";
        }
        else {
            winMessage.textContent = "Computer wins the series!";
        }

        winBanner.classList.remove("d-none");
        document.getElementById("choiceButtons").classList.add("d-none");
        let buttons = document.querySelectorAll("#choiceButtons button");

        for (let i = 0; i < buttons.length; i = i + 1) {
            let button = buttons[i];
            button.disabled = true;
        }
    }
}

document.getElementById("resetBtn").addEventListener("click", function () {
    playerWins = 0;
    computerWins = 0;

    document.getElementById("playerScore").textContent = playerWins;
    document.getElementById("computerScore").textContent = computerWins;
    document.getElementById("roundResult").textContent = "Pick rock, paper or scissors to start.";
    document.getElementById("playerImg").src = "images/mystery.svg";
    document.getElementById("computerImg").src = "images/mystery.svg";
    document.getElementById("winBanner").classList.add("d-none");
    document.getElementById("choiceButtons").classList.remove("d-none");

    let buttons = document.querySelectorAll("#choiceButtons button");

    for (let i = 0; i < buttons.length; i = i + 1) {
        let button = buttons[i];
        button.disabled = false;
    }
});


