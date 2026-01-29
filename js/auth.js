const API = "https://subscription-qa-system.onrender.com/api";

function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
  .then(async res => {
    const data = await res.json();

    if (!res.ok) {
      document.getElementById("msg").innerText = data.message;
      return;
    }

    localStorage.setItem("token", data.token);
    window.location = "pricing.html";
  })
  .catch(() => {
    document.getElementById("msg").innerText = "Server not responding";
  });
}

function register() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const error = document.getElementById("error");

  error.innerText = "";

  if (!email.endsWith("@gmail.com")) {
    error.innerText = "Only Gmail addresses are allowed";
    return;
  }

  if (
    password.length < 8 ||
    !/[A-Z]/.test(password) ||
    !/[a-z]/.test(password) ||
    !/[0-9]/.test(password) ||
    !/[@#$!%*?&]/.test(password)
  ) {
    error.innerText =
      "Password must be strong (8 chars, uppercase, lowercase, number & symbol)";
    return;
  }

  if (password !== confirmPassword) {
    error.innerText = "Passwords do not match";
    return;
  }

  fetch(`${API}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
  .then(async res => {
    const data = await res.json();

    if (!res.ok) {
      error.innerText = data.message;
      return;
    }

    window.location = "index.html";
  })
  .catch(() => {
    error.innerText = "Server not responding";
  });
}

function logout() {
  localStorage.removeItem("token");
  window.location = "index.html";
}
