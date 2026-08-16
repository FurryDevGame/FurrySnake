const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreElement = document.getElementById("score");
const highScoreElement = document.getElementById("highScore");

const startScreen = document.getElementById("startScreen");
const gameOverScreen = document.getElementById("gameOverScreen");

const startButton = document.getElementById("startButton");
const restartButton = document.getElementById("restartButton");

const finalScore = document.getElementById("finalScore");


// =============================
// CONFIGURATION
// =============================

const GRID = 20;

const SIZE = 600;

canvas.width = SIZE;
canvas.height = SIZE;


// =============================
// VARIABLES
// =============================

let snake = [];

let food = {
    x: 10,
    y: 10
};

let direction = {
    x: 1,
    y: 0
};

let nextDirection = {
    x: 1,
    y: 0
};

let score = 0;

let highScore =
    Number(localStorage.getItem("FurrySnakeHighScore")) || 0;

let gameRunning = false;

let gameLoop;

let speed = 150;


// =============================
// AFFICHAGE RECORD
// =============================

highScoreElement.textContent = highScore;


// =============================
// START
// =============================

function startGame() {

    snake = [
        {
            x: 10,
            y: 10
        },
        {
            x: 9,
            y: 10
        },
        {
            x: 8,
            y: 10
        }
    ];

    direction = {
        x: 1,
        y: 0
    };

    nextDirection = {
        x: 1,
        y: 0
    };

    score = 0;

    speed = 150;

    scoreElement.textContent = score;

    gameRunning = true;

    startScreen.classList.add("hidden");
    gameOverScreen.classList.add("hidden");

    createFood();

    clearInterval(gameLoop);

    gameLoop = setInterval(update, speed);

    draw();
}


// =============================
// UPDATE
// =============================

function update() {

    direction = nextDirection;

    const head = {
        x: snake[0].x + direction.x,
        y: snake[0].y + direction.y
    };


    // Collision avec les murs

    if (
        head.x < 0 ||
        head.x >= GRID ||
        head.y < 0 ||
        head.y >= GRID
    ) {

        gameOver();

        return;
    }


    // Collision avec le corps

    for (let i = 0; i < snake.length; i++) {

        if (
            head.x === snake[i].x &&
            head.y === snake[i].y
        ) {

            gameOver();

            return;
        }
    }


    snake.unshift(head);


    // Nourriture

    if (
        head.x === food.x &&
        head.y === food.y
    ) {

        score++;

        scoreElement.textContent = score;

        eatSound();

        if (navigator.vibrate) {
            navigator.vibrate(50);
        }

        createFood();

        // accélération

        if (speed > 60) {

            speed -= 4;

            clearInterval(gameLoop);

            gameLoop =
                setInterval(update, speed);
        }

    } else {

        snake.pop();
    }


    draw();
}


// =============================
// DESSIN
// =============================

function draw() {

    drawBackground();

    drawFood();

    drawSnake();
}


// =============================
// BACKGROUND
// =============================

function drawBackground() {

    ctx.fillStyle = "#171022";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    // grille

    ctx.strokeStyle =
        "rgba(255,255,255,0.035)";

    ctx.lineWidth = 1;

    for (let x = 0; x <= SIZE; x += GRID) {

        ctx.beginPath();

        ctx.moveTo(x, 0);

        ctx.lineTo(x, SIZE);

        ctx.stroke();
    }

    for (let y = 0; y <= SIZE; y += GRID) {

        ctx.beginPath();

        ctx.moveTo(0, y);

        ctx.lineTo(SIZE, y);

        ctx.stroke();
    }
}


// =============================
// RENARD
// =============================

function drawSnake() {

    snake.forEach((part, index) => {

        const x = part.x * GRID;
        const y = part.y * GRID;


        if (index === 0) {

            drawFoxHead(
                x,
                y
            );

        } else {

            drawFoxBody(
                x,
                y,
                index
            );
        }
    });
}


// =============================
// TÊTE DU RENARD
// =============================

function drawFoxHead(x, y) {

    const centerX = x + GRID / 2;
    const centerY = y + GRID / 2;


    // oreilles

    ctx.fillStyle = "#ff7b22";

    ctx.beginPath();

    ctx.moveTo(x + 2, y + 7);

    ctx.lineTo(x + 5, y - 2);

    ctx.lineTo(x + 10, y + 5);

    ctx.closePath();

    ctx.fill();


    ctx.beginPath();

    ctx.moveTo(x + 10, y + 5);

    ctx.lineTo(x + 15, y - 2);

    ctx.lineTo(x + 18, y + 7);

    ctx.closePath();

    ctx.fill();


    // tête

    ctx.fillStyle = "#ff8c32";

    ctx.beginPath();

    ctx.arc(
        centerX,
        centerY + 1,
        9,
        0,
        Math.PI * 2
    );

    ctx.fill();


    // museau

    ctx.fillStyle = "#fff0df";

    ctx.beginPath();

    ctx.arc(
        centerX,
        centerY + 5,
        5,
        0,
        Math.PI * 2
    );

    ctx.fill();


    // yeux

    ctx.fillStyle = "#171022";

    ctx.beginPath();

    ctx.arc(
        centerX - 4,
        centerY - 1,
        1.5,
        0,
        Math.PI * 2
    );

    ctx.fill();


    ctx.beginPath();

    ctx.arc(
        centerX + 4,
        centerY - 1,
        1.5,
        0,
        Math.PI * 2
    );

    ctx.fill();


    // nez

    ctx.beginPath();

    ctx.arc(
        centerX,
        centerY + 5,
        1.5,
        0,
        Math.PI * 2
    );

    ctx.fill();
}


