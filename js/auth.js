// auth.js
const authScreen = document.getElementById("authScreen");
const siteContent = document.getElementById("siteContent");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const registerBtn = document.getElementById("registerBtn");
const backToLogin = document.getElementById("backToLogin");
const forgotPasswordLink = document.getElementById("forgotPasswordLink");
const forgotPasswordForm = document.getElementById("forgotPasswordForm");
const backToLoginFromReset = document.getElementById("backToLoginFromReset");

let users = JSON.parse(localStorage.getItem("users")) || [];

// Switch to register
registerBtn.onclick = () => {
  loginForm.style.display = "none";
  registerForm.style.display = "block";
};

// Back to login
backToLogin.onclick = () => {
  registerForm.style.display = "none";
  loginForm.style.display = "block";
};

// Register
registerForm.onsubmit = e => {
  e.preventDefault();
  const newUser = {
    username: document.getElementById("newUsername").value,
    password: document.getElementById("newPassword").value
  };
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));
  alert("Registration successful! Please login.");
  registerForm.reset();
  registerForm.style.display = "none";
  loginForm.style.display = "block";
};

// Login
loginForm.onsubmit = e => {
  e.preventDefault();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    authScreen.style.display = "none";
    siteContent.style.display = "block";
    displayMovies(movies); // call from movies.js
  } else {
    alert("Invalid credentials. Try again!");
  }
};
// Forgot password
forgotPasswordLink.onclick = () => {
  loginForm.style.display = "none";
  forgotPasswordForm.style.display = "block";
};

backToLoginFromReset.onclick = () => {
  forgotPasswordForm.style.display = "none";
  loginForm.style.display = "block";
};

forgotPasswordForm.onsubmit = e => {
  e.preventDefault();
  const resetUsername = document.getElementById("resetUsername").value;
  const resetPassword = document.getElementById("resetPassword").value;

  const userIndex = users.findIndex(u => u.username === resetUsername);
  if (userIndex !== -1) {
    users[userIndex].password = resetPassword;
    localStorage.setItem("users", JSON.stringify(users));
    alert("Password reset successful! Please login with your new password.");
    forgotPasswordForm.reset();
    forgotPasswordForm.style.display = "none";
    loginForm.style.display = "block";
  } else {
    alert("Username not found. Please register first.");
  }
};
