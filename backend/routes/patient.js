const express = require("express");
const router = express.Router();

const Patient = require("../models/Patient");
const Chat = require("../models/Chat");

// =========================
// Patient Summary
// =========================
router.get("/summary", async (req, res) => {
  try {
    const patient = await Patient.findOne().sort({ createdAt: -1 });

if (!patient) {
  return res.json({});
}

res.json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =========================
// Reset Patient (New Chat)
// =========================
router.post("/reset", async (req, res) => {

    try {

        const patient = await Patient.create({

            name: "",
            mrn: "TMH" + Date.now(),
            age: "",
            gender: "",
            chiefComplaint: "",
            symptoms: [],
            duration: "",
            diagnosis: "Under Evaluation",
            stage: "Patient Registration",
            status: "Awaiting Patient Details",
            consultationStep: 1

        });

        res.json({

            success: true,
            patientId: patient._id,
            patient,

        });

    }

    catch (err) {

        res.status(500).json({

            error: err.message

        });

    }

});

// =========================
// Get All Patients
// =========================

router.get("/all", async (req, res) => {

    try {

        const patients = await Patient.find()
            .sort({ createdAt: -1 });

        res.json(patients);

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

});
// =========================
// Get Single Patient by ID
// =========================
router.get("/:id", async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({
        error: "Patient not found"
      });
    }

    res.json(patient);

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});
module.exports = router;