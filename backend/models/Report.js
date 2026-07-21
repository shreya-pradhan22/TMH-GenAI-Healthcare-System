const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
  {
    patientName: {
      type: String,
      required: true
    },

    reportType: {
      type: String,
      required: true
    },

    reportDate: {
      type: String,
      required: true
    },

    doctorName: {
      type: String,
      required: true
    },

    findings: {
      type: String,
      required: true
    },

    status: {
      type: String,
      default: "Completed"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Report", reportSchema);