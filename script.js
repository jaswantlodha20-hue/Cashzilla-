let totalEarnings = 0;
let refEarnings = 0;
let refCode = Math.floor(100000 + Math.random() * 900000);

document.getElementById("refCode").innerText = refCode;

// Show Tabs
function showTab(tab) {
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  document.getElementById(tab).classList.add("active");
}

// Update Earnings
function updateEarnings() {
  document.getElementById("totalEarnings").innerText = "₹" + totalEarnings;
  document.getElementById("refEarnings").innerText = "₹" + refEarnings;
}

// Daily Login
function dailyLogin() {
  totalEarnings += 20;
  updateEarnings();
  alert("Daily Login Successful! +₹20");
}

// Watch Video
function watchVideo() {
  totalEarnings += 100;
  updateEarnings();
  alert("Video Watched! +₹100");
}

// Add Referral
function addReferral() {
  refEarnings += 250;
  totalEarnings += 250;
  updateEarnings();
  alert("Referral Added! +₹250");
}

// Link Click
function linkClick() {
  refEarnings += 17;
  totalEarnings += 17;
  updateEarnings();
  alert("Referral Link Clicked! +₹17");
}

// Copy Referral
function copyRef() {
  navigator.clipboard.writeText(refCode);
  alert("Referral Code Copied: " + refCode);
}

// Withdraw
function withdraw() {
  if (totalEarnings >= 5000) {
    alert("To withdraw, first deposit ₹500 at jaswantislive@axl");
  } else {
    alert("You need at least ₹5000 to withdraw!");
  }
}

updateEarnings();
