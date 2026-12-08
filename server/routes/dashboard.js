const express = require("express");
const pool = require("../db/pool");
const auth = require("../middleware/auth");
const router = express.Router();
router.use(auth);

router.get("/summary", async (req, res) => {
  try {
    const tables = ["students","teachers","departments","admissions","fees","attendance","notices"];
    const counts = {};
    for (const table of tables) {
      const [r] = await pool.query(`SELECT COUNT(*) AS total FROM \`${table}\``);
      counts[table] = r[0].total;
    }
    const [fee] = await pool.query("SELECT COALESCE(SUM(amount),0) AS billed, COALESCE(SUM(paid_amount),0) AS collected FROM fees");
    const [recent] = await pool.query("SELECT id, admission_no, first_name, last_name, program, created_at FROM students ORDER BY id DESC LIMIT 5");
    res.json({ counts, fees: fee[0], recentStudents: recent });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Dashboard data unavailable." });
  }
});
module.exports = router;
