let transactions = [];
let balance = 100000;

// LOGIN
function login() {
const phone = document.getElementById("phone").value;

if (!phone || phone.length < 10) {
alert("Enter valid phone number");
return;
}

document.getElementById("loginPage").classList.remove("active");
document.getElementById("dashboard").classList.add("active");

updateBalance();
}

// LOGOUT
function logout() {
location.reload();
}

// BALANCE
function updateBalance() {
document.getElementById("balance").innerText = "₹" + balance;
}

// ANALYZE
function analyze() {
const amount = parseFloat(document.getElementById("amount").value);

if (!amount || amount <= 0) {
alert("Enter a valid amount");
return;
}

let score = 0;
let reasons = [];

// average spending
let avg = transactions.length
? transactions.reduce((a, t) => a + t.amount, 0) / transactions.length
: 0;

if (avg > 0 && amount > avg * 3) {
score += 30;
reasons.push("Behavior anomaly");
}

if (amount > 20000) {
score += 40;
reasons.push("High amount");
}

const hour = new Date().getHours();
if (hour < 6 || hour > 23) {
score += 20;
reasons.push("Odd timing");
}

// meter
const bar = document.getElementById("bar");
bar.style.width = score + "%";

if (score > 70) bar.style.background = "red";
else if (score > 40) bar.style.background = "orange";
else bar.style.background = "green";

// update balance
balance -= amount;
updateBalance();

// result
let color = "green";
if (score > 70) color = "red";
else if (score > 40) color = "orange";

document.getElementById("result").innerHTML = `
  <h2 style="color:${color}">${score}% RISK</h2>
  <p>${reasons.join(", ") || "Safe transaction"}</p>
`;

// store + refresh UI
transactions.push({ amount, score });
updateHistory();
updateStats();
}

// HISTORY
function updateHistory() {
  const historyDiv = document.getElementById("history");

  // If no transactions
  if (!transactions.length) {
    historyDiv.innerHTML = `<p class="fade-text">No activity yet</p>`;
    return;
  }

  // Build history list
  historyDiv.innerHTML = transactions.map(t => {
    let emoji = "✅";

    if (t.score > 70) emoji = "🚨";
    else if (t.score > 40) emoji = "⚠️";

    return `<p>${emoji} ₹${t.amount} → ${t.score}%</p>`;
  }).join("");
}

// STATS
function updateStats() {
const high = transactions.filter(t => t.score > 70).length;
const total = transactions.length;

document.getElementById("stats").innerHTML =
`Total: ${total} | High Risk: ${high}`;
}

// SIMULATION
function simulate() {
const amount = Math.floor(Math.random() * 80000) + 10000;
document.getElementById("amount").value = amount;
analyze();
}

