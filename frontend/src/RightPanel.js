import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";import "./RightPanel.css";

function RightPanel() {
  const navigate = useNavigate();
  const [patient, setPatient] = useState({
    name: "",
    mrn: "--",
    age: "--",
    gender: "--",
    diagnosis: "--",
    stage: "--",
    status: "Waiting for Patient"
  });

const [appointments, setAppointments] = useState([]);

useEffect(() => {

  const fetchPatient = () => {
    fetch("http://localhost:5000/api/patient/summary")
      .then((res) => res.json())
      .then((data) => {
        setPatient({
          name: data.name,
          mrn: data.mrn,
          age: data.age ?? "--",
          gender: data.gender || "--",
          diagnosis: data.diagnosis || "--",
          stage: data.stage || "--",
          status: data.status
        });
      })
      .catch((err) => console.log(err));
  };

const fetchAppointments = () => {
  fetch("http://localhost:5000/api/appointments/all")
    .then((res) => res.json())
    .then((data) => {

      const now = new Date();

      const upcomingAppointments = data
        .filter((appointment) => {
          const appointmentDate = new Date(
            `${appointment.date}T${appointment.time || "00:00"}`
          );

          return appointmentDate >= now;
        })
        .sort((a, b) => {
          const dateA = new Date(
            `${a.date}T${a.time || "00:00"}`
          );

          const dateB = new Date(
            `${b.date}T${b.time || "00:00"}`
          );

          return dateA - dateB;
        });

      setAppointments(upcomingAppointments);
    })
    .catch((err) => console.log(err));
};

fetchPatient();
fetchAppointments();
  const interval = setInterval(() => {
    fetchPatient();
    fetchAppointments();
  }, 5000);

  return () => clearInterval(interval);

}, []);

  return (
    <div className="right-panel">

      {/* Patient Summary */}
      <div className="panel-card">

        <div className="panel-header">
          <h3>Patient Summary</h3>
          <span
            className="view-all"
            onClick={() => navigate("/patient-records")}
            style={{ cursor: "pointer" }}
          >
            View All
          </span>
        </div>

        <div className="patient-top">

          <div className="patient-avatar">
            {patient.name ? patient.name.charAt(0).toUpperCase() : "P"}
          </div>

          <div className="patient-info">
            <h4>{patient.name || "Current Patient"}</h4>

            <p>MRN: {patient.mrn}</p>

            <p>
              Age: {patient.age} &nbsp; | &nbsp; Gender: {patient.gender}
            </p>

          </div>

        </div>

        <div className="info-row">
          <span>Diagnosis:</span>
          <strong>{patient.diagnosis}</strong>
        </div>

        <div className="info-row">
          <span>Stage:</span>
          <strong>{patient.stage}</strong>
        </div>

        <span className="status">
          {patient.status}
        </span>

      </div>

      {/* Upcoming Appointments */}
      <div className="panel-card">

        <div className="panel-header">
          <h3>Upcoming Appointments</h3>
          <span
              className="view-all"
              onClick={() => navigate("/appointments/list")}
              style={{ cursor: "pointer" }}>
              View All
          </span>
        </div>

        {appointments.length === 0 ? (

  <div className="appointment">
    <div>
      <h4>No Upcoming Appointments</h4>
      <p>Appointment details will appear here.</p>
      <small>--</small>
    </div>
  </div>

) : (

  <div className="appointment">

    <div>

      <h4>Patient: <u>{appointments[0].patientName}</u></h4>

      <p><strong>{appointments[0].doctor}</strong></p>

      <p>{appointments[0].department}</p>

      <small>
        <b>Scheduled:</b> {appointments[0].date} | {appointments[0].time}
      </small>

      <p>{appointments[0].reason}</p>

    </div>

  </div>

)}

      </div>

      {/* Quick Links */}
<div className="panel-card">

  <h3>Quick Links</h3>

  <a
    href="https://www.who.int/publications/guidelines"
    target="_blank"
    rel="noopener noreferrer"
    className="quick-link"
  >
    Clinical Guidelines
  </a>

  <br />

  <a
    href="https://www.drugs.com/"
    target="_blank"
    rel="noopener noreferrer"
    className="quick-link"
  >
    Drug Database
  </a>

  <br />

  <a
    href="https://www.nccn.org/guidelines/category_1"
    target="_blank"
    rel="noopener noreferrer"
    className="quick-link"
  >
    Cancer Protocols
  </a>

  <br />

  <a
    href="https://pubmed.ncbi.nlm.nih.gov/"
    target="_blank"
    rel="noopener noreferrer"
    className="quick-link"
  >
    Research Papers
  </a>

</div>
    </div>

  );
}

export default RightPanel;