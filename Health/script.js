// MOCK DATA
const otData = [
  { ot: "OT1", patientId: "P1001", procedure: "Appendectomy", scheduled: "09:00", stage: "Pre-op", status: "In Progress" },
  { ot: "OT1", patientId: "P1002", procedure: "Hernia Repair", scheduled: "11:00", stage: "Scheduled", status: "Scheduled" },
  { ot: "OT2", patientId: "P1003", procedure: "C-Section", scheduled: "10:30", stage: "Incision", status: "In Progress" },
  { ot: "OT2", patientId: "P1004", procedure: "Cholecystectomy", scheduled: "13:00", stage: "Scheduled", status: "Delayed" },
  { ot: "OT3", patientId: "P1005", procedure: "Knee Arthroscopy", scheduled: "08:30", stage: "Closing", status: "Completed" },
];

const cssdData = [
  { packId: "PK-201", set: "General Surgery Set A", status: "Sterile", expiry: "2026-08-15", location: "OT1 Store" },
  { packId: "PK-202", set: "Ortho Set B", status: "In Sterilization", expiry: "2026-08-18", location: "CSSD Machine 2" },
  { packId: "PK-203", set: "Gynae Set C", status: "In Use", expiry: "2026-08-12", location: "OT2" },
  { packId: "PK-204", set: "ENT Set D", status: "Expired", expiry: "2026-08-05", location: "CSSD Quarantine" },
];

const admissionsData = [
  { patientId: "P1001", name: "R. Sharma", admissionTime: "07:45", consent: "Yes", preOp: "Yes", readiness: "Ready" },
  { patientId: "P1002", name: "A. Patel", admissionTime: "08:10", consent: "No", preOp: "Yes", readiness: "Pending" },
  { patientId: "P1003", name: "S. Deshmukh", admissionTime: "09:00", consent: "Yes", preOp: "No", readiness: "Pending" },
  { patientId: "P1004", name: "K. Reddy", admissionTime: "10:15", consent: "Yes", preOp: "Yes", readiness: "Ready" },
  { patientId: "P1005", name: "M. Khan", admissionTime: "07:30", consent: "Yes", preOp: "Yes", readiness: "Ready" },
];

const alertsData = [
  { time: "08:12", module: "OT", message: "OT2 turnover delayed by 20 min", severity: "High", status: "Open" },
  { time: "09:05", module: "CSSD", message: "Pack PK-204 expired", severity: "High", status: "Open" },
  { time: "09:30", module: "Admissions", message: "Consent missing for P1002", severity: "Medium", status: "Open" },
  { time: "10:00", module: "OT", message: "Instrument set delayed for P1004", severity: "Medium", status: "Open" },
];

// TAB SWITCHING
const tabs = document.querySelectorAll(".nav-btn");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(btn => {
  btn.addEventListener("click", () => {
    tabs.forEach(b => b.classList.remove("active"));
    contents.forEach(c => c.classList.remove("active"));

    btn.classList.add("active");
    const tabId = btn.dataset.tab;
    document.getElementById(tabId).classList.add("active");
  });
});

// RENDER TABLES
function renderOTTable() {
  const tbody = document.querySelector("#ot-workflow-table tbody");
  tbody.innerHTML = "";
  const otFilter = document.getElementById("ot-filter").value;
  const statusFilter = document.getElementById("status-filter").value;

  otData.forEach((row, idx) => {
    if (otFilter !== "all" && row.ot !== otFilter) return;
    if (statusFilter !== "all" && row.status !== statusFilter) return;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${row.ot}</td>
      <td>${row.patientId}</td>
      <td>${row.procedure}</td>
      <td>${row.scheduled}</td>
      <td>${row.stage}</td>
      <td>${row.status}</td>
      <td><button class="btn" onclick="showOTTimeline(${idx})">View</button></td>
    `;
    tbody.appendChild(tr);
  });
}

function showOTTimeline(idx) {
  const timeline = document.getElementById("ot-timeline");
  timeline.innerHTML = "";
  const row = otData[idx];

  const stages = [
    { time: "07:30", event: "Patient admitted" },
    { time: "08:00", event: "Consent signed" },
    { time: "08:30", event: "Pre-op completed" },
    { time: row.scheduled, event: "Shifted to OT" },
    { time: "--:--", event: "Anesthesia started" },
    { time: "--:--", event: "Incision" },
    { time: "--:--", event: "Closing" },
    { time: "--:--", event: "Recovery" },
  ];

  stages.forEach(s => {
    const div = document.createElement("div");
    div.className = "timeline-item";
    div.innerHTML = `
      <div class="timeline-time">${s.time}</div>
      <div class="timeline-event">${s.event}</div>
    `;
    timeline.appendChild(div);
  });
}

function renderCSSDTable() {
  const tbody = document.querySelector("#cssd-table tbody");
  tbody.innerHTML = "";
  const search = document.getElementById("cssd-pack-search").value.toLowerCase();
  const statusFilter = document.getElementById("cssd-status-filter").value;

  cssdData.forEach(row => {
    if (search && !row.packId.toLowerCase().includes(search)) return;
    if (statusFilter !== "all" && row.status !== statusFilter) return;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${row.packId}</td>
      <td>${row.set}</td>
      <td>${row.status}</td>
      <td>${row.expiry}</td>
      <td>${row.location}</td>
      <td><button class="btn" onclick="alert('Pack details for ${row.packId}')">Details</button></td>
    `;
    tbody.appendChild(tr);
  });
}

