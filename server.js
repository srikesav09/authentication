const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


const app = express();

app.use(express.json());
app.use(express.static('public'));
const cookieParser = require('cookie-parser');
app.use(cookieParser());

const SECRET = "mysecretkey";

let users = []; // temporary storage

// 🟢 Signup
app.post('/signup', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.send("Email and password required");
  }

  const exists = users.find(u => u.email === email);
  if (exists) return res.send("User already exists");

  const hashedPassword = await bcrypt.hash(password, 10);

  users.push({ email, password: hashedPassword });

  res.send("Signup successful");
});
console.log(users);
// 🔑 Login
app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email);
  if (!user) return res.send("User not found");

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.send("Wrong password");

  const token = jwt.sign(
    { email: user.email },
    SECRET,
    { expiresIn: '1h' }
  );

  res.cookie("token", token, {
    httpOnly: true,   // 🔐 cannot access from JS
    secure: false     // true in production (HTTPS)
  });

  res.send("Login successful");
});

// 🔐 Middleware
function auth(req, res, next) {
  const token = req.cookies.token;

  if (!token) return res.send("Access denied");

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch {
    res.send("Invalid token");
  }
}

// 🔒 Dashboard
app.get('/dashboard', auth, (req, res) => {
  res.send("Welcome " + req.user.email + " 🎉");
});

// Default route
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/login.html');
});

app.get('/logout', (req, res) => {
  res.clearCookie("token");
  res.send("Logged out");
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));