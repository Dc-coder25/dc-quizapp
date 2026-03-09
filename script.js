// Banque de questions en français
const questionBank = {
  sport: [
    { question: "Combien de joueurs dans une équipe de football ?", options: ["9", "10", "11", "12"], answer: "11" },
    { question: "Qui a remporté la Coupe du Monde 2018 ?", options: ["Allemagne", "France", "Brésil", "Argentine"], answer: "France" },
    { question: "Combien de minutes dure un match de football ?", options: ["60", "90", "100", "120"], answer: "90" },
    { question: "Quel pays a inventé le judo ?", options: ["Chine", "Japon", "Corée", "Thaïlande"], answer: "Japon" },
    { question: "Combien de joueurs dans une équipe de basket ?", options: ["4", "5", "6", "7"], answer: "5" },
    // ... ajoute 15 autres questions sport
  ],
  math: [
    { question: "Résultat de 12 x 12 ?", options: ["124", "144", "122", "132"], answer: "144" },
    { question: "Quelle est la racine carrée de 81 ?", options: ["7", "8", "9", "10"], answer: "9" },
    { question: "Résultat de 7 + 8 ?", options: ["14", "15", "16", "17"], answer: "15" },
    { question: "Résultat de 100 / 25 ?", options: ["2", "3", "4", "5"], answer: "4" },
    { question: "Résultat de 2^5 ?", options: ["16", "32", "64", "128"], answer: "32" },
    // ... ajoute 15 autres questions math
  ],
  science: [
    { question: "Quel est l’élément chimique O ?", options: ["Or", "Oxygène", "Osmium", "Ozone"], answer: "Oxygène" },
    { question: "Planète la plus proche du Soleil ?", options: ["Mars", "Venus", "Mercure", "Terre"], answer: "Mercure" },
    // ... 18 autres questions science
  ],
  histoire: [
    { question: "En quelle année a eu lieu la Révolution française ?", options: ["1789", "1804", "1776", "1914"], answer: "1789" },
    { question: "Qui était Napoléon Bonaparte ?", options: ["Un roi", "Un empereur", "Un président", "Un philosophe"], answer: "Un empereur" },
    // ... 18 autres questions histoire
  ],
  geographie: [
    { question: "Capitale de Madagascar ?", options: ["Antananarivo", "Majunga", "Fianarantsoa", "Tamatave"], answer: "Antananarivo" },
    { question: "Plus grand désert du monde ?", options: ["Sahara", "Gobi", "Kalahari", "Arctique"], answer: "Sahara" },
    // ... 18 autres questions géographie
  ],
  musique: [
    { question: "Qui est surnommé le Roi de la Pop ?", options: ["Elvis Presley", "Michael Jackson", "Prince", "Madonna"], answer: "Michael Jackson" },
    { question: "Instrument avec 6 cordes ?", options: ["Violon", "Guitare", "Basse", "Ukulélé"], answer: "Guitare" },
    // ... 18 autres questions musique
  ],
  cinema: [
    { question: "Qui a réalisé Titanic ?", options: ["Steven Spielberg", "James Cameron", "Ridley Scott", "Peter Jackson"], answer: "James Cameron" },
    { question: "Film avec Harry Potter ?", options: ["Le Seigneur des Anneaux", "Harry Potter", "Star Wars", "Matrix"], answer: "Harry Potter" },
    // ... 18 autres questions cinéma
  ],
  technologie: [
    { question: "Langage utilisé pour le web ?", options: ["Python", "JavaScript", "C++", "Java"], answer: "JavaScript" },
    { question: "Entreprise qui développe Windows ?", options: ["Apple", "Microsoft", "Google", "IBM"], answer: "Microsoft" },
    // ... 18 autres questions technologie
  ],
  culture: [
    { question: "Quelle est la langue la plus parlée au monde ?", options: ["Anglais", "Espagnol", "Mandarin", "Hindi"], answer: "Mandarin" },
    { question: "Jeu de société avec 64 cases ?", options: ["Échecs", "Dames", "Monopoly", "Scrabble"], answer: "Échecs" },
    // ... 18 autres questions culture
  ],
  litterature: [
    { question: "Qui a écrit Les Misérables ?", options: ["Victor Hugo", "Molière", "Balzac", "Zola"], answer: "Victor Hugo" },
    { question: "Auteur de Roméo et Juliette ?", options: ["Shakespeare", "Hugo", "Goethe", "Corneille"], answer: "Shakespeare" },
    // ... 18 autres questions littérature
  ]
};

let questions = [];
let current = 0;
let score = 0;
let timer;
const timeLimit = 15;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");
const quizEl = document.getElementById("quiz");
const scoreEl = document.getElementById("score");
const progressEl = document.getElementById("progress");
const timerEl = document.getElementById("timer");
const restartBtn = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress-bar");
const themeSelect = document.getElementById("theme-select");

function startQuiz(theme) {
  questions = questionBank[theme];
  current = 0;
  score = 0;
  themeSelect.classList.add("hidden");
  quizEl.classList.remove("hidden");
  loadQuestion();
}

function loadQuestion() {
  clearInterval(timer);
  const q = questions[current];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.classList.add("btn");
    btn.addEventListener("click", () => checkAnswer(btn, opt));
    optionsEl.appendChild(btn);
  });
  progressEl.textContent = `Question ${current + 1} / ${questions.length}`;
  updateProgressBar();
  startTimer();
}

function checkAnswer(button, answer) {
  const correct = questions[current].answer;
  if (answer === correct) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("wrong");
  }
  Array.from(optionsEl.children).forEach(btn => btn.disabled = true);
  clearInterval(timer);
}

nextBtn.addEventListener("click", () => {
  current++;
  if (current < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function startTimer() {
  let timeLeft = timeLimit;
  timerEl.textContent = `Temps restant : ${timeLeft}s`;
  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `Temps restant : ${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      nextBtn.click();
    }
  }, 1000);
}

function updateProgressBar() {
  const progressPercent = ((current) / questions.length) * 100;
  progressBar.style.width = `${progressPercent}%`;
}

function showResult() {
  quizEl.classList.add("hidden");
  resultEl.classList.remove("hidden");
  const percentage = Math.round((score / questions.length) * 100);
  let feedback = "";
  if (percentage === 100) feedback = "Excellent 👑";
  else if (percentage >= 70) feedback = "Bien joué 👍";
  else if (percentage >= 40) feedback = "Pas mal 😉";
  else feedback = "Peut mieux faire 💡";

  scoreEl.textContent = `Votre score : ${score} / ${questions.length} (${percentage}%) - ${feedback}`;
  localStorage.setItem("lastScore", percentage);
}

restartBtn.addEventListener("click", () => {
  resultEl.classList.add("hidden");
  themeSelect.classList.remove("hidden");
});
