// Load existing data from localStorage
let practices = JSON.parse(localStorage.getItem("practices")) || [];
let attendance = JSON.parse(localStorage.getItem("attendance")) || [];

// Render functions
function renderPractices() {
  const list = document.getElementById("practiceList");
  list.innerHTML = "";
  practices.forEach((p, i) => {
    const li = document.createElement("li");
    li.textContent = `${p.date} at ${p.time} - ${p.location}`;
    list.appendChild(li);
  });
}

function renderAttendance() {
  const list = document.getElementById("attendanceList");
  list.innerHTML = "";
  attendance.forEach(a => {
    const li = document.createElement("li");
    li.textContent = `${a.name}: ${a.status}`;
    list.appendChild(li);
  });
}

// Add practice
document.getElementById("addBtn").addEventListener("click", () => {
  const date = document.getElementById("dateInput").value;
  const time = document.getElementById("timeInput").value;
  const location = document.getElementById("locationInput").value;

  if (date && time && location) {
    practices.push({ date, time, location });
    localStorage.setItem("practices", JSON.stringify(practices));
    renderPractices();
    document.getElementById("dateInput").value = "";
    document.getElementById("timeInput").value = "";
    document.getElementById("locationInput").value = "";
  } else {
    alert("Please fill in all fields!");
  }
});

// Add attendance
document.getElementById("attendBtn").addEventListener("click", () => {
  const name = document.getElementById("playerName").value;
  const status = document.getElementById("attendance").value;
  if (name) {
    attendance.push({ name, status });
    localStorage.setItem("attendance", JSON.stringify(attendance));
    renderAttendance();
    document.getElementById("playerName").value = "";
  } else {
    alert("Please enter your name!");
  }
});

// Initial render
renderPractices();
renderAttendance();
