const express = require("express");
const pool = require("../db/pool");
const auth = require("../middleware/auth");
const router = express.Router();

const allowedTables = new Set([
  "students","teachers","departments","programs","subjects","classes","admissions",
  "attendance","timetables","exams","results","assignments","fees","transactions",
  "employees","payroll","leave_requests","library_books","library_loans","vehicles",
  "hostel_rooms","inventory","notices","complaints"
]);

router.use(auth);

router.get("/:table", async (req, res) => {
  const table = req.params.table;
  if (!allowedTables.has(table)) return res.status(404).json({ error: "Module not found." });
  try {
    const [rows] = await pool.query(`SELECT * FROM \`${table}\` ORDER BY id DESC LIMIT 500`);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not load records." });
  }
});

router.post("/:table", async (req, res) => {
  const table = req.params.table;
  if (!allowedTables.has(table)) return res.status(404).json({ error: "Module not found." });
  const data = req.body || {};
  const keys = Object.keys(data).filter(k => /^[a-z_]+$/.test(k));
  if (!keys.length) return res.status(400).json({ error: "Enter at least one field." });
  try {
    const cols = keys.map(k => `\`${k}\``).join(",");
    const marks = keys.map(() => "?").join(",");
    const [result] = await pool.execute(`INSERT INTO \`${table}\` (${cols}) VALUES (${marks})`, keys.map(k => data[k] ?? null));
    await pool.execute("INSERT INTO audit_logs (user_id, action, entity, entity_id) VALUES (?, 'CREATE', ?, ?)", [req.user.id, table, result.insertId]);
    const [rows] = await pool.execute(`SELECT * FROM \`${table}\` WHERE id = ?`, [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "Could not save record. Check the values and database schema." });
  }
});

router.put("/:table/:id", async (req, res) => {
  const table = req.params.table;
  if (!allowedTables.has(table)) return res.status(404).json({ error: "Module not found." });
  const keys = Object.keys(req.body || {}).filter(k => /^[a-z_]+$/.test(k));
  if (!keys.length) return res.status(400).json({ error: "No changes provided." });
  try {
    const sets = keys.map(k => `\`${k}\` = ?`).join(",");
    await pool.execute(`UPDATE \`${table}\` SET ${sets} WHERE id = ?`, [...keys.map(k => req.body[k] ?? null), req.params.id]);
    await pool.execute("INSERT INTO audit_logs (user_id, action, entity, entity_id) VALUES (?, 'UPDATE', ?, ?)", [req.user.id, table, req.params.id]);
    const [rows] = await pool.execute(`SELECT * FROM \`${table}\` WHERE id = ?`, [req.params.id]);
    res.json(rows[0] || null);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "Could not update record." });
  }
});

router.delete("/:table/:id", async (req, res) => {
  const table = req.params.table;
  if (!allowedTables.has(table)) return res.status(404).json({ error: "Module not found." });
  try {
    await pool.execute(`DELETE FROM \`${table}\` WHERE id = ?`, [req.params.id]);
    await pool.execute("INSERT INTO audit_logs (user_id, action, entity, entity_id) VALUES (?, 'DELETE', ?, ?)", [req.user.id, table, req.params.id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not delete record." });
  }
});

module.exports = router;
