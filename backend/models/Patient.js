const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({

  name: {
    type: String,
    default: ""
  },

  mrn: {
    type: String,
    default: "TMH0001"
  },

  age: {
    type: String,
    default: ""
  },

  gender: {
    type: String,
    default: ""
  },

  chiefComplaint: {
  type: String,
  default: ""
},

consultationNotes: {
  type: String,
  default: ""
},

symptoms: {
    type: [String],
    default: []
  },

  duration: {
    type: String,
    default: ""
  },

  diagnosis: {
    type: String,
    default: "Under Evaluation"
  },

  stage: {
    type: String,
    default: "Patient Registration"
  },

  status: {
    type: String,
    default: "Awaiting Patient Details"
  },

  consultationStep: {
    type: Number,
    default: 1
  }

}, { timestamps: true });

module.exports = mongoose.model("Patient", patientSchema);