var c = document.getElementById("myArkanoid");
var ctx = c.getContext("2d");
var nivel = 1;

var wallSize = 10;
var radius = 10;
var puntoX = c.width / 2;
var puntoY = c.height - 30;

var dx = 2;
var dy = -2;

var paddlex = c.width / 2;
var paddley = c.height - 20;
var paddleW = 60;
var paddleH = 12;

var rightMove = false;
var leftMove = false;

var brickRows = 3;
var brickColumns = 5;

var brickWidth = 60;
var brickHeight = 20;

var brickPadding = 12;
var brickOffsetTop = 40;
var brickOffsetLeft = 100;

var bricks = [];

for (let i = 0; i < brickColumns; i++) {
    bricks[i] = [];
    for (let j = 0; j < brickRows; j++) {
        bricks[i][j] = { x: 0, y: 0, drawBrick: true };
    }
}

var score = 0;
var lives = 3;
var juegoTerminado = false;

document.addEventListener("keydown", keyDownHandler, false);
document.addEventListener("keyup", keyUpHandler, false);
document.addEventListener("mousemove", mouseMoveHandler, false);

function keyDownHandler(e) {
    if (e.keyCode == 37) leftMove = true;
    if (e.keyCode == 39) rightMove = true;
}

function keyUpHandler(e) {
    if (e.keyCode == 37) leftMove = false;
    if (e.keyCode == 39) rightMove = false;
}

function mouseMoveHandler(e) {
    var mouseRelativeX = e.clientX - c.offsetLeft;
    if (mouseRelativeX > wallSize && mouseRelativeX < c.width - wallSize) {
        paddlex = mouseRelativeX - paddleW / 2;
    }
}

function drawWalls() {

    ctx.fillStyle = "#222";
    ctx.fillRect(0, 0, c.width, wallSize);
    ctx.fillRect(0, 0, wallSize, c.height);
    ctx.fillRect(c.width - wallSize, 0, wallSize, c.height);
}

function drawBall() {
    ctx.beginPath();
    ctx.arc(puntoX, puntoY, radius, 0, 2 * Math.PI);
    ctx.fillStyle = "#0066cc";
    ctx.fill();
    ctx.closePath();
}

function drawPaddle() {
    ctx.beginPath();
    ctx.rect(paddlex, paddley, paddleW, paddleH);
    ctx.fillStyle = "#0066cc";
    ctx.fill();
    ctx.closePath();
}

function drawBricks() {
    for (let i = 0; i < brickColumns; i++) {
        for (let j = 0; j < brickRows; j++) {
            if (bricks[i][j].drawBrick) {

                var bx = (i * (brickWidth + brickPadding)) + brickOffsetLeft;
                var by = (j * (brickHeight + brickPadding)) + brickOffsetTop;

                bricks[i][j].x = bx;
                bricks[i][j].y = by;

                ctx.beginPath();
                ctx.rect(bx, by, brickWidth, brickHeight);
                ctx.fillStyle = "#ff3300";
                ctx.fill();
                ctx.closePath();
            }
        }
    }
}

function detectHits() {
    for (let i = 0; i < brickColumns; i++) {
        for (let j = 0; j < brickRows; j++) {
            var brick = bricks[i][j];

            if (brick.drawBrick) {
                if (
                    puntoX > brick.x &&
                    puntoX < brick.x + brickWidth &&
                    puntoY > brick.y &&
                    puntoY < brick.y + brickHeight
                ) {
                    dy = -dy;
                    brick.drawBrick = false;
                    score++;

                    if (score == brickColumns * brickRows) {
                        ganar();
                    }
                }
            }
        }
    }
}

function drawScore() {
    ctx.font = "18px Arial";
    ctx.fillStyle = "#0033cc";
    ctx.fillText("Score: " + score, 20, 25);
}

function drawLives() {
    ctx.font = "18px Arial";
    ctx.fillStyle = "#0033cc";
    ctx.fillText("Lives: " + lives, c.width - 110, 25);
}

function draw() {

    if (juegoTerminado) return;

    ctx.clearRect(0, 0, c.width, c.height);

    drawWalls();
    drawPaddle();
    drawBall();
    drawBricks();
    detectHits();
    drawScore();
    drawLives();

    if (puntoX + dx > c.width - radius - wallSize || puntoX + dx < radius + wallSize) {
        dx = -dx;
    }

    if (puntoY + dy < radius + wallSize) {
        dy = -dy;
    } 
    else if (puntoY + dy > c.height - radius) {

        if (puntoX > paddlex && puntoX < paddlex + paddleW) {
            dy = -dy;
        } else {
            lives--;

            if (lives <= 0) {
                perder();
                return;
            } else {
                puntoX = c.width / 2;
                puntoY = c.height - 30;
                dx = 2;
                dy = -2;
                paddlex = c.width / 2;
            }
        }
    }

    if (leftMove && paddlex > wallSize) paddlex -= 4;
    if (rightMove && paddlex < (c.width - paddleW - wallSize)) paddlex += 4;

    puntoX += dx;
    puntoY += dy;

    requestAnimationFrame(draw);
}

function perder() {
    juegoTerminado = true;
    document.getElementById("gameOver").classList.remove("oculto");
    document.querySelector("#gameOver h1").innerText =
        "💀 Perdiste - Puntaje: " + score;
}

function ganar() {

    if (nivel==1) {
        nivel = 2;
        siguienteNivel();
    } else {
        juegoTerminado = true;
        document.getElementById("gameOver").classList.remove("oculto");
        document.querySelector("#gameOver h1").innerText =
        "🏆 Ganaste - Puntaje: " + score;
    }
}

function siguienteNivel() {

    brickRows = 5;     
    dx *= 1.3;            
    dy *= 1.3;

    bricks = [];

    for (let i = 0; i < brickColumns; i++) {
        bricks[i] = [];
        for (let j = 0; j < brickRows; j++) {
            bricks[i][j] = { x: 0, y: 0, drawBrick: true };
        }
    }

    puntoX = c.width / 2;
    puntoY = c.height - 30;
    paddlex = c.width / 2;
}

function reiniciarJuego() {
    location.reload();
}

draw();
