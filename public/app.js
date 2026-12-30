const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const message = document.getElementById("message");

if (registerForm) {
  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = new FormData(registerForm);
    const data = Object.fromEntries(form.entries());

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      message.textContent = result.message;
      message.style.color = response.ok ? "#16803c" : "#b42318";

      if (response.ok) {
        setTimeout(() => window.location.href = "index.html", 1200);
      }
    } catch {
      message.textContent = "Could not connect to the server. Is it running?";
    }
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = new FormData(loginForm);
    const data = Object.fromEntries(form.entries());

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await response.json();

      if (!response.ok) {
        message.textContent = result.message;
        return;
      }

      // Temporary browser session; it is cleared when this tab is closed.
      sessionStorage.setItem("shopliteUser", JSON.stringify(result.user));
      window.location.href = "home.html";
    } catch {
      message.textContent = "Could not connect to the server. Is it running?";
    }
  });
}

const welcome = document.getElementById("welcome");
const logoutBtn = document.getElementById("logoutBtn");

if (welcome) {
  const user = sessionStorage.getItem("shopliteUser");
  if (!user) {
    window.location.href = "index.html";
  } else {
    welcome.textContent = `Hi, ${JSON.parse(user).name}`;
  }
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    sessionStorage.removeItem("shopliteUser");
    window.location.href = "index.html";
  });
}
