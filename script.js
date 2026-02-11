/* =========================
   PUZZLE LOGIC
========================= */
const puzzles = [
    { question: "Arrange the letters 💕", instruction: "Form the message", answer: "ILOVEUCHARLES" },
    { question: "Who loves you the most? 💖", instruction: "Arrange the letters", answer: "CHARLES" },
    { question: "What word means forever together? ✨", instruction: "Arrange the letters", answer: "ALWAYS" },
    { question: "Final question 💌", instruction: "Arrange the letters", answer: "AIREEN" }
];

let currentStage = 0;
let selected = "";

const puzzleDiv = document.getElementById("puzzle");
const lettersDiv = document.getElementById("letters");
const answerDiv = document.getElementById("answer");

function shuffle(array) { return array.sort(() => Math.random() - 0.5); }

function loadPuzzle() {
    const stage = puzzles[currentStage];
    puzzleDiv.querySelector("h1").textContent = stage.question;
    puzzleDiv.querySelector("p").textContent = stage.instruction;

    lettersDiv.innerHTML = "";
    answerDiv.textContent = "";
    selected = "";

    shuffle(stage.answer.split("")).forEach(letter => {
        const span = document.createElement("span");
        span.textContent = letter;
        span.onclick = () => {
            selected += letter;
            answerDiv.textContent = selected;
            span.classList.add("used");
            span.onclick = null;
        };
        lettersDiv.appendChild(span);
    });
}

function checkAnswer() {
    const correct = puzzles[currentStage].answer;
    if (selected === correct) {
        currentStage++;
        if (currentStage < puzzles.length) { loadPuzzle(); }
        else { puzzleDiv.style.display = "none"; document.getElementById("letter").classList.add("show"); }
    } else { alert("Not quite right 💔 Try again."); }
}

function resetPuzzle() { loadPuzzle(); }

loadPuzzle();

/* =========================
   DAISY FLOWERS
========================= */
const garden = document.querySelector(".garden");

function createFlower() {
    const flower = document.createElement("div");
    flower.className = "flower";
    flower.style.left = Math.random() * window.innerWidth + "px";

    const head = document.createElement("div");
    head.className = "flower-head";

    for (let i = 0; i < 12; i++) {
        const petal = document.createElement("div");
        petal.className = "petal";
        petal.style.transform = `rotate(${i*30}deg) translateX(-50%)`;
        head.appendChild(petal);
    }

    const center = document.createElement("div");
    center.className = "center";
    head.appendChild(center);

    const stem = document.createElement("div");
    stem.className = "stem";

    flower.appendChild(head);
    flower.appendChild(stem);
    garden.appendChild(flower);

    setTimeout(() => flower.remove(), 6000);
}

setInterval(createFlower, 1200);

/* =========================
   FLOATING EMOJIS + BIG TEXT + GIANT BOUQUET
========================= */
const flowerEmojis = ["🌸","🌺","🌷","🌻","💐","🌼"];
const floatingWords = ["I", "LOVE", "U", "AIREEN"];
const bouquetEmoji = "💐"; // Giant bouquet

function createEmojiFlower() {
    const emoji = document.createElement("div");
    emoji.className = "emoji-flower";

    // Randomly spawn giant bouquet (15% chance)
    if (Math.random() < 0.15) {
        emoji.textContent = bouquetEmoji;
        emoji.style.fontSize = (80 + Math.random() * 40) + "px"; // extra huge
    } else {
        emoji.textContent = flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)];
        emoji.style.fontSize = (30 + Math.random() * 20) + "px"; // normal size
    }

    emoji.style.left = Math.random() * window.innerWidth + "px";
    garden.appendChild(emoji);

    setTimeout(() => emoji.remove(), 8000);
}

function createFloatingText() {
    const textDiv = document.createElement("div");
    textDiv.className = "floating-text";
    textDiv.textContent = floatingWords.join(" ");
    textDiv.style.left = Math.random() * (window.innerWidth - 300) + "px";
    garden.appendChild(textDiv);
    setTimeout(() => textDiv.remove(), 8000);
}

setInterval(createEmojiFlower, 1200);
setInterval(createFloatingText, 4000);
