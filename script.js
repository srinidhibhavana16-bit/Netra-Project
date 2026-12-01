HEAD
const rovers = [
  { id: "R-01", zone: "Library",      status: "Online", battery: 92, temperature: 32, sonar: 120, speed: 1.2, distance: 2.4 },
  { id: "R-02", zone: "Admin block",  status: "Online", battery: 67, temperature: 32, sonar: 110, speed: 1.2, distance: 1.8 },
  { id: "R-03", zone: "R&D block",    status: "Online", battery: 57, temperature: 32, sonar: 98,  speed: 1.2, distance: 4.4 },
  { id: "R-04", zone: "Hostel Gate",  status: "Online", battery: 89, temperature: 32, sonar: 78,  speed: 1.2, distance: 5.4 },
  { id: "R-05", zone: "Food court",   status: "Offline", battery: 56, temperature: 32, sonar: 56,  speed: 1.2, distance: 6.4 },
  { id: "R-06", zone: "Sports arena", status: "Online", battery: 78, temperature: 32, sonar: 89,  speed: 1.2, distance: 7.4 }
];

let selectedRover = rovers[0];
let historyData = [];          // battery readings of the selected rover
const MAX_HISTORY = 10;

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

// Search text typed in the search box
function getSearch() {
  const searchInput = document.getElementById("rover-search");
  return searchInput ? searchInput.value.trim().toLowerCase() : "";
}

// Rovers that match the search (all rovers when the box is empty)
function getVisibleRovers() {
  const search = getSearch();
  return rovers.filter(rover =>
    rover.id.toLowerCase().includes(search) ||
    rover.zone.toLowerCase().includes(search)
  );
}

// A rover needs attention if it is offline, low on battery, or close to an obstacle
function needsAttention(rover) {
  return rover.status !== "Online" || rover.battery < 60 || rover.sonar < 60;
}

function renderFleet() {
  const body = document.getElementById("fleet-body");
  if (!body) return;

  const search = getSearch();
  body.innerHTML = "";

  const matches = getVisibleRovers();

  if (matches.length === 0) {
    body.innerHTML = `<tr><td colspan="8" class="empty">No rovers match "${search}"</td></tr>`;
    return;
  }

  matches.forEach(rover => {
    const row = document.createElement("tr");
    if (rover.id === selectedRover.id) row.classList.add("selected");

    const batteryClass = rover.battery < 20 ? "low-battery" : "";

    row.innerHTML = `
      <td>${rover.id}</td>
      <td>${rover.zone}</td>
      <td><span class="badge ${rover.status}">${rover.status}</span></td>
      <td class="${batteryClass}">${rover.battery.toFixed(0)}%</td>
      <td>${rover.temperature.toFixed(0)}°C</td>
      <td>${rover.sonar.toFixed(0)} cm</td>
      <td>${rover.speed.toFixed(1)} m/s</td>
      <td>${rover.distance.toFixed(1)} km</td>
    `;

    row.addEventListener("click", () => {
      if (selectedRover.id !== rover.id) historyData = [];
      selectedRover = rover;
      renderFleet();
      renderDetail();
    });

    body.appendChild(row);
  });
}

function renderDetail() {
  const panel = document.getElementById("detail");
  if (!panel) return;
  const r = selectedRover;

  panel.innerHTML = `
    <h2>${r.id}</h2>
    <div class="zone">${r.zone} · <span class="badge ${r.status}">${r.status}</span></div>
    <div class="detail-grid">
      <div><span>Battery</span><strong>${r.battery.toFixed(0)}%</strong></div>
      <div><span>Temperature</span><strong>${r.temperature.toFixed(0)}°C</strong></div>
      <div><span>Sonar</span><strong>${r.sonar.toFixed(0)} cm</strong></div>
      <div><span>Speed</span><strong>${r.speed.toFixed(1)} m/s</strong></div>
      <div><span>Distance</span><strong>${r.distance.toFixed(1)} km</strong></div>
    </div>
    <div class="battery-bar"><div class="battery-fill" style="width:${r.battery}%"></div></div>
    <div id="history">Battery history: ${historyData.length ? historyData.map(b => b.toFixed(0) + "%").join(" → ") : "collecting…"}</div>
  `;
}

