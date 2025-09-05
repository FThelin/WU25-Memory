//Hämta element
const gameboard = document.querySelector(".gameboard");
const timer = document.querySelector(".timer p");
const startButton = document.querySelector(".timer button");
const highscoreList = document.querySelector(".highscores");

//Globala variabler
let seconds = 0;
let interval;
let cardsClicked = [];

//Data
const cards = [
  {
    id: 1,
    color: "lightblue",
    faceUp: false,
    paired: false,
  },
  {
    id: 2,
    color: "lightblue",
    faceUp: false,
    paired: false,
  },
  {
    id: 3,
    color: "lightgreen",
    faceUp: false,
    paired: false,
  },
  {
    id: 4,
    color: "lightgreen",
    faceUp: false,
    paired: false,
  },
  {
    id: 5,
    color: "pink",
    faceUp: false,
    paired: false,
  },
  {
    id: 6,
    color: "pink",
    faceUp: false,
    paired: false,
  },
  {
    id: 7,
    color: "yellow",
    faceUp: false,
    paired: false,
  },
  {
    id: 8,
    color: "yellow",
    faceUp: false,
    paired: false,
  },
];

//Funktioner
function startGame() {
  //Scramble cards
  cards.sort(() => Math.random() - 0.5);

  startTimer();
  printCards();
}

function resetGame() {}

function startTimer() {
  interval = setInterval(() => {
    seconds++;

    timer.textContent = seconds.toString() + "s";
  }, 1000);
}

function stopTimer() {
  clearInterval(interval);
}

function clickCard(id) {
  const card = cards.find((card) => card.id === id);
  card.faceUp = true;
  printCards();
  cardsClicked.push(card);

  if (cardsClicked.length === 2) {
    checkIfPair();
  }
}

function printCards() {
  gameboard.innerHTML = "";

  for (const card of cards) {
    const memoryCard = document.createElement("div");
    memoryCard.classList.add("card");
    gameboard.appendChild(memoryCard);

    if (card.paired || card.faceUp) {
      memoryCard.style.backgroundColor = card.color;
    } else {
      memoryCard.style.backgroundColor = "rgb(163, 113, 210)";
    }

    memoryCard.addEventListener("click", () => clickCard(card.id));
  }
}

function printHighscores() {}

function checkIfPair() {
  if (cardsClicked[0].color === cardsClicked[1].color) {
    cardsClicked[0].paired = true;
    cardsClicked[1].paired = true;

    checkIfAllPaired();
  }

  setTimeout(() => {
    cards.forEach((card) => (card.faceUp = false));
    printCards();
  }, 500);

  cardsClicked = [];
}

function checkIfAllPaired() {
  const isAllPaired = cards.every((card) => card.paired);

  if (isAllPaired) {
    stopTimer();
  }
}

//Eventlyssnare
startButton.addEventListener("click", startGame);
