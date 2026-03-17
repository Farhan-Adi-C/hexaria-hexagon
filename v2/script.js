let gameStatus = "WELCOME"
let startGamePage = document.getElementById("start-game");
let welcomePage = document.getElementById("welcome-page");
let buttonStart = document.getElementById("buttonStart");
let buttonInstruction = document.getElementById("buttonInstruction");
buttonStart.onclick = () => {
    gameStatus = "FORM";
    game()
}


let formPage = document.getElementById("form-page");
let inputLevel = document.getElementById("inputLevel")
let inputMode = document.getElementById("inputMode")
let inputPlayer1 = document.getElementById("inputPlayer1")
let inputPlayer2 = document.getElementById("inputPlayer2")
let player2Section = document.getElementById("player2Section")
let buttonPlay = document.getElementById("buttonPlay");
player2Section.style.display = "none";
inputMode.onchange = () => {
    if (inputMode.value == "multiplayer") {
        player2Section.style.display = "block";
    } else {
        player2Section.style.display = "none";
    }
}

let level;
let mode = "bot";

buttonPlay.onclick = () => {
    if (inputPlayer1.value == "" || ((inputMode.value == "multiplayer" && inputPlayer2.value == "") || inputPlayer1.value == "")) {
        alert("fill All Input")
    } else {

        level = inputLevel.value;
        mode = inputMode.value;

        if (mode == "bot") {
            players[1].name = inputPlayer1.value;
            players[2].name = "Bot";

        } else {
            players[1].name = inputPlayer1.value;
            players[2].name = inputPlayer2.value;
        }

        gameStatus = "STARTGAME";
        game()
    }
}

let gameoverPage = document.getElementById("gameover-page");


let row = 8;
let col = 10;
let hexSize = 70;
let borderSize = 1;

let rowStep = hexSize * .75;
let colStep = hexSize;

let hexCurrentNumber = document.getElementById(`hexCurrentNumber`);
hexCurrentNumber.style.backgroundColor = " rgb(32, 32, 32)";

let disabledHexagon = 10;


let boardState = [];
let currentPlayer = 1;
let currentRandomNumber = 1;


const players = {
    1: { name: "Budi", color: "rgb(214, 77, 77)", score: 200 },
    2: { name: "Iwan", color: "rgb(87, 77, 226)", score: 200 }
};

window.onload = () => {
    game()
}

function game() {
    welcomePage.style.display = "none";
    formPage.style.display = "none";
    startGamePage.style.display = "none";
    gameoverPage.style.display = "none"

    if (gameStatus == "WELCOME") {
        welcomePage.style.display = "block"
    }
    if (gameStatus == "FORM") {
        formPage.style.display = "block"

    }
    if (gameStatus == "STARTGAME") {
        startGamePage.style.display = "block"

        createHexagon();
        renderLeaderboard("ingame-leaderboard-list");
    }

    if (gameStatus == "GAMEOVER") {
        gameoverPage.style.display = "block"
        renderLeaderboard("gameover-leaderboard-list");
    }
}



function createHexagon() {
    changeNumber()

    // Reset board DOM
    let board = document.getElementById("board");
    board.innerHTML = "";
    boardState = [];
    currentPlayer = 1;

    let totalWidth = colStep * col;
    let totalHeight = rowStep * row;

    board.style.width = totalWidth + "px";
    board.style.height = totalHeight + "px";

    if (level == "easy") disabledHexagon = 4;
    if (level == "medium") disabledHexagon = 6;
    if (level == "hard") disabledHexagon = 8;

    document.getElementById("namePlayer1").innerText = players[1].name;
    document.getElementById("namePlayer2").innerText = players[2].name;

    for (let r = 0; r < row; r++) {
        boardState[r] = [];
        for (let c = 0; c < col; c++) {
            boardState[r][c] = { player: null, number: null }
            let offsetX = (r % 2 === 1) ? colStep * .5 : 0;
            let x = colStep * c + offsetX;
            let y = rowStep * r;

            let outer = document.createElement("div");
            outer.classList.add("hex-outer")
            outer.style.width = hexSize + "px";
            outer.style.height = hexSize + "px";
            outer.style.left = x + "px";
            outer.style.top = y + "px";



            let inner = document.createElement("div");
            inner.classList.add("hex-inner");
            inner.style.width = hexSize - borderSize * 2 + "px";
            inner.style.height = hexSize - borderSize * 2 + "px";
            inner.dataset.row = r;
            inner.dataset.col = c;
            inner.dataset.isActive = "false"

            inner.addEventListener("mousemove", () => {
                if (!boardState[r][c].player && inner.dataset.isActive != "true") {
                    if (mode == "bot") {
                        if (currentPlayer == 1) {
                            inner.style.backgroundColor = players[currentPlayer].color
                            inner.innerText = currentRandomNumber;
                        }
                    } else {
                        inner.style.backgroundColor = players[currentPlayer].color
                        inner.innerText = currentRandomNumber;
                    }
                }
            })

            inner.addEventListener("mouseleave", () => {
                if (!boardState[r][c].player && inner.dataset.isActive != "true") {
                    if (mode == "bot") {
                        if (currentPlayer == 1) {
                            inner.style.backgroundColor = "rgb(32, 32, 32)";
                            inner.innerText = "";
                        }
                    } else {
                        inner.style.backgroundColor = "rgb(32, 32, 32)";
                        inner.innerText = "";
                    }
                }
            })

            inner.addEventListener("click", () => {
                if (!boardState[r][c].player && inner.dataset.isActive != "true") {
                    if (mode == "bot") {
                        if (currentPlayer == 1) {
                            handleClickHex(inner)
                        }
                    } else {
                        handleClickHex(inner)
                    }
                }
            });


            outer.append(inner);
            board.append(outer);
        }
    }

    let loopDisabled = 0;
    while (loopDisabled < disabledHexagon) {
        let randomR = Math.floor(Math.random() * row);
        let randomC = Math.floor(Math.random() * col);

        let randomHex = document.querySelector(`.hex-inner[data-row="${randomR}"][data-col="${randomC}"]`);

        if (randomHex.dataset.isActive != "true") {
            randomHex.dataset.isActive = "true";
            randomHex.classList.add("hex-disabled");
            loopDisabled++;
        }
    }
}