function renderAdmissionsTable() {
  const tbody = document.querySelector("#admissions-table tbody");
  tbody.innerHTML = "";
  const search = document.getElementById("patient-search").value.toLowerCase();
  const readinessFilter = document.getElementById("readiness-filter").value;

  admissionsData.forEach(row => {
    if (search && !row.patientId.toLowerCase().includes(search)) return;
    if (readinessFilter !== "all" && row.readiness !== readinessFilter) return;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${row.patientId}</td>
      <td>${row.name}</td>
      <td>${row.admissionTime}</td>
      <td>${row.consent}</td>
      <td>${row.preOp}</td>
      <td>${row.readiness}</td>
      <td><button class="btn" onclick="alert('Patient workflow for ${row.patientId}')">Workflow</button></td>
    `;
    tbody.appendChild(tr);
  });
}

function renderAlertsTable() {
  const tbody = document.querySelector("#alerts-table tbody");
  tbody.innerHTML = "";
  const severityFilter = document.getElementById("alert-severity").value;

  alertsData.forEach((row, idx) => {
    if (severityFilter !== "all" && row.severity !== severityFilter) return;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${row.time}</td>
      <td>${row.module}</td>
      <td>${row.message}</td>
      <td>${row.severity}</td>
      <td>${row.status}</td>
      <td><button class="btn" onclick="resolveAlert(${idx})">Resolve</button></td>
    `;
    tbody.appendChild(tr);
  });
}

function resolveAlert(idx) {
  alertsData[idx].status = "Resolved";
  renderAlertsTable();
  renderDashboardAlerts();
}

// DASHBOARD
function renderDashboard() {
  // OT utilization (mock)
  const totalOTs = 3;
  const active = otData.filter(r => r.status === "In Progress").length;
  const utilization = Math.round((active / totalOTs) * 100);
  document.getElementById("ot-utilization").textContent = utilization + "%";
  document.getElementById("active-surgeries").textContent = active;

  const pendingInstruments = cssdData.filter(r => r.status === "In Sterilization").length;
  document.getElementById("pending-instruments").textContent = pendingInstruments;

  const readyPatients = admissionsData.filter(r => r.readiness === "Ready").length;
  const readinessPct = Math.round((readyPatients / admissionsData.length) * 100);
  document.getElementById("patient-readiness").textContent = readinessPct + "%";

  // OT schedule table
  const otTbody = document.querySelector("#ot-schedule-table tbody");
  otTbody.innerHTML = "";
  otData.slice(0, 5).forEach(row => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${row.ot}</td>
      <td>${row.patientId}</td>
      <td>${row.procedure}</td>
      <td>${row.status}</td>
    `;
    otTbody.appendChild(tr);
  });

  renderDashboardAlerts();
  renderReports();
}

function renderDashboardAlerts() {
  const list = document.getElementById("dashboard-alerts");
  list.innerHTML = "";
  alertsData.filter(a => a.status === "Open").slice(0, 5).forEach(a => {
    const li = document.createElement("li");
    li.textContent = `[${a.severity}] ${a.module}: ${a.message}`;
    list.appendChild(li);
  });
}

function renderReports() {
  // Mock values
  document.getElementById("avg-turnover").textContent = "28 min";
  document.getElementById("top-delay-cause").textContent = "Instrument unavailability";
  const expired = cssdData.filter(r => r.status === "Expired").length;
  const expiryRate = Math.round((expired / cssdData.length) * 100);
  document.getElementById("expiry-rate").textContent = expiryRate + "%";

  drawOTUtilChart();
}

// SIMPLE CHART (OT Utilization last 7 days)
function drawOTUtilChart() {
  const canvas = document.getElementById("ot-util-chart");
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);

  // Mock data
  const data = [65, 70, 55, 80, 75, 60, utilizationFromData()];
  const labels = ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Today"];

  const padding = 40;
  const chartW = w - padding * 2;
  const chartH = h - padding * 2;

  // Axes
  ctx.strokeStyle = "#d1d5db";
  ctx.beginPath();
  ctx.moveTo(padding, padding);
  ctx.lineTo(padding, h - padding);
  ctx.lineTo(w - padding, h - padding);
  ctx.stroke();

  // Bars
  const barW = chartW / data.length * 0.6;
  const maxVal = 100;

  data.forEach((val, i) => {
    const x = padding + (i * (chartW / data.length)) + (chartW / data.length - barW) / 2;
    const barH = (val / maxVal) * chartH;
    const y = h - padding - barH;

    ctx.fillStyle = "#2563eb";
    ctx.fillRect(x, y, barW, barH);

    // Label
    ctx.fillStyle = "#374151";
    ctx.font = "12px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(labels[i], x + barW / 2, h - padding + 16);
    ctx.fillText(val + "%", x + barW / 2, y - 6);
  });
}

function utilizationFromData() {
  const totalOTs = 3;
  const active = otData.filter(r => r.status === "In Progress").length;
  return Math.round((active / totalOTs) * 100);
}

// FILTER EVENTS
document.getElementById("ot-filter").addEventListener("change", renderOTTable);
document.getElementById("status-filter").addEventListener("change", renderOTTable);

document.getElementById("cssd-pack-search").addEventListener("input", renderCSSDTable);
document.getElementById("cssd-status-filter").addEventListener("change", renderCSSDTable);

document.getElementById("patient-search").addEventListener("input", renderAdmissionsTable);
document.getElementById("readiness-filter").addEventListener("change", renderAdmissionsTable);

document.getElementById("alert-severity").addEventListener("change", renderAlertsTable);
document.getElementById("clear-alerts-btn").addEventListener("click", () => {
  for (let i = alertsData.length - 1; i >= 0; i--) {
    if (alertsData[i].status === "Resolved") {
      alertsData.splice(i, 1);
    }
  }
  renderAlertsTable();
  renderDashboardAlerts();
});

// INITIAL RENDER
renderOTTable();
renderCSSDTable();
renderAdmissionsTable();
renderAlertsTable();
renderDashboard();