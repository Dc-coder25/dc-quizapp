const questions = [
  {
    question: "Quel langage est utilisé pour styliser une page web ?",
    options: ["HTML", "CSS", "JavaScript", "Python"],
    answer: "CSS"
  },
  {
    question: "React est une bibliothèque développée par ?",
    options: ["Google", "Facebook", "Microsoft", "Amazon"],
    answer: "Facebook"
  },
  {
    question: "Quel langage est principalement utilisé côté serveur ?",
    options: ["PHP", "CSS", "HTML", "Photoshop"],
    answer: "PHP"
  }
];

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
      nextBtn.click(); // passe à la question suivante automatiquement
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
  current = 0;
  score = 0;
  quizEl.classList.remove("hidden");
  resultEl.classList.add("hidden");
  loadQuestion();
});

loadQuestion();
