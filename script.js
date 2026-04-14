const dueDateEl = document.getElementById("dueDate");
const timeRemainingEl = document.getElementById("timeRemaining");
const checkbox = document.getElementById("completeToggle");
const statusEl = document.getElementById("status");
const card = document.querySelector("[data-testid='test-todo-card']");

// Fixed due date
const dueDate = new Date("2026-04-16T18:00:00");

function formatDate(date) {
  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

function getTimeRemaining() {
  const now = new Date();
  const diff = dueDate - now;

  if (diff <= 0) {
    const hours = Math.floor(Math.abs(diff) / (1000 * 60 * 60));
    return `Overdue by ${hours} hour(s)`;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) return "Due today";
  if (days === 1) return "Due tomorrow";

  return `Due in ${days} days`;
}

function updateTime() {
  dueDateEl.textContent = `Due ${formatDate(dueDate)}`;
  timeRemainingEl.textContent = getTimeRemaining();
}

updateTime();
setInterval(updateTime, 60000);

// Checkbox behavior
checkbox.addEventListener("change", () => {
  if (checkbox.checked) {
    statusEl.textContent = "Done";
    card.classList.add("completed");
  } else {
    statusEl.textContent = "Pending";
    card.classList.remove("completed");
  }
});

// Buttons
document.querySelector("[data-testid='test-todo-edit-button']")
  .addEventListener("click", () => console.log("edit clicked"));

document.querySelector("[data-testid='test-todo-delete-button']")
  .addEventListener("click", () => alert("Delete clicked"));