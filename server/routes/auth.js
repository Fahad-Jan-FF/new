const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../db/pool");
const router = express.Router();

router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body || {};
    if (!username || !password) return res.status(400).json({ error: "Username and password are required." });
    const [rows] = await pool.execute(
      "SELECT id, username, full_name, email, role, status, password_hash FROM users WHERE username = ? LIMIT 1",
      [username]
    );
    const user = rows[0];
    if (!user || user.status !== "active" || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: "Invalid username or password." });
    }
    const token = jwt.sign(
      { id: user.id, username: user.username, name: user.full_name, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );
    delete user.password_hash;
    res.json({ token, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Unable to sign in. Check database configuration." });
  }
});

router.get("/me", require("../middleware/auth"), (req, res) => res.json({ user: req.user }));
module.exports = router;
