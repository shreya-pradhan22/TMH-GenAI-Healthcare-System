const express = require("express");
const router = express.Router();

const Medication = require("../models/Medication");

// Add medication
router.post("/", async (req, res) => {
  try {
    const medication = await Medication.create(req.body);

    res.status(201).json(medication);
  } catch (err) {
    console.error("Medication Error:", err);

    res.status(500).json({
      error: err.message
    });
  }
});

// Get all medications
router.get("/all", async (req, res) => {
  try {
    const medications = await Medication.find().sort({
      createdAt: -1
    });

    res.json(medications);
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

module.exports = router;