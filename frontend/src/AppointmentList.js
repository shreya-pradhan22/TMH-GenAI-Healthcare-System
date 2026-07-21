import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";import "./Appointments.css";
import { FaEdit, FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";

function AppointmentList() {
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();
  

  useEffect(() => {
    fetch("http://localhost:5000/api/appointments/all")
      .then((res) => res.json())
      .then((data) => setAppointments(data))
      .catch((err) => console.log(err));
  }, []);
  
  const handleEdit = (appointment) => {
  navigate("/appointments", {
    state: {
      appointment,
    },
  });
};

const handleDelete = async (id) => {
  const result = await Swal.fire({
  title: "Delete Appointment?",
  text: "You won't be able to undo this.",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#e63946",
  cancelButtonColor: "#6c757d",
  confirmButtonText: "Delete",
  cancelButtonText: "Cancel",
});

if (!result.isConfirmed) return;

  try {
    await fetch(`http://localhost:5000/api/appointments/${id}`, {
      method: "DELETE",
    });

    setAppointments(
      appointments.filter((appointment) => appointment._id !== id)
    );

    Swal.fire({
              icon: "success",
              title: "Deleted!",
              text: "Appointment deleted successfully.",
              confirmButtonColor: "#4361ee",
            });

  } catch (err) {
    console.log(err);
  }
};



  return (
    <div className="appointments-page">

      <h1>Appointment List</h1>

      {appointments.length === 0 ? (

        <p>No appointments found.</p>

      ) : (

        <table className="appointment-table">

          <thead>
            <tr>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Department</th>
              <th>Date</th>
              <th>Time</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {appointments.map((appointment) => (

              <tr key={appointment._id}>
                <td>{appointment.patientName}</td>
                <td>{appointment.doctor}</td>
                <td>{appointment.department}</td>
                <td>{appointment.date}</td>
                <td>{appointment.time}</td>
                <td>{appointment.reason}</td>
                <td>
                  <span className="status-badge">
                    {appointment.status}
                  </span>
                </td>
                <td className="action-icons">

                      <FaEdit
                        className="edit-icon"
                        onClick={() => handleEdit(appointment)}
                      />

                      <FaTrash
                        className="delete-icon"
                        onClick={() => handleDelete(appointment._id)}
                      />

                </td>
              </tr>

            ))}

          </tbody>

        </table>

      )}

    </div>
  );
}

export default AppointmentList;