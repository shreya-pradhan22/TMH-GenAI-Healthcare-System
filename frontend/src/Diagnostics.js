import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import "./Diagnostics.css";

function Diagnostics() {
  const [form, setForm] = useState({
    patientName: "",
    testName: "",
    testDate: "",
    result: "Pending",
    doctorNotes: "",
    status: "Pending"
  });

  const [diagnostics, setDiagnostics] = useState([]);

  const loadDiagnostics = async () => {
  try {
    const response = await fetch(
      "http://localhost:5000/api/diagnostics/all"
    );

    const data = await response.json();

    setDiagnostics(data);

  } catch (err) {
    console.log(err);
  }
};

useEffect(() => {
  loadDiagnostics();
}, []);


  const handleChange = (e) => {
  setForm({
    ...form,
    [e.target.name]: e.target.value
  });
};

const addDiagnostic = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
      "http://localhost:5000/api/diagnostics",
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
  title: "Diagnostic Record Added!",
  text: "The diagnostic record has been saved successfully.",
  confirmButtonColor: "#4361ee",
  confirmButtonText: "OK",
  timer: 2500,
  timerProgressBar: true
});

    loadDiagnostics();

    setForm({
  patientName: "",
  testName: "",
  testDate: "",
  result: "Pending",
  doctorNotes: "",
  status: "Pending"
});

  } catch (err) {
    console.log(err);
  }
};

  return (
    <div className="diagnostics-page">
      <h1>Diagnostics</h1>
      <p>Manage patient diagnostic tests and results.</p>
<form className="diagnostic-form" onSubmit={addDiagnostic}>

  <input
    type="text"
    name="patientName"
    placeholder="Patient Name"
    value={form.patientName}
    onChange={handleChange}
  />

  <select name="testName" value={form.testName} onChange={handleChange}>
    <option value="">Select Diagnostic Test</option>
    <option value="Blood Test">Blood Test</option>
    <option value="MRI">MRI</option>
    <option value="CT Scan">CT Scan</option>
    <option value="X-Ray">X-Ray</option>
    <option value="Biopsy">Biopsy</option>
    <option value="Ultrasound">Ultrasound</option>
  </select>

  <input
    type="date"
    name="testDate"
    value={form.testDate}
    onChange={handleChange}
  />
<select
  name="result"
  value={form.result}
  onChange={handleChange}
>
  <option value="Pending">Result Pending</option>
  <option value="Normal">Normal</option>
  <option value="Abnormal">Abnormal</option>
</select>

<select
  name="status"
  value={form.status}
  onChange={handleChange}
>
  <option value="Pending">Pending</option>
  <option value="Completed">Completed</option>
</select>
  <textarea
    name="doctorNotes"
    placeholder="Doctor's Notes"
    value={form.doctorNotes}
    onChange={handleChange}
  />

  <button type="submit">
    Add Diagnostic Record
  </button>

</form>

<div className="diagnostic-records">

  <h2>Diagnostic Records</h2>

  {diagnostics.length === 0 ? (
    <p>No diagnostic records found.</p>
  ) : (
    <table className="diagnostic-table">

      <thead>
        <tr>
          <th>Patient</th>
          <th>Test</th>
          <th>Date</th>
          <th>Result</th>
          <th>Status</th>
          <th>Doctor's Notes</th>
        </tr>
      </thead>

      <tbody>
        {diagnostics.map((diagnostic) => (
          <tr key={diagnostic._id}>
            <td>{diagnostic.patientName}</td>
            <td>{diagnostic.testName}</td>
            <td>{diagnostic.testDate}</td>
            <td>{diagnostic.result}</td>
            <td>{diagnostic.status}</td>
            <td>{diagnostic.doctorNotes || "--"}</td>
          </tr>
        ))}
      </tbody>

    </table>
  )}

</div>

    </div>
  );
}

export default Diagnostics;