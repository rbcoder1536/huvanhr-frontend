// main.js - handles form switch + demo auth redirect to dashboard

// DOM refs
let switchCtn = document.querySelector("#switch-cnt");
let switchC1 = document.querySelector("#switch-c1");
let switchC2 = document.querySelector("#switch-c2");
let switchCircle = document.querySelectorAll(".switch__circle");
let switchBtn = document.querySelectorAll(".switch-btn");
let aContainer = document.querySelector("#a-container");
let bContainer = document.querySelector("#b-container");
let allButtons = document.querySelectorAll(".submit");

// Auth field refs
const btnSignIn = document.getElementById('btn-signin');
const btnSignUp = document.getElementById('btn-signup');
const loginEmail = document.getElementById('login-email');
const loginPassword = document.getElementById('login-password');
const signupName = document.getElementById('signup-name');
const signupEmail = document.getElementById('signup-email');
const signupPassword = document.getElementById('signup-password');

let getButtons = (e) => e.preventDefault();

let changeForm = () => {
  switchCtn.classList.add("is-gx");
  setTimeout(() => switchCtn.classList.remove("is-gx"), 1250);

  switchCtn.classList.toggle("is-txr");
  switchCircle.forEach(c => c.classList.toggle("is-txr"));

  switchC1.classList.toggle("is-hidden");
  switchC2.classList.toggle("is-hidden");
  aContainer.classList.toggle("is-txl");
  bContainer.classList.toggle("is-txl");
  bContainer.classList.toggle("is-z200");
};

// Simple demo validation
function isValidEmail(e) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
}

// Demo signup: store a simple user object in localStorage
function demoSignup(e) {
  e.preventDefault();
  const name = signupName.value.trim();
  const email = signupEmail.value.trim();
  const pwd = signupPassword.value.trim();
  if (!name || !isValidEmail(email) || pwd.length < 4) {
    alert("Please enter name, a valid email and a password (min 4 chars).");
    return;
  }
  // Save user (demo) — in real app use backend
  const user = { name, email, pwd };
  localStorage.setItem('EvolvHR_user', JSON.stringify(user));
  localStorage.setItem('EvolvHR_auth', 'true'); // mark as logged in
  // Small delay for UX
  setTimeout(() => window.location.href = 'dashboard.html', 220);
}

// Demo sign in: validate against stored demo user
function demoSignin(e) {
  e.preventDefault();
  const email = loginEmail.value.trim();
  const pwd = loginPassword.value.trim();
  if (!isValidEmail(email) || !pwd) {
    alert("Please enter valid login details.");
    return;
  }
  const stored = localStorage.getItem('EvolvHR_user');
  if (!stored) {
    alert("No signup found. Please Sign Up first (demo).");
    return;
  }
  const user = JSON.parse(stored);
  if (user.email !== email || user.pwd !== pwd) {
    alert("Invalid credentials (demo).");
    return;
  }
  localStorage.setItem('EvolvHR_auth', 'true');
  setTimeout(() => window.location.href = 'dashboard.html', 200);
}

let mainF = () => {
  // prevent default for all submit-ish
  allButtons.forEach(btn => btn.addEventListener("click", getButtons));
  // attach switch handlers
  switchBtn.forEach(btn => btn.addEventListener("click", changeForm));

  // attach demo auth handlers
  if (btnSignIn) btnSignIn.addEventListener('click', demoSignin);
  if (btnSignUp) btnSignUp.addEventListener('click', demoSignup);

  // convenience: if user already logged in, redirect to dashboard
  if (localStorage.getItem('EvolvHR_auth') === 'true') {
    // small timeout so developer can see login if testing
    setTimeout(() => {
      // only redirect when on index.html
      if (window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/') ) {
        window.location.href = 'dashboard.html';
      }
    }, 250);
  }
};

window.addEventListener("load", mainF);
