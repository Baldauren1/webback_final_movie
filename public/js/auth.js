// LOGIN
document.getElementById("loginForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const emailEl = document.getElementById("email");
  const passEl = document.getElementById("password");

  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: emailEl.value.trim(),
      password: passEl.value
    })
  });

  const data = await res.json();
  if (!res.ok) return alert((data.details?.join("\n")) || data.message || "Login failed");

  localStorage.setItem("token", data.token);
  location.href = "index.html";
});

// REGISTER
document.getElementById("registerForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const usernameEl = document.getElementById("username");
  const emailEl = document.getElementById("email");
  const passEl = document.getElementById("password");

  const res = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: usernameEl.value.trim(),
      email: emailEl.value.trim(),
      password: passEl.value
    })
  });

  const data = await res.json();
  if (!res.ok) return alert((data.details?.join("\n")) || data.message || "Register failed");

  location.href = "login.html";
});