function changeNumber() {
    currentRandomNumber = Math.floor(Math.random() * 20) + 1;
    hexCurrentNumber.innerText = currentRandomNumber;
    hexCurrentNumber.style.backgroundColor = players[currentPlayer].color;
}

function handleClickHex(hex) {
    hex.innerText = currentRandomNumber;
    hex.style.backgroundColor = players[currentPlayer].color;
    hex.dataset.isActive = 'true'
    let r = hex.dataset.row;
    let c = hex.dataset.col;
    boardState[r][c] = {
        player: players[currentPlayer].name,
        number: currentRandomNumber
    };

    processNeighborEffects(r, c);
    calculateNumber();

    if (checkGameOver()) {
        return;
    }

    currentPlayer = (currentPlayer == 1) ? 2 : 1;
    if (mode == "bot" && currentPlayer == 2) {
        clickBot();
    }
    changeNumber();
}

function calculateNumber() {
    let totalNumberPlayer1 = 0;
    let totalNumberPlayer2 = 0;

    for (let i = 0; i < boardState.length; i++) {
        for (let j = 0; j < boardState[i].length; j++) {
            if (boardState[i][j].player == players[1].name) {
                totalNumberPlayer1 += parseInt(boardState[i][j].number);
            } else if (boardState[i][j].player == players[2].name) {
                totalNumberPlayer2 += parseInt(boardState[i][j].number);
            }
        }
    }

    document.getElementById("numberPlayer1").innerText = totalNumberPlayer1
    document.getElementById("numberPlayer2").innerText = totalNumberPlayer2

    return { p1: totalNumberPlayer1, p2: totalNumberPlayer2 };
}

function clickBot() {
    let emptyHexes = [];
    for (let r = 0; r < row; r++) {
        for (let c = 0; c < col; c++) {
            let hex = document.querySelector(`.hex-inner[data-row="${r}"][data-col="${c}"]`);
            if (hex && hex.dataset.isActive !== "true" && !boardState[r][c].player) {
                emptyHexes.push(hex);
            }
        }
    }

    if (emptyHexes.length === 0) return;

    for (let i = emptyHexes.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [emptyHexes[i], emptyHexes[j]] = [emptyHexes[j], emptyHexes[i]];
    }

    const previewCount = 8;
    const previews = emptyHexes.slice(0, previewCount);
    const finalHex = emptyHexes[previewCount] ?? previews[previews.length - 1];

    let step = 0;
    let lastHex = null;
    const delay = 200;

    const interval = setInterval(() => {
        if (lastHex) lastHex.classList.remove("hex-bot-temporary");

        if (step < previews.length) {
            previews[step].classList.add("hex-bot-temporary");
            lastHex = previews[step];
            step++;
        } else {
            clearInterval(interval);
            setTimeout(() => {
                if (lastHex) lastHex.classList.remove("hex-bot-temporary");
                handleClickHex(finalHex);
            }, delay);
        }
    }, delay);
}

function getNeighbors(r, c) {
    r = parseInt(r);
    c = parseInt(c);

    let neighbors = [];

    if (r % 2 === 0) {
        neighbors = [
            [r - 1, c - 1],
            [r - 1, c],
            [r, c - 1],
            [r, c + 1],
            [r + 1, c - 1],
            [r + 1, c],
        ];
    } else {
        neighbors = [
            [r - 1, c],
            [r - 1, c + 1],
            [r, c - 1],
            [r, c + 1],
            [r + 1, c],
            [r + 1, c + 1],
        ];
    }

    return neighbors.filter(([nr, nc]) =>
        nr >= 0 && nr < row && nc >= 0 && nc < col
    );
}

