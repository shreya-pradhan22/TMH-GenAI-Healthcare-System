const express = require("express");
const router = express.Router();

const Report = require("../models/Report");

// Add Report
router.post("/", async (req, res) => {
  try {
    const report = await Report.create(req.body);

    res.status(201).json(report);
  } catch (err) {
    console.error("Report Error:", err);

    res.status(500).json({
      error: err.message
    });
  }
});

// Get All Reports
router.get("/all", async (req, res) => {
  try {
    const reports = await Report.find().sort({
      createdAt: -1
    });

    res.json(reports);
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

module.exports = router;