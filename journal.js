const savedMood =
sessionStorage.getItem("mood");

if (savedMood) {
    document.body.classList.add(savedMood);
}
const entryBox = document.getElementById("journalText");
const promptBox = document.getElementById("promptText");
const saveEntryBtn = document.getElementById("saveEntryBtn");

let editingIndex = null;

saveEntryBtn.addEventListener("click", () => {
    const entry = entryBox.value.trim();
    const prompt = promptBox.value.trim();

    if (!entry) {
        alert("Write an entry first.");
        return;
    }
    try {
        const savedEntries = JSON.parse(
            localStorage.getItem("savedEntries") || "[]"
        );

        if (editingIndex !== null) {
            savedEntries[editingIndex] = {
                prompt: prompt,
                entry: entry
            };
            editingIndex = null;
        } else {
            savedEntries.push({
                prompt: prompt,
                entry: entry
            });
        }
        localStorage.setItem("savedEntries",
            JSON.stringify(savedEntries));

            entryBox.value = "";
            promptBox.value = "";
    } catch (error) {
        alert("Sorry, the entry couldn't be saved in this browser.");
    }
});
const viewEntriesBtn = document.getElementById("viewEntriesBtn");
console.log("viewEntriesBtn:", viewEntriesBtn);
const entriesModal = document.getElementById("entriesModal");
const entriesList = document.getElementById("entriesList");
const closeEntriesBtn = document.getElementById("closeEntriesBtn");

viewEntriesBtn.addEventListener("click", () => {
    const savedEntries = JSON.parse(
        localStorage.getItem("savedEntries") || "[]"
    );

    entriesList.replaceChildren();

    if (savedEntries.length === 0) {
        entriesList.textContent = "No saved entries yet.";
    } else {
        savedEntries.forEach((savedEntry, index) => {
            const entryElement = document.createElement("div");

            entryElement.innerHTML = `
            <h3>Entry ${index + 1}</h3>
            
            <strong>Prompt:</strong>
            <p>${savedEntry.prompt || "No prompt provided."}</p>
            
            <strong>Entry:</strong>
            <p>${savedEntry.entry}</p>

            <button class="edit-btn" data-index="${index}">
                Edit
            </button>            
            <button class="delete-btn" data-index="${index}">
                Delete
            </button>
            
            <hr>
            `;

            entriesList.appendChild(entryElement);

            const deleteBtn =
            entryElement.querySelector(".delete-btn");

            const editBtn =
            entryElement.querySelector(".edit-btn");

            editBtn.addEventListener("click", () => {

                editingIndex = index;
                promptBox.value = savedEntry.prompt || "";
                entryBox.value = savedEntry.entry;
                entriesModal.hidden = true;
            });

            deleteBtn.addEventListener("click", () => {
                const savedEntries = JSON.parse(
                    localStorage.getItem("savedEntries") || "[]"
                );

                savedEntries.splice(index, 1);

                localStorage.setItem(
                    "savedEntries",
                    JSON.stringify(savedEntries)
                );
                viewEntriesBtn.click();
            });
        });
    }
    entriesModal.hidden = false;
});

closeEntriesBtn.addEventListener("click", () => {
    entriesModal.hidden = true;
});

entriesModal.addEventListener("click", (event) => {
    if (event.target === entriesModal) {
        entriesModal.hidden = true;
    }
});