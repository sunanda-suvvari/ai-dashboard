// Check login
if (!localStorage.getItem("loggedIn")) {
  window.location.href = "login.html";
}
// =====================
// LOAD STATUS
// =====================
function loadStatus() {
  fetch("http://localhost:3000/status")
    .then(res => res.json())
    .then(data => {
      let statusEl = document.getElementById("status");

      statusEl.innerText = data.status;

      // Change color class
      statusEl.className = "status " + data.status.toLowerCase();
    });
}

// =====================
// CHANGE STATUS
// =====================
function changeStatus() {
  fetch("http://localhost:3000/status", {
    method: "POST"
  })
    .then(res => res.json())
    .then(data => {
      loadStatus();
      loadLogs();
    });
}

// =====================
// LOAD LOGS
// =====================
function loadLogs() {
  fetch("http://localhost:3000/logs")
    .then(res => res.json())
    .then(data => {
      let logList = document.getElementById("logs");
      logList.innerHTML = "";

      data.forEach(log => {
        let li = document.createElement("li");
        li.innerText = log.message;
        logList.appendChild(li);
      });
    });
}

// =====================
// CHART (LIVE UPDATE)
// =====================
const ctx = document.getElementById('myChart');

let chart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['1', '2', '3'],
    datasets: [{
      label: 'Requests',
      data: [5, 10, 8],
      fill: false,
      tension: 0.4
    }]
  }
});

// Update chart every 3 sec
setInterval(() => {
  let newValue = Math.floor(Math.random() * 20);

  chart.data.labels.push(chart.data.labels.length + 1);
  chart.data.datasets[0].data.push(newValue);

  chart.update();
}, 3000);

// =====================
// AUTO REFRESH LOGS
// =====================
setInterval(() => {
  loadLogs();
}, 5000);

// Initial load
loadStatus();
loadLogs();