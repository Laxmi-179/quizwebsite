const quizData = [

    {
        question: "What is the capital of India?",
        options: ["Mumbai", "Delhi", "Chennai", "Kolkata"],
        answer: 1
    },

    {
        question: "Which language is used for web pages?",
        options: ["Java", "Python", "HTML", "C++"],
        answer: 2
    },

    {
        question: "2 + 2 = ?",
        options: ["3", "4", "5", "6"],
        answer: 1
    },

    {
        question: "Which language is used to create web pages?",
        options: ["HTML", "Java", "Python", "C"],
        answer: 0
    },

    {
        question: "Which language is used for styling websites?",
        options: ["CSS", "C++", "Java", "Python"],
        answer: 0
    },

    {
        question: "Which symbol is used for comments in Java?",
        options: ["//", "**", "##", "$$"],
        answer: 0
    },

    {
        question: "Which company developed Java?",
        options: ["Google", "Microsoft", "Sun Microsystems", "Apple"],
        answer: 2
    },

    {
        question: "Which tag is used to create a button in HTML?",
        options: ["<button>", "<btn>", "<click>", "<input>"],
        answer: 0
    },

    {
        question: "Which device is used to move the cursor?",
        options: ["Keyboard", "Monitor", "Mouse", "Printer"],
        answer: 2
    },

    {
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Processing Unit",
            "Central Program Unit",
            "Control Processing Unit"
        ],
        answer: 0
    },

    {
        question: "Which language is mainly used for Android apps?",
        options: ["Java", "HTML", "C", "SQL"],
        answer: 0
    },

    {
        question: "Which key is used to refresh a webpage?",
        options: ["F1", "F5", "F10", "Esc"],
        answer: 1
    },

    {
        question: "Which part of computer stores data permanently?",
        options: ["RAM", "ROM", "CPU", "Cache"],
        answer: 1
    },

    {
        question: "Which company created Windows?",
        options: ["Google", "Apple", "Microsoft", "IBM"],
        answer: 2
    },

    {
        question: "Which language is used to add logic to websites?",
        options: ["CSS", "JavaScript", "HTML", "SQL"],
        answer: 1
    },

    {
        question: "Which is an input device?",
        options: ["Monitor", "Speaker", "Mouse", "Projector"],
        answer: 2
    },

    {
        question: "Which storage device is portable?",
        options: ["Pen Drive", "Motherboard", "CPU", "Monitor"],
        answer: 0
    },

    {
        question: "What does WWW stand for?",
        options: [
            "World Wide Web",
            "World Web Wide",
            "Wide World Web",
            "Web World Wide"
        ],
        answer: 0
    }
];

// Shuffle questions
quizData.sort(() => Math.random() - 0.5);

let currentQuestion = 0;
let score = 0;

let timeLeft = 10;
let timer;

// Load Question
function loadQuestion() {

    if (currentQuestion >= quizData.length) {
        showFinalScore();
        return;
    }

    document.getElementById("question").innerText =
        quizData[currentQuestion].question;

    let buttons = document.getElementsByClassName("option");

    for (let i = 0; i < buttons.length; i++) {

        buttons[i].innerText =
            quizData[currentQuestion].options[i];

        buttons[i].disabled = false;

        buttons[i].classList.remove("correct");
        buttons[i].classList.remove("wrong");
    }

    document.getElementById("result").innerText = "";

    startTimer();

    // Progress Bar
    let progress =
        ((currentQuestion + 1) / quizData.length) * 100;

    document.getElementById("progress").style.width =
        progress + "%";
}

// Timer
function startTimer() {

    clearInterval(timer);

    timeLeft = 10;

    document.getElementById("timer").innerText =
        "Time Left: " + timeLeft;

    timer = setInterval(function () {

        timeLeft--;

        document.getElementById("timer").innerText =
            "Time Left: " + timeLeft;

        if (timeLeft <= 0) {

            clearInterval(timer);

            nextQuestion();
        }

    }, 1000);
}

// Check Answer
function checkAnswer(selected) {

    clearInterval(timer);

    let buttons = document.getElementsByClassName("option");

    if (selected === quizData[currentQuestion].answer) {

        buttons[selected].classList.add("correct");

        document.getElementById("result").innerText =
            "Correct!";

        score++;

        document.getElementById("correctSound").play();

    } else {

        buttons[selected].classList.add("wrong");

        document.getElementById("result").innerText =
            "Wrong!";

        document.getElementById("wrongSound").play();
    }

    // Disable buttons
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
    }

    // High Score
    localStorage.setItem("highScore", score);

    document.getElementById("highScore").innerText =
        "High Score: " + localStorage.getItem("highScore");
}

// Next Question
function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < quizData.length) {

        loadQuestion();

    } else {

        showFinalScore();
    }
}

// Final Score + Certificate
function showFinalScore() {

    let percentage =
        Math.round((score / quizData.length) * 100);

    document.querySelector(".quiz-container").innerHTML =

        "<div class='certificate'>" +

        "<h1>🏆 Certificate of Completion</h1>" +

        "<h2>You Successfully Completed the Quiz!</h2>" +

        "<h3>Your Score: " + percentage + "%</h3>" +

        "<p>Presented To</p>" +

        "<h2>Student</h2>" +

        "<button onclick='restartQuiz()'>Restart Quiz</button>" +

        "</div>";
}

// Dark Mode
function toggleDarkMode() {

    document.body.classList.toggle("dark");
}

// Restart Quiz
function restartQuiz() {

    currentQuestion = 0;

    score = 0;

    quizData.sort(() => Math.random() - 0.5);

    loadQuestion();
}

// Start Quiz
loadQuestion();