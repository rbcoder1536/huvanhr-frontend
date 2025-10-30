const API_BASE = "http://localhost:5000/api"; // change later if hosted
const token = localStorage.getItem("token"); // saved after login

const tableBody = document.querySelector("#payrollTable tbody");
const generateBtn = document.getElementById("generateBtn");
const toast = document.getElementById("toast");

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

// Load payrolls
async function loadPayrolls() {
  try {
    const res = await fetch(`${API_BASE}/payroll`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    tableBody.innerHTML = "";
    data.forEach((p) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${p.employee?.name || "—"}</td>
        <td>${p.month}</td>
        <td>₹${p.basicSalary}</td>
        <td>₹${p.hra}</td>
        <td>₹${p.allowances}</td>
        <td>₹${p.deductions}</td>
        <td><strong style="color:#00C9A7">₹${p.netPay}</strong></td>
        <td>${p.status}</td>
        <td>
          <button class="mini-btn" onclick="markPaid('${p._id}')">Mark Paid</button>
        </td>
      `;
      tableBody.appendChild(row);
    });
  } catch (err) {
    console.error(err);
    showToast("Error loading payroll data");
  }
}

// Generate payroll for all employees
generateBtn.addEventListener("click", async () => {
  if (!confirm("Generate payroll for this month?")) return;
  try {
    const res = await fetch(`${API_BASE}/payroll/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ month: new Date().toISOString().slice(0, 7) }),
    });
    const data = await res.json();
    showToast(`✅ ${data.count} payrolls generated`);
    loadPayrolls();
  } catch (err) {
    console.error(err);
    showToast("Error generating payroll");
  }
});

// Mark payroll as paid
async function markPaid(id) {
  try {
    await fetch(`${API_BASE}/payroll/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status: "paid" }),
    });
    showToast("✅ Payroll marked as paid");
    loadPayrolls();
  } catch (err) {
    console.error(err);
    showToast("Error updating payroll");
  }
}

loadPayrolls();
