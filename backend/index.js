"use strict";

const express = require("express");
const cors = require("cors");

const { handleBFHL } = require("./src/controllers/bfhlController");
const { errorHandler } = require("./src/middleware/errorHandler");
const { requestLogger } = require("./src/middleware/requestLogger");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "1mb" }));

app.use(requestLogger);

app.get("/", (req, res) => {
  res.status(200).json({ status: "ok", message: "BFHL API is running" });
});

app.post("/bfhl", handleBFHL);

app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.path} not found` });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`✅ BFHL API server running on http://localhost:${PORT}`);
  console.log(`   POST /bfhl  — main endpoint`);
  console.log(`   GET  /      — health check`);
});

module.exports = app;
