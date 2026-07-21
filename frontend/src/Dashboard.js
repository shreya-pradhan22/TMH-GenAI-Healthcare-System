import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

import {
  FaUserInjured,
  FaCalendarCheck,
  FaFileMedical,
  FaRobot
} from "react-icons/fa";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

function Dashboard() {
  const [patientCount, setPatientCount] = useState(0);
  const [appointmentCount, setAppointmentCount] = useState(0);
  const [reportCount, setReportCount] = useState(0);
  const [appointments, setAppointments] = useState([]);
  const [consultationCount, setConsultationCount] = useState(0);
  const navigate = useNavigate();

  // ============================
  // Fetch Dashboard Data
  // ============================

  useEffect(() => {
    // Fetch patients
    fetch("http://localhost:5000/api/patient/all")
      .then((res) => res.json())
      .then((data) => {
        const validPatients = data.filter(
        (patient) =>
          patient.name &&
          patient.name.trim() !== ""
      );

      setPatientCount(validPatients.length);
            })
      .catch((err) => console.log(err));

    // Fetch appointments
    fetch("http://localhost:5000/api/appointments/all")
      .then((res) => res.json())
      .then((data) => {
        setAppointmentCount(data.length);
        setAppointments(data);
      })
      .catch((err) => console.log(err));
      // Fetch reports
      fetch("http://localhost:5000/api/reports/all")
        .then((res) => res.json())
        .then((data) => {
          setReportCount(data.length);
        })
      fetch("http://localhost:5000/api/history")
        .then((res) => res.json())
        .then((data) => {
          setConsultationCount(data.length);
        })

  .catch((err) => console.log(err));
  }, []);

  // ============================
  // Department Chart Data
  // ============================

  const departmentData = Object.values(
    appointments.reduce((acc, appointment) => {
      const department = appointment.department || "Other";

      if (!acc[department]) {
        acc[department] = {
          department: department,
          appointments: 0
        };
      }

      acc[department].appointments += 1;

      return acc;
    }, {})
  );

  // ============================
  // Appointment Status Data
  // ============================

  const statusData = [
    {
      name: "Scheduled",
      value: appointments.filter(
        (appointment) => appointment.status === "Scheduled"
      ).length
    },
    {
      name: "Completed",
      value: appointments.filter(
        (appointment) => appointment.status === "Completed"
      ).length
    },
    {
      name: "Cancelled",
      value: appointments.filter(
        (appointment) => appointment.status === "Cancelled"
      ).length
    }
  ];

  const COLORS = ["#f59e0b", "#22c55e", "#ef4444"];
  const BAR_COLORS = [
  "#8b5cf6",
  "#f59e0b",
  "#10b981",
  "#f43f5e",
  "#06b6d4",
  "#ec4899"
];
  return (
    <div className="dashboard-page">

      {/* ================= HEADER ================= */}

      <div className="dashboard-header">
        <h1>Dashboard</h1>

        <p>
          Welcome to the TMH GenAI Hospital Dashboard
        </p>
      </div>


      {/* ================= STAT CARDS ================= */}

      <div className="stats-grid">

        {/* Total Patients */}

        <div
          className="stat-card clickable-card"
          onClick={() => navigate("/patient-records")}
        >

          <div className="stat-icon">
            <FaUserInjured />
          </div>

          <div>
            <h2>{patientCount}</h2>
            <p>Total Patients</p>
          </div>

        </div>


        {/* Appointments */}

        <div
          className="stat-card clickable-card"
          onClick={() => navigate("/appointments/list")}
        >

          <div className="stat-icon">
            <FaCalendarCheck />
          </div>

          <div>
            <h2>{appointmentCount}</h2>
            <p>Appointments</p>
          </div>

        </div>


        {/* Reports */}

        <div
          className="stat-card clickable-card"
          onClick={() => navigate("/reports")}
        >
          <div className="stat-icon">
            <FaFileMedical />
          </div>

          <div>
            <h2>{reportCount}</h2>
            <p>Reports</p>
          </div>

        </div>


        {/* AI Consultations */}

        <div
          className="stat-card clickable-card"
          onClick={() => navigate("/assistant")}
        >

          <div className="stat-icon">
            <FaRobot />
          </div>

          <div>
            <h2>{consultationCount}</h2>
            <p>AI Consultations</p>
          </div>

        </div>

      </div>


      {/* ================= CHARTS ================= */}

      <div className="charts-grid">

        {/* Appointments by Department */}

        <div className="chart-card">

          <h2>Appointments by Department</h2>

          <ResponsiveContainer width="100%" height={300}>

            <BarChart data={departmentData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis
                dataKey="department"
                tick={{ fontSize: 12 }}
              />

              <YAxis allowDecimals={false} />

              <Tooltip />

              <Bar
                  dataKey="appointments"
                  radius={[8, 8, 0, 0]}>
                  {departmentData.map((entry, index) => (
                    <Cell
                      key={`bar-cell-${index}`}
                      fill={BAR_COLORS[index % BAR_COLORS.length]}
                    />
                  ))}
                </Bar>

            </BarChart>

          </ResponsiveContainer>

        </div>


        {/* Appointment Status */}

        <div className="chart-card">

          <h2>Appointment Status</h2>

          <ResponsiveContainer width="100%" height={300}>

            <PieChart>

              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label
              >

                {statusData.map((entry, index) => (

                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />

                ))}

              </Pie>

              <Tooltip />

              <Legend />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>


      {/* ================= TODAY'S APPOINTMENTS ================= */}

      <div className="dashboard-row">

        <div className="dashboard-card">

          <div className="card-header">

            <h2>Today's Appointments</h2>

          </div>


          {appointments.length === 0 ? (

            <p>No appointments found.</p>

          ) : (

            appointments
  .filter((appointment) => {
    const appointmentDate = new Date(
      `${appointment.date}T${appointment.time || "00:00"}`
    );

    return appointmentDate >= new Date();
  })
  .sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.time || "00:00"}`);
    const dateB = new Date(`${b.date}T${b.time || "00:00"}`);

    return dateA - dateB;
  })
  .slice(0, 5)
  .map((appointment) => (

                <div
                  className="appointment-item"
                  key={appointment._id}
                >

                  <h4>
                    {appointment.patientName}
                  </h4>

                  <p>
                    {appointment.doctor}
                  </p>

                  <small>
                    {appointment.date} | {appointment.time}
                  </small>

                </div>

              ))

          )}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;