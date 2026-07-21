import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import "./Medications.css";

function Medications() {
  const [form, setForm] = useState({
  patientName: "",
  medicineName: "",
  dosage: "",
  frequency: "",
  duration: "",
  instructions: "",
  status: "Active"
});
const [medications, setMedications] = useState([]);

const loadMedications = async () => {
  try {
    const response = await fetch(
      "http://localhost:5000/api/medications/all"
    );

    const data = await response.json();

    setMedications(data);

  } catch (err) {
    console.log(err);
  }
};
useEffect(() => {
  loadMedications();
}, []);
const handleChange = (e) => {
  setForm({
    ...form,
    [e.target.name]: e.target.value
  });
};
const addMedication = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
      "http://localhost:5000/api/medications",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.log(data);
      return;
    }

    Swal.fire({
  icon: "success",
  title: "Medication Added!",
  text: "The medication has been saved successfully.",
  confirmButtonColor: "#4361ee",
  confirmButtonText: "OK",
  timer: 2500,
  timerProgressBar: true
});

loadMedications();

    setForm({
  patientName: "",
  medicineName: "",
  dosage: "",
  frequency: "",
  duration: "",
  instructions: "",
  status: "Active"
});

  } catch (err) {
    console.log(err);
  }
};
  return (
    <div className="medications-page">

      <h1>Medications</h1>

      <p className="medications-subtitle">
        Manage patient prescriptions and medications.
      </p>
      <form className="medication-form" onSubmit={addMedication}>
        <input
          type="text"
          name="patientName"
          placeholder="Patient Name"
          value={form.patientName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="medicineName"
          placeholder="Medicine Name"
          value={form.medicineName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="dosage"
          placeholder="Dosage (e.g. 500 mg)"
          value={form.dosage}
          onChange={handleChange}
        />

        <select
          name="frequency"
          value={form.frequency}
          onChange={handleChange}
        >
          <option value="">Select Frequency</option>
          <option value="Once Daily">Once Daily</option>
          <option value="Twice Daily">Twice Daily</option>
          <option value="Three Times Daily">Three Times Daily</option>
          <option value="As Needed">As Needed</option>
        </select>

        <input
          type="text"
          name="duration"
          placeholder="Duration (e.g. 7 days)"
          value={form.duration}
          onChange={handleChange}
        />

        <textarea
          name="instructions"
          placeholder="Special Instructions"
          value={form.instructions}
          onChange={handleChange}
        />

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="Active">Active</option>
          <option value="Completed">Completed</option>
          <option value="Discontinued">Discontinued</option>
        </select>

        <button type="submit">
          Add Medication
        </button>

      </form>

      <div className="medication-records">

        <h2>Medication Records</h2>

        {medications.length === 0 ? (
          <p>No medication records found.</p>
        ) : (
          <table className="medication-table">

            <thead>
              <tr>
                <th>Patient</th>
                <th>Medicine</th>
                <th>Dosage</th>
                <th>Frequency</th>
                <th>Duration</th>
                <th>Instructions</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {medications.map((medication) => (
                <tr key={medication._id}>
                  <td>{medication.patientName}</td>
                  <td>{medication.medicineName}</td>
                  <td>{medication.dosage}</td>
                  <td>{medication.frequency}</td>
                  <td>{medication.duration}</td>
                  <td>{medication.instructions || "--"}</td>
                  <td>{medication.status}</td>
                </tr>
              ))}
            </tbody>

          </table>
        )}

      </div>
    </div>
  );
}

export default Medications;