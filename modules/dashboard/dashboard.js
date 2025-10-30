// ============================
//  HuvanHR Intelligent Dashboard
//  Built with ❤️ by Sher & Rajat
// ============================

const API_BASE = "http://localhost:5000/api";  // change when deploying
const token = localStorage.getItem("token");

// Optional mock data for testing when backend is down
const mockPayrolls = [
  { status: "paid", netPay: 58000 },
  { status: "paid", netPay: 60000 },
  { status: "pending", netPay: 47000 },
  { status: "paid", netPay: 72000 },
  { status: "pending", netPay: 52000 },
];

async function loadDashboard() {
  try {
    // --- Fetch Payroll Data ---
    const res = await fetch(`${API_BASE}/payroll`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = res.ok ? await res.json() : mockPayrolls;

    // --- Process Payroll Stats ---
    const total = data.length;
    const paid = data.filter(p => p.status === "paid").length;
    const pending = data.filter(p => p.status !== "paid").length;
    const totalPay = data.reduce((sum, p) => sum + (p.netPay || 0), 0);

    // --- Update Dashboard Metrics ---
    document.getElementById("metricEmployees").textContent = total;
    document.getElementById("metricPayroll").textContent = "₹" + totalPay.toLocaleString();
    document.getElementById("metricPaid").textContent = paid;
    document.getElementById("metricPending").textContent = pending;

    // --- Render Charts ---
    renderCharts(paid, pending, total);
  } catch (err) {
    console.error("Dashboard load error:", err);
  }
}

// -------------------------
// CHARTS
// -------------------------
function renderCharts(paid, pending, total) {
  const ctx1 = document.getElementById("payrollChart").getContext("2d");
  new Chart(ctx1, {
    type: "doughnut",
    data: {
      labels: ["Paid", "Pending"],
      datasets: [
        {
          data: [paid, pending],
          backgroundColor: ["#00C9A7", "#4FD1C5"],
          borderWidth: 0,
        },
      ],
    },
    options: {
      cutout: "70%",
      plugins: {
        legend: {
          position: "bottom",
          labels: { color: "#E6EEF5" },
        },
      },
    },
  });

  const ctx2 = document.getElementById("growthChart").getContext("2d");
  new Chart(ctx2, {
    type: "line",
    data: {
      labels: ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"],
      datasets: [
        {
          label: "Employee Growth",
          data: [60, 70, 80, 85, 90, 98, total],
          borderColor: "#00C9A7",
          backgroundColor: "rgba(0,201,167,0.15)",
          fill: true,
          tension: 0.4,
        },
      ],
    },
    options: {
      scales: {
        x: {
          ticks: { color: "#A9B3C1" },
          grid: { color: "rgba(255,255,255,0.05)" },
        },
        y: {
          ticks: { color: "#A9B3C1" },
          grid: { color: "rgba(255,255,255,0.05)" },
        },
      },
      plugins: { legend: { display: false } },
    },
  });
}

// -------------------------
// AI INSIGHT FETCH
// -------------------------
async function loadAIInsight() {
  const insightBox = document.getElementById("aiInsight");

  try {
    const res = await fetch(`${API_BASE}/insights`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) throw new Error("No AI data found");

    const insight = await res.json();

    // Animate text fade-in
    insightBox.style.opacity = 0;
    setTimeout(() => {
      insightBox.innerHTML =
        insight?.description ||
        "AI is analyzing your HR performance, please wait...";
      insightBox.style.opacity = 1;
    }, 400);
  } catch (err) {
    console.warn("AI Insight error:", err);
    insightBox.innerHTML =
      "AI systems are still syncing your latest data. Please check again soon.";
  }
}

// -------------------------
// AUTO REFRESH SYSTEM
// -------------------------
function autoRefresh() {
  loadDashboard();
  loadAIInsight();
  console.log("🔄 HuvanHR Dashboard auto-refreshed at", new Date().toLocaleTimeString());
}

// Initial Load
loadDashboard();
loadAIInsight();

// Refresh every 2 minutes
setInterval(autoRefresh, 120000);
