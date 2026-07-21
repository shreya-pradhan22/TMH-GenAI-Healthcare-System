const mongoose = require("mongoose");

const diagnosticSchema = new mongoose.Schema(
  {
    patientName: {
      type: String,
      required: true
    },

    testName: {
      type: String,
      required: true
    },

    testDate: {
      type: String,
      required: true
    },

    result: {
      type: String,
      default: "Pending"
    },

    doctorNotes: {
      type: String,
      default: ""
    },

    status: {
      type: String,
      default: "Pending"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Diagnostic", diagnosticSchema);