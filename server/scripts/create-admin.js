require("dotenv").config();
const bcrypt = require("bcryptjs");
const pool = require("../db/pool");

(async () => {
  const username = process.argv[2] || "admin";
  const password = process.argv[3];
  const fullName = process.argv[4] || "System Administrator";
  if (!password || password.length < 12) {
    console.error("Usage: npm run admin:create -- admin YOUR_LONG_PASSWORD \"Administrator Name\"");
    console.error("Choose a password of at least 12 characters.");
    process.exit(1);
  }
  const hash = await bcrypt.hash(password, 12);
  await pool.execute(
    "INSERT INTO users (username, full_name, role, password_hash) VALUES (?, ?, 'admin', ?) ON DUPLICATE KEY UPDATE full_name=VALUES(full_name), password_hash=VALUES(password_hash), role='admin', status='active'",
    [username, fullName, hash]
  );
  console.log(`Admin account '${username}' created/updated.`);
  await pool.end();
})().catch(err => { console.error(err.message); process.exit(1); });