function updateDashboard() {
  // Cards count only the rovers currently shown in the table
  const list = getVisibleRovers();

  // Rovers online always counts the whole fleet (e.g. 5/6)
  const online = rovers.filter(rover => rover.status === "Online").length;
  const averageBattery = list.length
    ? list.reduce((sum, rover) => sum + rover.battery, 0) / list.length
    : 0;
  const distance = list.reduce((sum, rover) => sum + rover.distance, 0);
  const alerts = list.filter(needsAttention).length;

  setText("online-count", `${online}/${rovers.length}`);
  setText("average-battery", list.length ? averageBattery.toFixed(0) + "%" : "–");
  setText("open-alerts", alerts);
  setText("distance", distance.toFixed(1) + " km");

  renderFleet();
  renderDetail();
}

// Simulates live telemetry so the dashboard changes over time.
// Replace this with real data (e.g. fetch from your server) when you have it.
function simulateTelemetry() {
  rovers.forEach(rover => {
    // Offline rovers stay offline and don't move
    if (rover.status !== "Online") return;

    rover.battery = Math.max(0, rover.battery - Math.random() * 0.1);
    rover.distance += (rover.speed * 2) / 1000;           // 2 s at speed m/s → km
    rover.sonar = Math.max(20, Math.min(200, rover.sonar + (Math.random() * 20 - 10)));
    rover.temperature = Math.max(25, Math.min(45, rover.temperature + (Math.random() * 1 - 0.5)));
    if (rover.battery <= 5) rover.status = "Offline";
  });

  historyData.push(selectedRover.battery);
  if (historyData.length > MAX_HISTORY) historyData.shift();

  updateDashboard();
}

function updateClock() {
  const clock = document.getElementById("clock");
  if (clock) clock.textContent = new Date().toLocaleTimeString();
}

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("rover-search");
  // Re-count the cards (and redraw the table) every time the search changes
  if (searchInput) searchInput.addEventListener("input", updateDashboard);

  updateDashboard();
  updateClock();
  setInterval(updateClock, 1000);
  setInterval(simulateTelemetry, 2000);
=======
const rovers = [
  { id: "R-01", zone: "Library",      status: "Online", battery: 92, temperature: 32, sonar: 120, speed: 1.2, distance: 2.4 },
  { id: "R-02", zone: "Admin block",  status: "Online", battery: 67, temperature: 32, sonar: 110, speed: 1.2, distance: 1.8 },
  { id: "R-03", zone: "R&D block",    status: "Online", battery: 57, temperature: 32, sonar: 98,  speed: 1.2, distance: 4.4 },
  { id: "R-04", zone: "Hostel Gate",  status: "Online", battery: 89, temperature: 32, sonar: 78,  speed: 1.2, distance: 5.4 },
  { id: "R-05", zone: "Food court",   status: "Offline", battery: 56, temperature: 32, sonar: 56,  speed: 1.2, distance: 6.4 },
  { id: "R-06", zone: "Sports arena", status: "Online", battery: 78, temperature: 32, sonar: 89,  speed: 1.2, distance: 7.4 }
];

let selectedRover = rovers[0];
let historyData = [];          // battery readings of the selected rover
const MAX_HISTORY = 10;

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

// Search text typed in the search box
function getSearch() {
  const searchInput = document.getElementById("rover-search");
  return searchInput ? searchInput.value.trim().toLowerCase() : "";
}

// Rovers that match the search (all rovers when the box is empty)
function getVisibleRovers() {
  const search = getSearch();
  return rovers.filter(rover =>
    rover.id.toLowerCase().includes(search) ||
    rover.zone.toLowerCase().includes(search)
  );
}

// A rover needs attention if it is offline, low on battery, or close to an obstacle
function needsAttention(rover) {
  return rover.status !== "Online" || rover.battery < 60 || rover.sonar < 60;
}

