const express = require("express");
const router = express.Router();

const Diagnostic = require("../models/Diagnostic");

// Add diagnostic record
router.post("/", async (req, res) => {
  try {
    const diagnostic = await Diagnostic.create(req.body);

    res.status(201).json(diagnostic);
  } catch (err) {
    console.error("Diagnostic Error:", err);

    res.status(500).json({
      error: err.message
    });
  }
});

// Get all diagnostic records
router.get("/all", async (req, res) => {
  try {
    const diagnostics = await Diagnostic.find().sort({
      createdAt: -1
    });

    res.json(diagnostics);
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

module.exports = router;