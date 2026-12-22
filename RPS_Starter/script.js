
let playerName = "";
let computerName = "Computer";
const nameDialog = document.getElementById("nameDialog");
const nameForm = document.getElementById("nameForm");
const playerNameInput = document.getElementById("playerNameInput");

function setPlayerName(name) {
    const enteredName = name.trim();
    if (enteredName === "") {
        playerName = "Player";
        const randomNumber = Math.floor(Math.random() * 16);
        if (randomNumber === 0) {
            computerName = "Mazin Abuella";
        } else if (randomNumber === 1) {
            computerName = "Kevin Aiello";
        } else if (randomNumber === 2) {
            computerName = "Nicholas Carmichael";
        } else if (randomNumber === 3) {
            computerName = "Aidar Dorzhiev";
        } else if (randomNumber === 4) {
            computerName = "Andriy Gayduk";
        } else if (randomNumber === 5) {
            computerName = "Gabriel Gibbs";
        } else if (randomNumber === 6) {
            computerName = "Nicholas Gucciardo";
        } else if (randomNumber === 7) {
            computerName = "Leon Liang";
        } else if (randomNumber === 8) {
            computerName = "Levi Ostfeld";
        } else if (randomNumber === 9) {
            computerName = "Rithish Parvatham";
        } else if (randomNumber === 10) {
            computerName = "Nathaniel Randazzo";
        } else if (randomNumber === 11) {
            computerName = "Dylan Roth";
        } else if (randomNumber === 12) {
            computerName = "Joseph Stiglic";
        } else if (randomNumber === 13) {
            computerName = "Aanya Thumuganti";
        } else if (randomNumber === 14) {
            computerName = "Aaron Wolf";
        } else {
            computerName = "Matthew Yau";
        }
    } else {
        playerName = enteredName;
    }

    document.getElementById("computerLabel").textContent = computerName;
    document.getElementById("computerChoiceLabel").textContent = computerName + "'s Choice";
    document.getElementById("greeting").textContent = "Welcome, " + playerName + "!";
    document.getElementById("playerLabel").textContent = playerName;
}

nameForm.addEventListener("submit", function (event) {
    event.preventDefault();
    setPlayerName(playerNameInput.value);
    nameDialog.close();
});

nameDialog.addEventListener("cancel", function () {
    setPlayerName("");
});

nameDialog.showModal();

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
        roundResult = computerName + " wins this round!";
    }

    document.getElementById("playerScore").textContent = playerWins;
    document.getElementById("computerScore").textContent = computerWins;
    document.getElementById("roundResult").textContent = roundResult;

    if (playerWins === 2 || computerWins === 2) {
        let winScreen = document.getElementById("winScreen");
        let winMessage = document.getElementById("winMessage");

        if (playerWins === 2) {
            winMessage.textContent = playerName + " wins the series!";
        }
        else {
            winMessage.textContent = computerName + " wins the series!";
        }

        document.getElementById("winFinalScore").textContent =
            playerName + " " + playerWins + " - " + computerWins + " " + computerName;
        document.querySelector(".game-arena").classList.add("d-none");
        winScreen.classList.remove("d-none");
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
    document.getElementById("winScreen").classList.add("d-none");
    document.querySelector(".game-arena").classList.remove("d-none");
});


