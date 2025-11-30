/* =======================================================
   1️⃣ INTERACTIVE QUIZ
======================================================= */

// Quiz Data
const questions = [
    {
        question: "Which HTML tag is used for largest heading?",
        options: ["<h6>", "<h1>", "<header>", "<p>"],
        answer: "<h1>"
    },
    {
        question: "Which language runs in the browser?",
        options: ["Python", "Java", "C++", "JavaScript"],
        answer: "JavaScript"
    },
    {
        question: "Which property makes a layout responsive?",
        options: ["padding", "position", "media queries", "border"],
        answer: "media queries"
    }
];

let currentQuestion = 0;

// Show question
function loadQuestion() {
    let q = questions[currentQuestion];

    document.getElementById("quizContainer").innerHTML = `
        <h3>${q.question}</h3>
        ${q.options
            .map(opt => `<button class="quizOption">${opt}</button>`)
            .join("")}
    `;

    document.querySelectorAll(".quizOption").forEach(btn => {
        btn.addEventListener("click", function () {
            if (this.textContent === q.answer) {
                document.getElementById("quizResult").textContent = "Correct!";
                document.getElementById("quizResult").style.color = "green";
            } else {
                document.getElementById("quizResult").textContent = "Wrong!";
                document.getElementById("quizResult").style.color = "red";
            }
        });
    });
}

loadQuestion();

// Next Question Button
document.getElementById("nextBtn").addEventListener("click", () => {
    currentQuestion++;
    if (currentQuestion >= questions.length) {
        document.getElementById("quizResult").textContent = "Quiz Completed!";
        document.getElementById("quizContainer").innerHTML = "";
        document.getElementById("nextBtn").style.display = "none";
    } else {
        loadQuestion();
        document.getElementById("quizResult").textContent = "";
    }
});


/* =======================================================
   2️⃣ IMAGE CAROUSEL
======================================================= */
let imageIndex = 1;

document.getElementById("nextImageBtn").addEventListener("click", () => {
    imageIndex++;
    document.getElementById("carouselImage").src =
        `https://picsum.photos/500/300?random=${imageIndex}`;
});

document.getElementById("prevBtn").addEventListener("click", () => {
    if (imageIndex > 1) imageIndex--;
    document.getElementById("carouselImage").src =
        `https://picsum.photos/500/300?random=${imageIndex}`;
});


/* =======================================================
   3️⃣ API FETCH – Jokes + Weather
======================================================= */

// JOKE API
document.getElementById("jokeBtn").addEventListener("click", async () => {
    let res = await fetch("https://official-joke-api.appspot.com/jokes/random");
    let data = await res.json();

    document.getElementById("jokeOutput").textContent =
        `${data.setup} — ${data.punchline}`;
});

// WEATHER API (free demo data)
document.getElementById("weatherBtn").addEventListener("click", async () => {
    let res = await fetch("https://api.open-meteo.com/v1/forecast?latitude=28.6&longitude=77.2&current_weather=true");
    let data = await res.json();

    document.getElementById("weatherOutput").textContent =
        `Delhi Temperature: ${data.current_weather.temperature}°C`;
});
