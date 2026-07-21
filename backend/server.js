const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const axios = require('axios');
const dotenv = require('dotenv');
const chatRoutes = require('./routes/chat');
const appointmentRoutes = require("./routes/appointment");
const diagnosticRoutes = require("./routes/diagnostic");
const patientRoutes = require("./routes/patient");
const medicationRoutes = require("./routes/medication");
const reportRoutes = require("./routes/report");

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

const mongoURI = process.env.MONGODB_URI;

mongoose.connect(mongoURI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Routes
app.use('/api', chatRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/diagnostics", diagnosticRoutes);
app.use("/api/patient", patientRoutes);
app.use("/api/medications", medicationRoutes);
app.use("/api/reports", reportRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});

