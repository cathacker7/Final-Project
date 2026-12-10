const savedMood =
sessionStorage.getItem("mood");

if (savedMood) {
    document.body.classList.add(savedMood);
}
const prompts = [
    "Write about if you were on the titanic.",
    "Write about if you were in your favorite video game.",
    "Write about if you were in the zombie apocalypse."
];

const promptText = document.getElementById("promptText");
const generateButton = document.getElementById("generatePrompt");
const copyButton = document.getElementById("copyPrompt");

generateButton.addEventListener("click", () => {
    const index = Math.floor(Math.random() * prompts.length);
    promptText.textContent = prompts[index];
});

copyButton.addEventListener("click", async () => {
    const text = promptText.textContent;

    if (!text || text.startsWith("Click")) {
        return;
    }

    try {
        await navigator.clipboard.writeText(text);
        copyButton.textContent = "Copied!";
        setTimeout(() => {
            copyButton.textContent = "Copy Prompt";
        }, 1500);
    } catch {
        copyButton.textContent = "Copy Failed";
        setTime(() => {
            copyButton.textContent = "Copy Prompts";
        }, 1500);
    }
});