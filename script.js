/* ==============================
   GAME VARIABLES
============================== */

let playerScore = 0;
let computerScore = 0;

let gameLocked = false;


/* ==============================
   DOM ELEMENTS
============================== */

const playerHand =
    document.getElementById("playerHand");

const computerHand =
    document.getElementById("computerHand");

const playerScoreElement =
    document.getElementById("playerScore");

const computerScoreElement =
    document.getElementById("computerScore");

const result =
    document.getElementById("result");

const battleText =
    document.getElementById("battleText");

const countdown =
    document.getElementById("countdown");

const choices =
    document.querySelectorAll(".choice");

const resetBtn =
    document.getElementById("resetBtn");


/* Popup */

const winnerPopup =
    document.getElementById("winnerPopup");

const popupIcon =
    document.getElementById("popupIcon");

const popupTitle =
    document.getElementById("popupTitle");

const popupMessage =
    document.getElementById("popupMessage");

const playAgainBtn =
    document.getElementById("playAgainBtn");


/* ==============================
   EMOJIS
============================== */

const hands = {

    rock: "✊",

    paper: "✋",

    scissors: "✌️"

};


/* ==============================
   COMPUTER CHOICE
============================== */

function getComputerChoice() {

    const options = [
        "rock",
        "paper",
        "scissors"
    ];

    const randomIndex =
        Math.floor(
            Math.random() * options.length
        );

    return options[randomIndex];
}


/* ==============================
   DETERMINE WINNER
============================== */

function getWinner(player, computer) {

    if (player === computer) {

        return "draw";

    }


    if (
        (player === "rock" &&
            computer === "scissors") ||

        (player === "paper" &&
            computer === "rock") ||

        (player === "scissors" &&
            computer === "paper")
    ) {

        return "win";

    }


    return "lose";
}


/* ==============================
   COUNTDOWN
============================== */

function startCountdown(callback) {

    let count = 3;

    countdown.textContent = count;

    const timer =
        setInterval(() => {

            count--;

            if (count > 0) {

                countdown.textContent =
                    count;

            } else {

                countdown.textContent =
                    "GO!";

                clearInterval(timer);

                setTimeout(() => {

                    countdown.textContent =
                        "";

                    callback();

                }, 300);

            }

        }, 600);

}


/* ==============================
   PLAY GAME
============================== */

function playGame(playerChoice) {

    if (gameLocked) return;

    gameLocked = true;


    /* Disable buttons */

    choices.forEach(button => {

        button.disabled = true;

        button.style.opacity = ".5";

    });


    /* Reset result */

    result.className = "result";

    result.textContent =
        "GET READY...";

    battleText.textContent =
        "VS";


    /* Shake hands */

    playerHand.classList.add("shake");

    computerHand.classList.add("shake");


    startCountdown(() => {

        playerHand.classList.remove("shake");

        computerHand.classList.remove("shake");


        const computerChoice =
            getComputerChoice();


        /* Display hands */

        playerHand.textContent =
            hands[playerChoice];

        computerHand.textContent =
            hands[computerChoice];


        /* Winner */

        const winner =
            getWinner(
                playerChoice,
                computerChoice
            );


        showResult(
            winner,
            playerChoice,
            computerChoice
        );


        /* Unlock */

        setTimeout(() => {

            choices.forEach(button => {

                button.disabled = false;

                button.style.opacity = "1";

            });

            gameLocked = false;

        }, 900);

    });

}


/* ==============================
   SHOW RESULT
============================== */

function showResult(
    winner,
    playerChoice,
    computerChoice
) {

    if (winner === "win") {

        playerScore++;

        playerScoreElement.textContent =
            playerScore;

        result.className =
            "result win";

        result.textContent =
            "🎉 YOU WIN!";

        battleText.textContent =
            `${capitalize(playerChoice)} beats ${capitalize(computerChoice)}`;

        createParticles();

        checkGameWinner();

    }


    else if (winner === "lose") {

        computerScore++;

        computerScoreElement.textContent =
            computerScore;

        result.className =
            "result lose";

        result.textContent =
            "💥 COMPUTER WINS!";

        battleText.textContent =
            `${capitalize(computerChoice)} beats ${capitalize(playerChoice)}`;

        checkGameWinner();

    }


    else {

        result.className =
            "result draw";

        result.textContent =
            "🤝 IT'S A DRAW!";

        battleText.textContent =
            "SAME CHOICE";

    }

}


