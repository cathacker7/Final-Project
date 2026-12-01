const words = [
    "Write about your favorite memory.",
    "Describe your perfect day.",
    "Write about a place you would like to visit.",
    "What is something that inspired you?",
    "Describe a challenge you have overcome.",
    "Write about a person who has influenced your life.",
    "If you could have any superpower, what would it be?",
    "Write about your happiest moment.",
    "What ae three goals you hope to achieve?",
    "Imagine waking up inn a completely different world."
];

const button = document.getElementById("generateBtn");
const display = document.getElementById("wordDisplay");

button.addEventListener("click", function() {
    const randomIndex = Math.floor(Math.random() * words.length);
    const randomWord = words[randomIndex];

    display.textContent = randomWord;
});

const copyBtn = document.querySelector("#copyBtn");

copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(display.textContent);
})