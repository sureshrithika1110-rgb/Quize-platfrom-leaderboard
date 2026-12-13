
const questions = [
    {
        question: "Which language is used for web page structure?",
        options: ["CSS", "HTML", "Python", "Java"],
        answer: "HTML"
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "Java", "CSS", "C++"],
        answer: "CSS"
    },
    {
        question: "Which language adds interactivity to websites?",
        options: ["JavaScript", "HTML", "SQL", "CSS"],
        answer: "JavaScript"
    },
    {
        question: "Which company developed Java?",
        options: ["Microsoft", "Google", "Apple", "Sun Microsystems"],
        answer: "Sun Microsystems"
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "##", "<!--", "**"],
        answer: "//"
    }
];

let currentQuestion = 0;
let score = 0;
let selected = false;

function showQuestion() {
    selected = false;

    const q = questions[currentQuestion];
    document.getElementById("question").textContent = q.question;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach(option => {
        const btn = document.createElement("button");
        btn.textContent = option;

        btn.onclick = () => {
            if (selected) return;
            selected = true;

            if (option === q.answer) {
                score++;
                btn.style.background = "green";
            } else {
                btn.style.background = "red";
            }
        };

        optionsDiv.appendChild(btn);
    });
}

document.getElementById("nextBtn").onclick = () => {
    if (!selected) {
        alert("Please select an answer!");
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        document.getElementById("quiz").style.display = "none";
        document.getElementById("result").style.display = "block";
        document.getElementById("score").textContent =
            "Your Score: " + score + " / " + questions.length;
        showLeaderboard();
    }
};

function saveScore() {
    const name = document.getElementById("playerName").value.trim();

    if (!name) {
        alert("Please enter your name!");
        return;
    }

    let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];

    leaderboard.push({ name: name, score: score });
    leaderboard.sort((a, b) => b.score - a.score);

    localStorage.setItem("leaderboard", JSON.stringify(leaderboard));

    document.getElementById("playerName").value = "";
    showLeaderboard();
}

function showLeaderboard() {
    const leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
    const list = document.getElementById("leaderboard");

    list.innerHTML = "";

    leaderboard.slice(0, 10).forEach(player => {
        const li = document.createElement("li");
        li.textContent = player.name + " - " + player.score + " points";
        list.appendChild(li);
    });
}

showQuestion();
