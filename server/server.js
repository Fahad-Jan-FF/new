require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const path = require("path");
const app = express();

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.includes("replace-this")) {
  console.warn("WARNING: Set a unique JWT_SECRET in your .env file before using this application.");
}
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json({ limit: "1mb" }));
app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/data", require("./routes/data"));
app.use("/api/dashboard", require("./routes/dashboard"));
app.use("/api/ai", require("./routes/ai"));
app.use(express.static(path.join(__dirname, "..", "public")));
app.get("*", (req, res) => res.sendFile(path.join(__dirname, "..", "public", "index.html")));

const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`CMS server running at http://localhost:${port}`));