// =============================
// CORPS
// =============================

function drawFoxBody(x, y, index) {

    const centerX = x + GRID / 2;
    const centerY = y + GRID / 2;

    const size =
        Math.max(4, 8 - index * 0.01);

    ctx.fillStyle =
        index % 2 === 0
            ? "#ff7b22"
            : "#ff963d";

    ctx.beginPath();

    ctx.arc(
        centerX,
        centerY,
        size,
        0,
        Math.PI * 2
    );

    ctx.fill();


    // petite lumière

    ctx.fillStyle =
        "rgba(255,255,255,0.2)";

    ctx.beginPath();

    ctx.arc(
        centerX - 2,
        centerY - 2,
        2,
        0,
        Math.PI * 2
    );

    ctx.fill();
}


// =============================
// NOURRITURE
// =============================

function drawFood() {

    const x =
        food.x * GRID + GRID / 2;

    const y =
        food.y * GRID + GRID / 2;


    // pomme

    ctx.fillStyle = "#ff365e";

    ctx.beginPath();

    ctx.arc(
        x,
        y + 2,
        7,
        0,
        Math.PI * 2
    );

    ctx.fill();


    // feuille

    ctx.fillStyle = "#62d66f";

    ctx.beginPath();

    ctx.ellipse(
        x + 5,
        y - 6,
        4,
        2,
        -0.5,
        0,
        Math.PI * 2
    );

    ctx.fill();


    // tige

    ctx.strokeStyle = "#71401f";

    ctx.lineWidth = 2;

    ctx.beginPath();

    ctx.moveTo(x, y - 5);

    ctx.lineTo(x + 1, y - 9);

    ctx.stroke();
}


// =============================
// NOURRITURE ALÉATOIRE
// =============================

function createFood() {

    let valid = false;

    while (!valid) {

        food.x =
            Math.floor(
                Math.random() * GRID
            );

        food.y =
            Math.floor(
                Math.random() * GRID
            );

        valid = true;

        for (const part of snake) {

            if (
                part.x === food.x &&
                part.y === food.y
            ) {

                valid = false;

                break;
            }
        }
    }
}


// =============================
// GAME OVER
// =============================

function gameOver() {

    gameRunning = false;

    clearInterval(gameLoop);

    finalScore.textContent = score;

    if (score > highScore) {

        highScore = score;

        localStorage.setItem(
            "FurrySnakeHighScore",
            highScore
        );

        highScoreElement.textContent =
            highScore;
    }

    gameOverScreen.classList.remove("hidden");

    if (navigator.vibrate) {

        navigator.vibrate([
            100,
            50,
            100
        ]);
    }
}


// =============================
// DIRECTION
// =============================

function changeDirection(newDirection) {

    if (!gameRunning) {
        return;
    }


    // empêcher le renard de faire demi-tour

    if (
        newDirection === "up" &&
        direction.y !== 1
    ) {

        nextDirection = {
            x: 0,
            y: -1
        };
    }


    if (
        newDirection === "down" &&
        direction.y !== -1
    ) {

        nextDirection = {
            x: 0,
            y: 1
        };
    }


    if (
        newDirection === "left" &&
        direction.x !== 1
    ) {

        nextDirection = {
            x: -1,
            y: 0
        };
    }


    if (
        newDirection === "right" &&
        direction.x !== -1
    ) {

        nextDirection = {
            x: 1,
            y: 0
        };
    }
}


// =============================
// CLAVIER
// =============================

document.addEventListener(
    "keydown",
    function(event) {

        switch (event.key) {

            case "ArrowUp":
                event.preventDefault();
                changeDirection("up");
                break;

            case "ArrowDown":
                event.preventDefault();
                changeDirection("down");
                break;

            case "ArrowLeft":
                event.preventDefault();
                changeDirection("left");
                break;

            case "ArrowRight":
                event.preventDefault();
                changeDirection("right");
                break;
        }
    }
);


// =============================
// BOUTONS TACTILES
// =============================

document
    .querySelectorAll(".control")
    .forEach(button => {

        button.addEventListener(
            "pointerdown",
            function() {

                const direction =
                    this.dataset.direction;

                if (direction) {

                    changeDirection(direction);
                }
            }
        );
    });


// =============================
// BOUTONS
// =============================

startButton.addEventListener(
    "click",
    startGame
);

restartButton.addEventListener(
    "click",
    startGame
);


// =============================
// SON SIMPLE
// =============================

function eatSound() {

    try {

        const audioContext =
            new (
                window.AudioContext ||
                window.webkitAudioContext
            )();

        const oscillator =
            audioContext.createOscillator();

        const gain =
            audioContext.createGain();

        oscillator.frequency.value = 600;

        oscillator.type = "sine";

        gain.gain.setValueAtTime(
            0.15,
            audioContext.currentTime
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            audioContext.currentTime + 0.15
        );

        oscillator.connect(gain);

        gain.connect(
            audioContext.destination
        );

        oscillator.start();

        oscillator.stop(
            audioContext.currentTime + 0.15
        );

    } catch (error) {

        console.log("Audio indisponible");
    }
}


// =============================
// INITIALISATION
// =============================

draw();
