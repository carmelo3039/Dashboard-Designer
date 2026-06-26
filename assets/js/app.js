// ===== DADOS =====
const salesData = [
  { day: "Mon", value: 45 }, { day: "Tue", value: 70 },
  { day: "Wed", value: 55 }, { day: "Thu", value: 90 },
  { day: "Fri", value: 65 }, { day: "Sat", value: 80 },
  { day: "Sun", value: 50 }
];

const orders = [
  { name: "Ana Souza",     product: "Logo Design",       date: "26 Jun 2026", amount: "$320",   status: "completed" },
  { name: "Carlos Lima",   product: "Landing Page",      date: "25 Jun 2026", amount: "$850",   status: "pending" },
  { name: "Marina Reis",   product: "Branding Kit",      date: "24 Jun 2026", amount: "$1,200", status: "completed" },
  { name: "João Pedro",    product: "UI Mockup",         date: "23 Jun 2026", amount: "$430",   status: "cancelled" },
  { name: "Beatriz Alves", product: "Social Media Pack", date: "22 Jun 2026", amount: "$290",   status: "pending" }
];

// ===== CONTADORES ANIMADOS =====
const animateCounters = () => {
  document.querySelectorAll("[data-count]").forEach(el => {
    const target = +el.dataset.count;
    let current = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current).toLocaleString("en-US");
    }, 20);
  });
};

// ===== GRÁFICO DE BARRAS =====
const renderBarChart = () => {
  const chart = document.getElementById("barChart");
  if (!chart) return;

  const max = Math.max(...salesData.map(d => d.value));

  salesData.forEach(d => {
    const bar = document.createElement("div");
    bar.className = "bar";
    bar.dataset.label = d.day;
    bar.dataset.value = d.value;
    bar.style.height = "0px";
    chart.appendChild(bar);

    requestAnimationFrame(() => {
      bar.style.height = `${(d.value / max) * 180}px`;
    });
  });
};

// ===== ANEL DE PROGRESSO (META) =====
const renderGoalRing = () => {
  const pct = 78;
  const ring = document.querySelector(".ring-fill");
  const label = document.getElementById("goalPct");
  if (!ring || !label) return;

  const radius = 65;
  const circ = 2 * Math.PI * radius;

  ring.style.strokeDasharray = circ;
  ring.style.strokeDashoffset = circ;

  requestAnimationFrame(() => {
    ring.style.strokeDashoffset = circ - (pct / 100) * circ;
  });

  let cur = 0;
  const timer = setInterval(() => {
    cur++;
    label.textContent = cur;
    if (cur >= pct) clearInterval(timer);
  }, 18);
};

// ===== TABELA DE PEDIDOS =====
const renderOrders = () => {
  const body = document.getElementById("ordersBody");
  if (!body) return;

  body.innerHTML = orders.map(o => `
    <tr>
      <td>${o.name}</td>
      <td>${o.product}</td>
      <td>${o.date}</td>
      <td>${o.amount}</td>
      <td><span class="status ${o.status}">${o.status}</span></td>
    </tr>
  `).join("");
};

// ===== BUSCA NA TABELA =====
const setupSearch = () => {
  const input = document.querySelector(".search--box input");
  if (!input) return;

  input.addEventListener("input", (e) => {
    const term = e.target.value.toLowerCase();
    document.querySelectorAll("#ordersBody tr").forEach(row => {
      row.style.display = row.textContent.toLowerCase().includes(term) ? "" : "none";
    });
  });
};

// ===== MENU ATIVO =====
const setupMenu = () => {
  document.querySelectorAll(".menu li").forEach(li => {
    li.addEventListener("click", () => {
      document.querySelector(".menu li.active")?.classList.remove("active");
      li.classList.add("active");
    });
  });
};

// ===== INICIALIZAÇÃO =====
window.addEventListener("DOMContentLoaded", () => {
  animateCounters();
  renderBarChart();
  renderGoalRing();
  renderOrders();
  setupSearch();
  setupMenu();
});
