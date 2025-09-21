"use strict";
// ----------------------------
// Journal storage
// ----------------------------
let journal = [];
// ----------------------------
// Load / Save
// ----------------------------
function loadEntries() {
    const saved = localStorage.getItem("journal");
    if (saved) {
        journal = JSON.parse(saved);
    }
}
function saveEntries() {
    localStorage.setItem("journal", JSON.stringify(journal));
}
// ----------------------------
// Add Entry
// ----------------------------
function addEntry(mood) {
    const today = new Date().toISOString().split("T")[0]; // non-null assertion on [0]
    const entry = { date: today, mood };
    const existing = journal.find((e) => e.date === today);
    if (existing) {
        existing.mood = mood;
    }
    else {
        journal.push(entry);
    }
    saveEntries();
    render();
}
// ----------------------------
// Render UI
// ----------------------------
function render() {
    const today = new Date().toISOString().split("T")[0]; // non-null assertion on [0]
    // Today’s mood
    const todayEntry = journal.find((e) => e.date === today);
    const todayMood = document.getElementById("today-mood");
    if (todayMood) {
        todayMood.textContent = todayEntry ? todayEntry.mood : "No mood yet";
    }
    // Past moods (exclude today)
    const list = document.getElementById("mood-list");
    if (list) {
        list.innerHTML = "";
        const pastEntries = journal.filter((e) => e.date !== today);
        if (pastEntries.length === 0) {
            const li = document.createElement("li");
            li.textContent = "No past moods yet";
            list.appendChild(li);
        }
        else {
            pastEntries.forEach((entry) => {
                const li = document.createElement("li");
                li.textContent = `${entry.date}: ${entry.mood}`;
                list.appendChild(li);
            });
        }
    }
}
// ----------------------------
// Setup mood buttons
// ----------------------------
function setup() {
    const buttons = document.querySelectorAll("#mood-picker button");
    buttons.forEach((button) => {
        if (button.textContent) {
            button.addEventListener("click", () => {
                addEntry(button.textContent);
            });
        }
    });
}
// ----------------------------
// Initialize app
// ----------------------------
loadEntries();
setup();
render();
//# sourceMappingURL=script.js.map