// Simple Node.js/Express authentication server
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
const app = express();

app.use(cors());
app.use(bodyParser.json());

// In-memory user store (for demo only)
const users = [];

// Signup endpoint
app.post('/signup', (req, res) => {
  const { fullName, email, password } = req.body;
  if (!fullName || !email || !password) {
    return res.status(400).json({ message: 'All fields required.' });
  }
  if (users.find(u => u.email === email)) {
    return res.status(409).json({ message: 'Email already registered.' });
  }
  users.push({ fullName, email, password });
  res.json({ message: 'Signup successful.' });
});

// Login endpoint
app.post('/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }
  res.json({ message: 'Login successful.', user: { fullName: user.fullName, email: user.email } });
});

const PORT = process.env.AUTH_PORT || 5001;
app.listen(PORT, () => {
  console.log(`Auth server running on port ${PORT}`);
});
