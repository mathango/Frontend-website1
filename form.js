// hides login form show register form

function showRegister() {
  document.getElementById("loginForm").classList.remove("active");
  document.getElementById("registerForm").classList.add("active");
}

// hides register form show login form

function showLogin() {
  document.getElementById("registerForm").classList.remove("active");
  document.getElementById("loginForm").classList.add("active");
}

// Reads value from input

function register() {
  let name = document.getElementById("regName").value;
  let email = document.getElementById("regEmail").value;
  let password = document.getElementById("regPassword").value;
//  to show alert for empty fields
  if (name === "" || email === "" || password === "") {
    alert("Please fill all fields");
    return;
  }

// store data

  localStorage.setItem("userEmail", email);
  localStorage.setItem("userPassword", password);

//  success and switch
  alert("Registered successfully!");
  showLogin();
}

//  get user input

function login() {
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

//   reads stored data
  let storedEmail = localStorage.getItem("userEmail");
  let storedPassword = localStorage.getItem("userPassword");

  if (email === storedEmail && password === storedPassword) {
    alert("Login successful!");
  } else {
    alert("Invalid credentials");
  }
}