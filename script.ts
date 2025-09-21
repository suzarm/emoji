// ----------------------------
// Types
// ----------------------------
type Mood = "😀" | "😴" | "😡" | "🥳" | "😔";

interface Entry {
  date: string;
  mood: Mood;
}

// ----------------------------
// Journal storage
// ----------------------------
let journal: Entry[] = [];

// ----------------------------
// Load / Save
// ----------------------------
function loadEntries(): void {
  const saved = localStorage.getItem("journal");
  if (saved) {
    journal = JSON.parse(saved) as Entry[];
  }
}

function saveEntries(): void {
  localStorage.setItem("journal", JSON.stringify(journal));
}

// ----------------------------
// Add Entry
// ----------------------------
function addEntry(mood: Mood): void {
  const today: string = new Date().toISOString().split("T")[0]!; // non-null assertion
  const entry: Entry = { date: today, mood };

  const existing = journal.find((e) => e.date === today);
  if (existing) {
    existing.mood = mood;
  } else {
    journal.push(entry);
  }

  saveEntries();
  render();
}

// ----------------------------
// Render UI (only today’s mood)
// ----------------------------
function render(): void {
  const today: string = new Date().toISOString().split("T")[0]!;

  // Today’s mood
  const todayEntry = journal.find((e) => e.date === today);
  const todayMood = document.getElementById("today-mood");
  if (todayMood) {
    todayMood.textContent = todayEntry ? todayEntry.mood : "No mood yet";
  }
}

// ----------------------------
// Setup mood buttons
// ----------------------------
function setup(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>("#mood-picker button");
  buttons.forEach((button) => {
    if (button.textContent) {
      button.addEventListener("click", () => {
        addEntry(button.textContent as Mood);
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
