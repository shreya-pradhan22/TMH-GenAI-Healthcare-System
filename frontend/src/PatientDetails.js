import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./PatientDetails.css";

function PatientDetails() {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/patient/${id}`);
        const data = await response.json();
        setPatient(data);
      } catch (err) {
        console.error("Error fetching patient details:", err);
      }
    };

    fetchPatient();
  }, [id]);

  if (!patient) {
    return <div className="patient-details">Loading...</div>;
  }

  return (
    <div className="patient-details">
      <h1>Patient Details</h1>
      <div className="patient-info-card">
        <p><strong>Name:</strong> {patient.name || "--"}</p>
        <p><strong>MRN:</strong> {patient.mrn || "--"}</p>
        <p><strong>Age:</strong> {patient.age || "--"}</p>
        <p><strong>Gender:</strong> {patient.gender || "--"}</p>
        <p><strong>Diagnosis:</strong> {patient.diagnosis || "--"}</p>
        <p><strong>Stage:</strong> {patient.stage || "--"}</p>
        <p><strong>Status:</strong> {patient.status || "--"}</p>
      </div>
    </div>
  );
}

export default PatientDetails;