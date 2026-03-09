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

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");
const quizEl = document.getElementById("quiz");
const scoreEl = document.getElementById("score");
const progressEl = document.getElementById("progress");
const restartBtn = document.getElementById("restart-btn");

let timer;
const timerEl = document.createElement("div");
timerEl.id = "timer";
document.querySelector(".quiz-footer").prepend(timerEl);

function startTimer() {
  let timeLeft = 15;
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
}

nextBtn.addEventListener("click", () => {
  current++;
  if (current < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  quizEl.classList.add("hidden");
  resultEl.classList.remove("hidden");
  scoreEl.textContent = `Votre score : ${score} / ${questions.length} (${Math.round((score/questions.length)*100)}%)`;
  localStorage.setItem("lastScore", score);
}

restartBtn.addEventListener("click", () => {
  current = 0;
  score = 0;
  quizEl.classList.remove("hidden");
  resultEl.classList.add("hidden");
  loadQuestion();
});

loadQuestion();
