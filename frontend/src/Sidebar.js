import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";
import {
  FaHome,
  FaRobot,
  FaUserInjured,
  FaCalendarAlt,
  FaFlask,
  FaPills,
  FaChartBar,
  FaCog,    
  FaUserPlus,
  FaUpload
} from "react-icons/fa";


function Sidebar() {
  return (
    <div className="sidebar">

      <div className="logo-section">
        <img
          src="images/hospital.png"
          alt="Hospital Logo"
          className="hospital-logo"
        />

        <div>
          <h2>TMH</h2>
          <p>Tata Memorial Hospital</p>
        </div>
      </div>

      <div className="sidebar-doctor">
        <img
          src="/images/doctor.png"
          alt="Medical Team"
        />
      </div>

      <div className="menu">
        <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                isActive ? "menu-item active" : "menu-item"
              }
            >
              <FaHome />
              <span>Dashboard</span>
            </NavLink>

        <NavLink
                to="/assistant"
                className={({ isActive }) =>
                  isActive ? "menu-item active" : "menu-item"
                }
              >
                {/* AI Assistant icon */}
                <FaRobot /><span>AI Assistant</span>
        </NavLink>

        <NavLink
                to="/patient-records"
                className={({ isActive }) =>
                  isActive ? "menu-item active" : "menu-item"
                }
              >
                {/* Patient Records icon */}
                <FaUserInjured /><span>Patient Records</span>
        </NavLink>

        <NavLink
                to="/appointments"
                className={({ isActive }) =>
                  isActive ? "menu-item active" : "menu-item"
                }
              >
                <FaCalendarAlt />
                <span>Appointments</span>
        </NavLink>

       <NavLink
                to="/diagnostics"
                className={({ isActive }) =>
                  isActive ? "menu-item active" : "menu-item"
                }
              >
                <FaFlask />
                <span>Diagnostics</span>
        </NavLink>

        <NavLink
                to="/medications"
                className={({ isActive }) =>
                  isActive ? "menu-item active" : "menu-item"
                }>
                <FaPills />
                <span>Medications</span>
        </NavLink>

        <NavLink
                to="/reports"
                className={({ isActive }) =>
                  isActive ? "menu-item active" : "menu-item"
                }>
                <FaChartBar />
                <span>Reports</span>
          </NavLink>

      </div>

      <div className="sidebar-footer">
        <h4>TMH GenAI Healthcare</h4>
        <p>AI-Powered Clinical Support</p>
        <small>© 2026 Tata Memorial Hospital</small>
      </div>

      
    </div>
  );
}

export default Sidebar;