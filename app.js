// Display today's date
document.getElementById("today-date").textContent = new Date().toDateString();

// Load saved data from browser storage or set defaults
let plannerData = JSON.parse(localStorage.getItem("studentAthletePlanner")) || {
  study: [],
  fitness: [
    { text: "Core Circuit: Planks, Leg Raises, Russian Twists (15 mins)", done: false },
    { text: "Agility & Footwork Drills (20 mins)", done: false }
  ],
  diet: [
    { text: "Morning: Oats / Eggs + Hydration before study", done: false },
    { text: "Post-Practice: High-protein recovery meal", done: false }
  ],
  water: 0
};

function saveData() {
  localStorage.setItem("studentAthletePlanner", JSON.stringify(plannerData));
  renderAll();
}

function addTask(category) {
  const input = document.getElementById(`${category}-input`);
  const text = input.value.trim();
  if (!text) return;

  if (category === "study") {
    const exam = document.getElementById("exam-tag").value;
    const subject = document.getElementById("subject-tag").value;
    plannerData.study.push({ exam, subject, text, done: false });
  } else {
    plannerData[category].push({ text, done: false });
  }

  input.value = "";
  saveData();
}

function toggleTask(category, index) {
  plannerData[category][index].done = !plannerData[category][index].done;
  saveData();
}

function deleteTask(category, index) {
  plannerData[category].splice(index, 1);
  saveData();
}

function updateWater(amount) {
  plannerData.water = Math.max(0, plannerData.water + amount);
  saveData();
}

function resetDay() {
  ["study", "fitness", "diet"].forEach(cat => {
    plannerData[cat].forEach(item => (item.done = false));
  });
  plannerData.water = 0;
  saveData();
}

function renderList(category) {
  const listEl = document.getElementById(`${category}-list`);
  listEl.innerHTML = "";

  plannerData[category].forEach((item, index) => {
    const li = document.createElement("li");
    if (item.done) li.classList.add("done");

    const badgeHTML =
      category === "study"
        ? `<span class="badge">${item.exam} • ${item.subject}</span>`
        : "";

    li.innerHTML = `
      <span onclick="toggleTask('${category}', ${index})" style="cursor:pointer;">
        ${badgeHTML}${item.text}
      </span>
      <button class="delete-btn" onclick="deleteTask('${category}', ${index})">✕</button>
    `;
    listEl.appendChild(li);
  });
}

function renderAll() {
  renderList("study");
  renderList("fitness");
  renderList("diet");
  document.getElementById("water-count").textContent = plannerData.water;
}

// Initial render on page load
renderAll();