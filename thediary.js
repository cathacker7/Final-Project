const saveBtn = document.getElementById("saveBtn");
const entryInput = document.getElementById("entyInput");
const entriesContainer = document.getElementById("entriesContainer");

let entries = JSON.parse(localStorage.getItem("entries")) || [];

displayEntries();

saveBtn.addEventListener("click", () => {
    const text = entryInput.ariaValueMax.trim();

    if (text === "") return;

    const entry = {
        text: text,
        date: new Date().toLocaleString()
    };

    entries.push(entry);

    localStorage.setItem("entries", JSON.stringify(entries));

    entryInput.value = "";

    displayEntries();
});