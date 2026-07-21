import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import "./Appointments.css";
import Swal from "sweetalert2";

function Appointments() {
  const location = useLocation();
  const navigate = useNavigate();

  const editingAppointment = location.state?.appointment;
  const [patients, setPatients] = useState([]);

  const [form, setForm] = useState({
    // patientId: "",
    patientName: "",
    doctor: "",
    department: "",
    date: "",
    time: "",
    reason: ""
  });

  useEffect(() => {
  loadPatients();

  if (editingAppointment) {
    setForm({
      patientId: editingAppointment.patientId,
      patientName: editingAppointment.patientName,
      doctor: editingAppointment.doctor,
      department: editingAppointment.department,
      date: editingAppointment.date,
      time: editingAppointment.time,
      reason: editingAppointment.reason,
    });
  }

}, []);

  const loadPatients = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/patient/all");

      const validPatients = res.data.filter(
        (p) => p.name && p.name.trim() !== ""
      );

      setPatients(validPatients);

    } catch (err) {
      console.log(err);
    }
  };

  const handlePatient = (e) => {

    const patient = patients.find(
      (p) => p._id === e.target.value
    );

    setForm({
      ...form,
      patientId: patient._id,
      patientName: patient.name
    });

  };

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  const scheduleAppointment = async (e) => {

  e.preventDefault();
  console.log("Form Data:", form);
  try {

    if (editingAppointment) {
  setForm({
    patientName: editingAppointment.patientName || "",
    doctor: editingAppointment.doctor || "",
    department: editingAppointment.department || "",
    date: editingAppointment.date || "",
    time: editingAppointment.time || "",
    reason: editingAppointment.reason || "",
  });
}else {

      await axios.post(
        "http://localhost:5000/api/appointments",
        form
      );

      Swal.fire({
                  icon: "success",
                  title: "Appointment Scheduled!",
                  text: "The appointment has been scheduled successfully.",
                  confirmButtonColor: "#4361ee",
                  confirmButtonText: "OK",
                  timer: 2500,
                  timerProgressBar: true,
                });

    }

    setForm({
      // patientId: "",
      patientName: "",
      doctor: "",
      department: "",
      date: "",
      time: "",
      reason: ""
    });

    navigate("/appointments/list");

  } catch (err) {
  console.log(err.response?.data);
  console.log(err);
}

};
  return (

    <div className="appointments-page">

      <h1>Schedule Appointment</h1>

      <form onSubmit={scheduleAppointment}>

        <input
          type="text"
          name="patientName"
          placeholder="Patient Name"
          value={form.patientName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="doctor"
          placeholder="Doctor Name"
          value={form.doctor}
          onChange={handleChange}
        />

        <select
  name="department"
  value={form.department}
  onChange={handleChange}
  required
>
  <option value="">Select Department</option>

  <option value="Oncology">Oncology</option>
  <option value="Radiation Oncology">Radiation Oncology</option>
  <option value="Medical Oncology">Medical Oncology</option>
  <option value="Surgical Oncology">Surgical Oncology</option>
  <option value="Hematology">Hematology</option>
  <option value="Pediatrics">Pediatrics</option>
  <option value="Gynecology">Gynecology</option>
  <option value="Cardiology">Cardiology</option>
  <option value="Neurology">Neurology</option>
  <option value="Orthopedics">Orthopedics</option>
  <option value="ENT">ENT</option>
  <option value="Dentistry">Dentistry</option>
  <option value="Dermatology">Dermatology</option>
  <option value="Pulmonology">Pulmonology</option>
  <option value="Nephrology">Nephrology</option>
  <option value="Urology">Urology</option>
  <option value="Ophthalmology">Ophthalmology</option>
  <option value="Emergency">Emergency</option>
</select>

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
        />

        <input
          type="time"
          name="time"
          value={form.time}
          onChange={handleChange}
        />

        <textarea
          name="reason"
          placeholder="Reason"
          value={form.reason}
          onChange={handleChange}
        />

       <button type="submit">
            {editingAppointment
              ? "Update Appointment"
              : "Schedule Appointment"}
          </button>

      </form>

    </div>

  );

}

export default Appointments;