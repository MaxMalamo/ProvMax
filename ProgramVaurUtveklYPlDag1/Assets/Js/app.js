let currentScore = 0;
let totalScore = 0;

const fruits = [
    {name: "apple", src: "Assets/Images/apple.png", points: 1},
    {name: "banana", src: "Assets/Images/banana.png", points: 2},
    {name: "grape", src: "Assets/Images/grape.png", points: 3},
    {name: "crown", src: "Assets/Images/crown.png", points: 5}
];

// 🎲 Random fruit
function getRandomFruit() {
    return fruits[Math.floor(Math.random() * fruits.length)];
}

// 🔄 Spin
function spinWheel() {

    let f1 = getRandomFruit();
    let f2 = getRandomFruit();
    let f3 = getRandomFruit();

    const col1 = document.getElementById("col1");
    const col2 = document.getElementById("col2");
    const col3 = document.getElementById("col3");

    // sätt bilder
    col1.src = f1.src;
    col2.src = f2.src;
    col3.src = f3.src;

    // ta bort gamla bonus-ramar
    col1.classList.remove("bonus");
    col2.classList.remove("bonus");
    col3.classList.remove("bonus");

    // lägg till bonus-ram om crown
    if (f1.name === "crown") col1.classList.add("bonus");
    if (f2.name === "crown") col2.classList.add("bonus");
    if (f3.name === "crown") col3.classList.add("bonus");

    checkWin(f1, f2, f3);

    playSpinSound();
}

// 🧮 Kolla vinst
function checkWin(f1, f2, f3) {

    currentScore = 0;
    let win = false;

    // bredvid varandra
    if (f1.name === f2.name) {
        currentScore += f1.points;
        win = true;
    }

    if (f2.name === f3.name) {
        currentScore += f2.points;
        win = true;
    }

    // 👑 bonus crown
    if (
        (f1.name === "crown" && f2.name === "crown") ||
        (f2.name === "crown" && f3.name === "crown")
    ) {
        currentScore += 5;
        playBonusSound();
    }

    // spela poäng-ljud
    if (win) {
        playPointsSound();
    }

    totalScore += currentScore;

    updateScoreDisplay();
}

// 🔢 Uppdatera UI
function updateScoreDisplay() {
    document.getElementById("currentScore").textContent = currentScore;
    document.getElementById("totalScore").textContent = totalScore;
}

// 🔊 Ljud
function playSpinSound() {
    new Audio("Assets/Sounds/FruitWheel.mp3").play();
}

function playPointsSound() {
    new Audio("Assets/Sounds/Points.mp3").play();
}

function playBonusSound() {
    new Audio("Assets/Sounds/BonusSound.mp3").play();
}

// 🖱️ Klick
document.getElementById("spin_button").addEventListener("click", spinWheel);