// ===== 1. The questions =====
// Each question has: the text, the choices, the index of the correct choice,
// and a short explanation shown after answering.
const questions = [
  {
    question: "Which Python function shows text on the screen?",
    choices: ["input()", "print()", "int()", "len()"],
    correct: 1,
    explain: "print() displays output. input() reads what the user types."
  },
  {
    question: "What does int(\"7\") return in Python?",
    choices: ["\"7\"", "7.0", "7", "An error"],
    correct: 2,
    explain: "int() converts the text \"7\" into the whole number 7."
  },
  {
    question: "Which block runs only when an error happens?",
    choices: ["try", "except", "while", "if"],
    correct: 1,
    explain: "Code in except runs only if the code in try causes an error."
  },
  {
    question: "Which HTML tag makes the largest heading?",
    choices: ["<h6>", "<head>", "<h1>", "<p>"],
    correct: 2,
    explain: "<h1> is the main and largest heading. <h6> is the smallest."
  },
  {
    question: "Where do we put the <link> tag for a CSS file?",
    choices: ["Inside <head>", "Inside <footer>", "At the end of the CSS file", "Inside <h1>"],
    correct: 0,
    explain: "<link rel=\"stylesheet\" href=\"style.css\"> goes inside <head>."
  },
  {
    question: "In  h1 { color: blue; }  what is \"color\"?",
    choices: ["The selector", "The value", "The property", "The tag"],
    correct: 2,
    explain: "h1 is the selector, color is the property and blue is the value."
  },
  {
    question: "Which JavaScript keyword creates a variable that can change?",
    choices: ["const", "let", "print", "def"],
    correct: 1,
    explain: "let creates a variable we can change. const cannot be reassigned."
  },
  {
    question: "What is the index of the FIRST item in a list or array?",
    choices: ["1", "0", "-1", "It depends"],
    correct: 1,
    explain: "Counting starts at 0 in both Python and JavaScript."
  }
];

// ===== 2. Get the page elements =====
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionText = document.getElementById("question");
const answersBox = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const progressText = document.getElementById("progress-text");
const progressBar = document.getElementById("progress-bar");
const scoreText = document.getElementById("score-text");

// ===== 3. Game state =====
let current = 0;
let score = 0;

document.getElementById("total-questions").textContent = questions.length;

// ===== 4. Helpers =====
function showScreen(screen) {
  [startScreen, quizScreen, resultScreen].forEach(function (s) {
    s.classList.remove("active");
  });
  screen.classList.add("active");
}

function startQuiz() {
  current = 0;
  score = 0;
  showScreen(quizScreen);
  showQuestion();
}

function showQuestion() {
  const q = questions[current];

  progressText.textContent = "Question " + (current + 1) + " of " + questions.length;
  progressBar.style.width = (current / questions.length) * 100 + "%";
  scoreText.textContent = "Score: " + score;

  questionText.textContent = q.question;
  feedback.textContent = "";
  nextBtn.classList.add("hidden");
  answersBox.innerHTML = "";

  q.choices.forEach(function (choice, index) {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = choice;
    button.addEventListener("click", function () {
      checkAnswer(index);
    });
    answersBox.appendChild(button);
  });
}

function checkAnswer(chosen) {
  const q = questions[current];
  const buttons = answersBox.querySelectorAll(".answer");

  // Lock all buttons and show the correct one in green
  buttons.forEach(function (button) { button.disabled = true; });
  buttons[q.correct].classList.add("correct");

  if (chosen === q.correct) {
    score++;
    feedback.textContent = "Correct! " + q.explain;
  } else {
    buttons[chosen].classList.add("wrong");
    feedback.textContent = "Not quite. " + q.explain;
  }

  scoreText.textContent = "Score: " + score;
  nextBtn.textContent = current === questions.length - 1 ? "See Result" : "Next";
  nextBtn.classList.remove("hidden");
}

function nextQuestion() {
  current++;
  if (current < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  progressBar.style.width = "100%";
  showScreen(resultScreen);

  document.getElementById("final-score").textContent = score;
  document.getElementById("final-total").textContent = questions.length;

  const percent = score / questions.length;
  let title, message;
  if (percent === 1) {
    title = "Perfect score!";
    message = "You know your basics really well.";
  } else if (percent >= 0.6) {
    title = "Great job!";
    message = "Review the questions you missed and try again.";
  } else {
    title = "Keep practicing!";
    message = "Every programmer starts here. Try once more.";
  }
  document.getElementById("result-title").textContent = title;
  document.getElementById("result-message").textContent = message;
}

// ===== 5. Events =====
document.getElementById("start-btn").addEventListener("click", startQuiz);
document.getElementById("restart-btn").addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