function processNeighborEffects(r, c) {
    r = parseInt(r);
    c = parseInt(c);

    const currentPlayerName = players[currentPlayer].name;
    const currentPlayerColor = players[currentPlayer].color;
    const placedNumber = boardState[r][c].number;

    const neighbors = getNeighbors(r, c);

    neighbors.forEach(([nr, nc]) => {
        const neighborState = boardState[nr][nc];

        if (!neighborState.player) return;

        const neighborHex = document.querySelector(
            `.hex-inner[data-row="${nr}"][data-col="${nc}"]`
        );
        if (!neighborHex || neighborHex.classList.contains("hex-disabled")) return;

        if (neighborState.player === currentPlayerName) {
            neighborState.number += 1;
            neighborHex.innerText = neighborState.number;
        } else {
            if (placedNumber > neighborState.number) {
                neighborState.player = currentPlayerName;
                neighborHex.style.backgroundColor = currentPlayerColor;
            }
        }
    });
}

function checkGameOver() {
    for (let r = 0; r < row; r++) {
        for (let c = 0; c < col; c++) {
            let hex = document.querySelector(`.hex-inner[data-row="${r}"][data-col="${c}"]`)
            if (!hex.classList.contains("hex-disabled") && !boardState[r][c].player) {
                return false;
            }
        }
    }

    gameOver();
    return true;
}

// ─── LEADERBOARD FUNCTIONS ────────────────────────────────────────────────────

function saveToLeaderboard() {
    const scores = calculateNumber();

    let winner;
    if (scores.p1 > scores.p2) {
        winner = players[1].name;
    } else if (scores.p2 > scores.p1) {
        winner = players[2].name;
    } else {
        winner = "Draw";
    }

    const entry = {
        date: new Date().toLocaleString("id-ID"),
        player1: players[1].name,
        player2: players[2].name,
        score1: scores.p1,
        score2: scores.p2,
        winner: winner,
        level: level,
        mode: mode
    };

    // Ambil data lama, tambah entry baru, simpan kembali
    let history = JSON.parse(localStorage.getItem("hexaria_leaderboard") || "[]");
    history.unshift(entry); // terbaru di atas
    if (history.length > 20) history = history.slice(0, 20); // max 20 entri
    localStorage.setItem("hexaria_leaderboard", JSON.stringify(history));
}

function renderLeaderboard(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let history = JSON.parse(localStorage.getItem("hexaria_leaderboard") || "[]");

    if (history.length === 0) {
        container.innerHTML = `<p style="color: rgb(150,150,150); font-size: 13px; padding: 10px;">Belum ada riwayat permainan.</p>`;
        return;
    }

    container.innerHTML = "";

    history.forEach((entry, i) => {
        const card = document.createElement("div");
        card.classList.add("leaderboard-card");

        const winnerColor = entry.winner === entry.player1
            ? "rgb(214, 77, 77)"
            : entry.winner === entry.player2
                ? "rgb(87, 77, 226)"
                : "rgb(180,180,180)";

        card.innerHTML = `
            <div class="lb-rank">#${i + 1}</div>
            <div class="lb-winner" style="color: ${winnerColor};">
                ${entry.winner === "Draw" ? "🤝 Draw" : "🏆 " + entry.winner}
            </div>
            <div class="lb-scores">
                <span style="color: rgb(214,77,77);">${entry.player1}: ${entry.score1}</span>
                <span style="color: rgb(150,150,150);">vs</span>
                <span style="color: rgb(87,77,226);">${entry.player2}: ${entry.score2}</span>
            </div>
            <div class="lb-meta">
                <span class="lb-badge lb-level">${entry.level}</span>
                <span class="lb-badge lb-mode">${entry.mode === "bot" ? "VS Bot" : "2 Player"}</span>
            </div>
            <div class="lb-date">${entry.date}</div>
        `;

        container.appendChild(card);
    });
}

function gameOver() {
    saveToLeaderboard();
    gameStatus = "GAMEOVER";
    game();

 
    const scores = JSON.parse(localStorage.getItem("hexaria_leaderboard") || "[]")[0];
    const resultEl = document.getElementById("gameover-result");
    if (resultEl && scores) {
        let winnerText = "";
        if (scores.winner === "Draw") {
            winnerText = `<span style="color: rgb(180,180,180);">🤝 Seri!</span>`;
        } else {
            const winnerColor = scores.winner === scores.player1 ? "rgb(214,77,77)" : "rgb(87,77,226)";
            winnerText = `<span style="color:${winnerColor};">🏆 ${scores.winner} Menang!</span>`;
        }
        resultEl.innerHTML = `
            ${winnerText}
            <div style="margin-top:10px; font-size:16px; color: rgba(255,255,255,0.7);">
                <span style="color:rgb(214,77,77);">${scores.player1}: ${scores.score1}</span>
                &nbsp;vs&nbsp;
                <span style="color:rgb(87,77,226);">${scores.player2}: ${scores.score2}</span>
            </div>
        `;
    }
}

function restartGame() {
    gameStatus = "FORM";
    game();
}