/* ==============================
   CAPITALIZE
============================== */

function capitalize(text) {

    return text.charAt(0).toUpperCase()
        + text.slice(1);

}


/* ==============================
   CHECK GAME WINNER
============================== */

function checkGameWinner() {

    /*
       First player to reach 5 points
       wins the match.
    */

    if (playerScore >= 5) {

        setTimeout(() => {

            showPopup(
                true
            );

        }, 700);

    }


    else if (computerScore >= 5) {

        setTimeout(() => {

            showPopup(
                false
            );

        }, 700);

    }

}


/* ==============================
   WINNER POPUP
============================== */

function showPopup(playerWon) {

    if (playerWon) {

        popupIcon.textContent =
            "🏆";

        popupTitle.textContent =
            "YOU WIN!";

        popupTitle.style.color =
            "#6cffb0";

        popupMessage.textContent =
            `Amazing! You won ${playerScore}-${computerScore}.`;

    }

    else {

        popupIcon.textContent =
            "💀";

        popupTitle.textContent =
            "COMPUTER WINS!";

        popupTitle.style.color =
            "#ff668f";

        popupMessage.textContent =
            `Good game! Final score ${playerScore}-${computerScore}.`;

    }


    winnerPopup.classList.add("active");

}


/* ==============================
   RESET GAME
============================== */

function resetGame() {

    playerScore = 0;

    computerScore = 0;

    gameLocked = false;


    playerScoreElement.textContent =
        "0";

    computerScoreElement.textContent =
        "0";


    playerHand.textContent =
        "✊";

    computerHand.textContent =
        "✊";


    result.className =
        "result";

    result.textContent =
        "Make your move!";

    battleText.textContent =
        "READY?";

    countdown.textContent =
        "";


    choices.forEach(button => {

        button.disabled = false;

        button.style.opacity = "1";

    });


    winnerPopup.classList.remove(
        "active"
    );

}


/* ==============================
   CREATE WIN PARTICLES
============================== */

function createParticles() {

    for (let i = 0; i < 15; i++) {

        const particle =
            document.createElement("div");


        particle.textContent =
            "✨";


        particle.style.position =
            "fixed";

        particle.style.left =
            Math.random() * 100 + "%";

        particle.style.top =
            "50%";

        particle.style.fontSize =
            Math.random() * 15 + 10 + "px";

        particle.style.pointerEvents =
            "none";

        particle.style.zIndex =
            "999";


        document.body.appendChild(
            particle
        );


        particle.animate(
            [
                {
                    transform:
                        "translateY(0) scale(1)",
                    opacity: 1
                },
                {
                    transform:
                        `translateY(${Math.random() * -400 - 100}px)
                         translateX(${Math.random() * 300 - 150}px)
                         scale(0)`,
                    opacity: 0
                }
            ],
            {
                duration:
                    Math.random() * 1000 + 700,

                easing: "ease-out"
            }
        );


        setTimeout(() => {

            particle.remove();

        }, 1800);

    }

}


/* ==============================
   CHOICE BUTTON EVENTS
============================== */

choices.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            const playerChoice =
                button.dataset.choice;

            playGame(playerChoice);

        }
    );

});


/* ==============================
   RESET BUTTON
============================== */

resetBtn.addEventListener(
    "click",
    resetGame
);


/* ==============================
   PLAY AGAIN
============================== */

playAgainBtn.addEventListener(
    "click",
    resetGame
);


/* ==============================
   KEYBOARD CONTROLS
============================== */

document.addEventListener(
    "keydown",
    event => {

        if (gameLocked) return;


        if (event.key === "r" ||
            event.key === "R") {

            playGame("rock");

        }


        if (event.key === "p" ||
            event.key === "P") {

            playGame("paper");

        }


        if (event.key === "s" ||
            event.key === "S") {

            playGame("scissors");

        }

    }
);