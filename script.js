let journal = [];
function loadEntries() {
    const saved = localStorage.getItem("journal");
    if (saved) {
        journal = JSON.parse(saved);
    }
}
function saveEntries() {
    localStorage.setItem("journal", JSON.stringify(journal));
}
function addEntry(mood) {
    const today = new Date().toISOString().split("T")[0];
    const entry = { date: today, mood };
    const existing = journal.find(e => e.date === today);
    if (existing) {
        existing.mood = mood;
    }
    else {
        journal.push(entry);
    }
    saveEntries();
    render();
}
function render() {
    const today = new Date().toISOString().split("T")[0];
    const todayEntry = journal.find(e => e.date === today);
    const todayMood = document.getElementById("today-mood");
    todayMood.textContent = todayEntry ? todayEntry.mood : "No mood yet";
    const list = document.getElementById("mood-list");
    list.innerHTML = "";
    journal.forEach(entry => {
        const li = document.createElement("li");
        li.textContent = `${entry.date}: ${entry.mood}`;
        list.appendChild(li);
    });
}
function setup() {
    const buttons = document.querySelectorAll("#mood-picker button");
    buttons.forEach(button => {
        button.addEventListener("click", () => {
            addEntry(button.textContent);
        });
    });
}
loadEntries();
setup();
render();
