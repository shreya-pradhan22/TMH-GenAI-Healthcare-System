import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";import Swal from "sweetalert2";
import "./Reports.css";

function Reports() {
    const [form, setForm] = useState({
  patientName: "",
  reportType: "",
  reportDate: "",
  doctorName: "",
  findings: "",
  status: "Completed"
});

const [reports, setReports] = useState([]);

const loadReports = async () => {
  try {
    const response = await fetch(
      "http://localhost:5000/api/reports/all"
    );

    const data = await response.json();

    setReports(data);
  } catch (err) {
    console.log(err);
  }
};
useEffect(() => {
  loadReports();
}, []);

const handleChange = (e) => {
  setForm({
    ...form,
    [e.target.name]: e.target.value
  });
};

const addReport = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
      "http://localhost:5000/api/reports",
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
  title: "Report Added!",
  text: "The medical report has been saved successfully.",
  confirmButtonColor: "#4361ee",
  confirmButtonText: "OK",
  timer: 2500,
  timerProgressBar: true
});
loadReports();
setForm({
  patientName: "",
  reportType: "",
  reportDate: "",
  doctorName: "",
  findings: "",
  status: "Completed"
});

  } catch (err) {
    console.log(err);
  }
};

  return (
    <div className="reports-page">

      <h1>Reports</h1>

      <p className="reports-subtitle">
        Manage and view patient medical reports.
      </p>
      <form className="report-form" onSubmit={addReport}>

            <input
                type="text"
                name="patientName"
                placeholder="Patient Name"
                value={form.patientName}
                onChange={handleChange}
            />

            <select
                name="reportType"
                value={form.reportType}
                onChange={handleChange}
            >
                <option value="">Select Report Type</option>
                <option value="Blood Test Report">Blood Test Report</option>
                <option value="MRI Report">MRI Report</option>
                <option value="CT Scan Report">CT Scan Report</option>
                <option value="X-Ray Report">X-Ray Report</option>
                <option value="Biopsy Report">Biopsy Report</option>
                <option value="Ultrasound Report">Ultrasound Report</option>
            </select>

            <input
                type="date"
                name="reportDate"
                value={form.reportDate}
                onChange={handleChange}
            />

            <input
                type="text"
                name="doctorName"
                placeholder="Doctor Name"
                value={form.doctorName}
                onChange={handleChange}
            />

            <textarea
                name="findings"
                placeholder="Report Findings"
                value={form.findings}
                onChange={handleChange}
            />

            <select
                name="status"
                value={form.status}
                onChange={handleChange}
            >
                <option value="Completed">Completed</option>
                <option value="Pending">Pending</option>
            </select>

            <button type="submit">
                Add Report
            </button>

            </form>

        <div className="report-records">

        <h2>Medical Reports</h2>

        {reports.length === 0 ? (
            <p>No reports found.</p>
        ) : (
            <table className="report-table">

            <thead>
                <tr>
                <th>Patient</th>
                <th>Report Type</th>
                <th>Date</th>
                <th>Doctor</th>
                <th>Findings</th>
                <th>Status</th>
                </tr>
            </thead>

            <tbody>
                {reports.map((report) => (
                <tr key={report._id}>
                    <td>{report.patientName}</td>
                    <td>{report.reportType}</td>
                    <td>{report.reportDate}</td>
                    <td>{report.doctorName}</td>
                    <td>{report.findings}</td>
                    <td>{report.status}</td>
                </tr>
                ))}
            </tbody>

            </table>
        )}

        </div>
    </div>
  );
}

export default Reports;