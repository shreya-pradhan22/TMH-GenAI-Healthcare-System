import React, { useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  useNavigate
} from "react-router-dom";

import Sidebar from "./Sidebar";
import ChatBox from "./ChatBox";
import RightPanel from "./RightPanel";
import PatientRecords from "./PatientRecords";
import Appointments from "./Appointments";
import AppointmentList from "./AppointmentList";
import ClinicalGuidelines from "./ClinicalGuidelines";
import DrugDatabase from "./DrugDatabase";
import CancerProtocols from "./CancerProtocols";
import ResearchPapers from "./ResearchPapers";
import Dashboard from "./Dashboard";
import Diagnostics from "./Diagnostics";
import Medications from "./Medications";
import Reports from "./Reports";
import PatientDetails from "./PatientDetails";
import Swal from "sweetalert2";
import "./App.css";

function AssistantPage() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
  if (e.key !== "Enter") return;

  const value = search.toLowerCase().trim();

  if (!value) return;

  if (value.includes("patient")) {
    navigate("/patient-records");
  } else if (
    value.includes("appointment") ||
    value.includes("doctor")
  ) {
    navigate("/appointments/list");
  } else if (value.includes("report")) {
    navigate("/reports");
  } else if (
    value.includes("diagnostic") ||
    value.includes("test")
  ) {
    navigate("/diagnostics");
  } else if (
    value.includes("medicine") ||
    value.includes("medication") ||
    value.includes("drug")
  ) {
    navigate("/medications");
  } else if (
    value.includes("ai") ||
    value.includes("assistant") ||
    value.includes("chat")
  ) {
    navigate("/assistant");
  } else if (value.includes("dashboard")) {
    navigate("/dashboard");
  } else {
  e.preventDefault();

  Swal.fire({
    title: "No Results Found",
    text: `We couldn't find anything matching "${search}".`,
    icon: "info",
    confirmButtonText: "OK",
    confirmButtonColor: "#4361ee",
    showConfirmButton: true,
    allowOutsideClick: false,
    allowEscapeKey: false,
    timer: undefined
  });
}

  setSearch("");
};
  return (
    <div className="main-content">

      {/* Search Bar */}
      <div className="search-bar">
        <span className="search-icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="24px"
            viewBox="0 -960 960 960"
            width="24px"
            fill="#9ca3af"
          >
            <path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z"/>
          </svg>
        </span>

        <input
              type="text"
              placeholder="Search for patients, doctors, services..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleSearch}
            />
      </div>

      {/* Banner */}
      <div className="chat-header">
        <div>
          <h2>GenAI Assistant</h2>
          <p>
            Your intelligent healthcare assistant for clinical support,
            patient information &amp; more.
          </p>
        </div>

        <img
          src="https://cdn-icons-png.flaticon.com/512/8943/8943377.png"
          alt="AI Robot"
          className="robot-image"
        />
      </div>

      {/* Main Content */}
      <div className="content-section">

        <div className="chat-section">
          <ChatBox />
        </div>

        <RightPanel />

      </div>

    </div>
  );
}

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (

    <div className="App">

  <button
    className="mobile-menu-btn"
    onClick={() => setSidebarOpen(!sidebarOpen)}
  >
    ☰
  </button>

  <div className={sidebarOpen ? "sidebar-mobile open" : "sidebar-mobile"}>
    <Sidebar />
  </div>

    <Routes>
      <Route path="/" element={<Navigate to="/assistant" replace />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/assistant" element={<AssistantPage />} />
      <Route path="/patient-records" element={<PatientRecords />} />
      <Route path="/patient-records/:id" element={<PatientDetails />} />
      <Route path="/appointments" element={<Appointments />} />
      <Route path="/appointments/list" element={<AppointmentList />} />
      <Route path="/clinical-guidelines" element={<ClinicalGuidelines />}/>
      <Route path="/drug-database" element={<DrugDatabase />} />
      <Route path="/cancer-protocols" element={<CancerProtocols />}/>
      <Route path="/research-papers" element={<ResearchPapers />}/>
      <Route path="/diagnostics" element={<Diagnostics />} />
      <Route path="/medications" element={<Medications />} />
      <Route path="/reports" element={<Reports />} />
    </Routes>
    </div>
  );
}

export default App;