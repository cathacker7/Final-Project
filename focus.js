const savedMood =
sessionStorage.getItem("mood");

if (savedMood) {
    document.body.classList.add(savedMood);
}
async function loadQuote() {
    try {
        const response = await fetch(
            "https://api.api-ninjas.com/v2/quotes?categories=success%2Cwisdom",
            {
                headers: {
                    "X-Api-Key": "FWg7TzU71h06BoJoC4uG9oO8TYGwo8tjgkHx8Ni4"
                }
            }
        );

        const data = await response.json();
        document.getElementById("quoteText").textContent = 
        `"${data[0].quote}"`;

        document.getElementById("quoteAuthor").textContent = 
        `-${data[0].author}`;
    } catch (error) {
        console.error(error);
        document.getElementById("quoteText").textContent =
        "Unable to load today's inspiration.";
    }
}

loadQuote();