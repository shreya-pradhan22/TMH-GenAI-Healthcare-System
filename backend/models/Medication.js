const mongoose = require("mongoose");

const medicationSchema = new mongoose.Schema(
  {
    patientName: {
      type: String,
      required: true
    },

    medicineName: {
      type: String,
      required: true
    },

    dosage: {
      type: String,
      required: true
    },

    frequency: {
      type: String,
      required: true
    },

    duration: {
      type: String,
      required: true
    },

    instructions: {
      type: String,
      default: ""
    },

    status: {
      type: String,
      default: "Active"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Medication", medicationSchema);