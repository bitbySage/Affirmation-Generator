const quotes = [
    "Believe in yourself, bestie!💖",
    "Every big coder started small 👩🏽‍💻",
    "Take breaks, but never quit 🌱",
    "Error = progress in disguise ✨",
    "Trust the process you're learning 🚀",
    "You are not behind — you are becoming✨"
];

function newQuote() {
    let randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").innerText = quotes[randomIndex];
    
}
