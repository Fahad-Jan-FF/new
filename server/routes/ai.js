const express = require("express");
const auth = require("../middleware/auth");
const router = express.Router();
router.use(auth);

// Safe starter endpoint: intentionally does not send student data to a third party.
// Add a provider integration only after configuring credentials, consent, and data policies.
router.post("/assistant", async (req, res) => {
  const prompt = String(req.body?.message || "").trim();
  if (!prompt) return res.status(400).json({ error: "Write a question first." });
  res.json({
    answer: "The AI assistant interface is ready, but no AI provider is configured. Set up an approved AI provider and its API key in the server environment before enabling live AI responses. Do not submit sensitive student information to an external AI service without college approval."
  });
});
module.exports = router;
