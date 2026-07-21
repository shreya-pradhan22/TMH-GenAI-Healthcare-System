const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({

    patientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Patient",
        required: false
    },

    patientName: {
        type: String,
        required: true
    },

    doctor: {
        type: String,
        required: true
    },

    department: {
        type: String,
        required: true
    },

    date: {
        type: String,
        required: true
    },

    time: {
        type: String,
        required: true
    },

    reason: {
        type: String,
        required: true
    },

    status: {
        type: String,
        default: "Scheduled"
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Appointment", appointmentSchema);