const saveBtn = document.getElementById("saveBtn");
const entryInput = document.getElementById("entryInput");
const entriesContainer = document.getElementById("entriesContainer");

let entries = JSON.parse(localStorage.getItem("entries")) || [];

displayEntries();

saveBtn.addEventListener("click", () => {
    const text = entryInput.value.trim();

    if (text === "") return;

    const entry = {
        text: text,
        date: new Date().toLocaleString()
    };

    entries.push(entry);

    localStorage.setItem("entries", JSON.stringify(entries));

    entryInput.value = "";

    document.getElementById("saveMessage").textContent = "✅ Entry saved successfully!";

    setTimeout(() => {
        document.getElementById("saveMessage").textContent = "";
    }, 3000);

    displayEntries();
});

function displayEntries() {
    entriesContainer.innerHTML = "";

    entries.forEach((entry, index) => {
        const entryDiv = document.createElement("div");
        entryDiv.classList.add("entry-card");

    entryDiv.innerHTML = `
        <h3>${entry.date}</h3>
        <p>${entry.text}</p>
        <button onclick="deleteEntry(${index})">
            Delete
        </button>
        <hr>
    `;

    entriesContainer.appendChild(entryDiv);
    });
}

function deleteEntry(index) {
    entries.splice(index, 1);

    localStorage.setItem("entries", JSON.stringify(entries));

    displayEntries();
}
fetch("https://zenquotes.io/api")
    .then(response => response.json())
    .then(data => {
        document.getElementById("quote").textContent = `"${data[0].q}"`;

        document.getElementById("author").textContent = `- ${data[0].a}`;
    })
    .catch(error => {
        document.getElementById("quote").textContent = "Unable to load quote"
    });