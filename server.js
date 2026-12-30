const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Temporary storage: users disappear when the server restarts.
const users = [];

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function validUsername(username) {
  // Instagram-style: 1-30 chars, letters/numbers/period/underscore, no spaces.
  return /^[a-zA-Z0-9._]{1,30}$/.test(username);
}

app.post("/api/register", (req, res) => {
  const { name, username, phone, password } = req.body;

  if (!name || !username || !phone || !password) {
    return res.status(400).json({ message: "Please fill in every field." });
  }
  if (!validUsername(username)) {
    return res.status(400).json({
      message: "Username can contain letters, numbers, periods and underscores only (max 30 characters)."
    });
  }
  if (password.length < 8) {
    return res.status(400).json({ message: "Password must be at least 8 characters." });
  }
  if (!/^[0-9]{10}$/.test(phone)) {
    return res.status(400).json({ message: "Enter a valid 10-digit phone number." });
  }
  if (users.some(user => user.username.toLowerCase() === username.toLowerCase())) {
    return res.status(409).json({ message: "That username is already registered." });
  }

  users.push({ name, username, phone, password });
  res.json({ message: "Registration successful! You can now log in." });
});

app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(
    item => item.username.toLowerCase() === String(username).toLowerCase()
      && item.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Incorrect username or password." });
  }

  res.json({ message: "Login successful!", user: { name: user.name, username: user.username } });
});

app.listen(PORT, () => {
  console.log(`Website running at http://localhost:${PORT}`);
});