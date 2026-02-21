document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  const msg = document.getElementById("msg");

  // Credenciales internas (NO visibles en la página)
  const USER_OK = "admin";
  const PASS_OK = "1234";

  if (user === USER_OK && pass === PASS_OK) {
    msg.textContent = "Acceso correcto. Redirigiendo...";
    msg.style.color = "green";
    window.location.href = "dashboard.html";
  } else {
    msg.textContent = "Usuario o contraseña incorrectos.";
    msg.style.color = "red";
  }
});