function renderFleet() {
  const body = document.getElementById("fleet-body");
  if (!body) return;

  const search = getSearch();
  body.innerHTML = "";

  const matches = getVisibleRovers();

  if (matches.length === 0) {
    body.innerHTML = `<tr><td colspan="8" class="empty">No rovers match "${search}"</td></tr>`;
    return;
  }

  matches.forEach(rover => {
    const row = document.createElement("tr");
    if (rover.id === selectedRover.id) row.classList.add("selected");

    const batteryClass = rover.battery < 20 ? "low-battery" : "";

    row.innerHTML = `
      <td>${rover.id}</td>
      <td>${rover.zone}</td>
      <td><span class="badge ${rover.status}">${rover.status}</span></td>
      <td class="${batteryClass}">${rover.battery.toFixed(0)}%</td>
      <td>${rover.temperature.toFixed(0)}°C</td>
      <td>${rover.sonar.toFixed(0)} cm</td>
      <td>${rover.speed.toFixed(1)} m/s</td>
      <td>${rover.distance.toFixed(1)} km</td>
    `;

    row.addEventListener("click", () => {
      if (selectedRover.id !== rover.id) historyData = [];
      selectedRover = rover;
      renderFleet();
      renderDetail();
    });

    body.appendChild(row);
  });
}

function renderDetail() {
  const panel = document.getElementById("detail");
  if (!panel) return;
  const r = selectedRover;

  panel.innerHTML = `
    <h2>${r.id}</h2>
    <div class="zone">${r.zone} · <span class="badge ${r.status}">${r.status}</span></div>
    <div class="detail-grid">
      <div><span>Battery</span><strong>${r.battery.toFixed(0)}%</strong></div>
      <div><span>Temperature</span><strong>${r.temperature.toFixed(0)}°C</strong></div>
      <div><span>Sonar</span><strong>${r.sonar.toFixed(0)} cm</strong></div>
      <div><span>Speed</span><strong>${r.speed.toFixed(1)} m/s</strong></div>
      <div><span>Distance</span><strong>${r.distance.toFixed(1)} km</strong></div>
    </div>
    <div class="battery-bar"><div class="battery-fill" style="width:${r.battery}%"></div></div>
    <div id="history">Battery history: ${historyData.length ? historyData.map(b => b.toFixed(0) + "%").join(" → ") : "collecting…"}</div>
  `;
}

function updateDashboard() {
  // Cards count only the rovers currently shown in the table
  const list = getVisibleRovers();

  // Rovers online always counts the whole fleet (e.g. 5/6)
  const online = rovers.filter(rover => rover.status === "Online").length;
  const averageBattery = list.length
    ? list.reduce((sum, rover) => sum + rover.battery, 0) / list.length
    : 0;
  const distance = list.reduce((sum, rover) => sum + rover.distance, 0);
  const alerts = list.filter(needsAttention).length;

  setText("online-count", `${online}/${rovers.length}`);
  setText("average-battery", list.length ? averageBattery.toFixed(0) + "%" : "–");
  setText("open-alerts", alerts);
  setText("distance", distance.toFixed(1) + " km");

  renderFleet();
  renderDetail();
}

// Simulates live telemetry so the dashboard changes over time.
// Replace this with real data (e.g. fetch from your server) when you have it.
function simulateTelemetry() {
  rovers.forEach(rover => {
    // Offline rovers stay offline and don't move
    if (rover.status !== "Online") return;

    rover.battery = Math.max(0, rover.battery - Math.random() * 0.1);
    rover.distance += (rover.speed * 2) / 1000;           // 2 s at speed m/s → km
    rover.sonar = Math.max(20, Math.min(200, rover.sonar + (Math.random() * 20 - 10)));
    rover.temperature = Math.max(25, Math.min(45, rover.temperature + (Math.random() * 1 - 0.5)));
    if (rover.battery <= 5) rover.status = "Offline";
  });

  historyData.push(selectedRover.battery);
  if (historyData.length > MAX_HISTORY) historyData.shift();

  updateDashboard();
}

function updateClock() {
  const clock = document.getElementById("clock");
  if (clock) clock.textContent = new Date().toLocaleTimeString();
}

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("rover-search");
  // Re-count the cards (and redraw the table) every time the search changes
  if (searchInput) searchInput.addEventListener("input", updateDashboard);

  updateDashboard();
  updateClock();
  setInterval(updateClock, 1000);
  setInterval(simulateTelemetry, 2000);
>>>>>>> d5cab9bd215a9670bc85e72a4d019385fe880f38
});