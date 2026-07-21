const express = require("express");
const router = express.Router();

const Appointment = require("../models/Appointment");

// =============================
// Schedule Appointment
// =============================
router.post("/", async (req, res) => {
  try {
    const appointment = await Appointment.create(req.body);

    res.status(201).json(appointment);

  } catch (err) {
  console.error("Appointment Error:");
  console.error(err);

  res.status(500).json({
    error: err.message,
  });
}
});

// =============================
// Get All Appointments
// =============================
router.get("/all", async (req, res) => {
  try {

    const appointments = await Appointment.find()
      .sort({ date: 1, time: 1 });

    res.json(appointments);

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

// =============================
// Get Upcoming Appointments
// =============================
router.get("/upcoming", async (req, res) => {
  try {

    const appointments = await Appointment.find({
      status: "Scheduled",
    }).sort({ date: 1, time: 1 });

    res.json(appointments);

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

// =============================
// Delete Appointment
// =============================
router.delete("/:id", async (req, res) => {
  try {

    await Appointment.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
    });

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(appointment);

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

module.exports = router;