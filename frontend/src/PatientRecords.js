import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./PatientRecords.css";

function PatientRecords() {
  const navigate = useNavigate();
  const [patients, setPatients] = useState([]);

  useEffect(() => {

    fetchPatients();

  }, []);

  const fetchPatients = async () => {

    const response = await axios.get(
  "http://localhost:5000/api/patient/all"
);

console.log(response.data);

setPatients(response.data);

    try {

      const response = await axios.get(
        "http://localhost:5000/api/patient/all"
      );

      setPatients(response.data);
      console.log(response.data);

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <div className="patient-records">

      <h1>Patient Records</h1>

      <table>

        <thead>

          <tr>
            <th>Name</th>
            <th>MRN</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Status</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {patients
                .filter(
                    (patient) =>
                    patient.name &&
                    patient.name.trim() !== ""
         )
            .map((patient) => (

            <tr key={patient._id}>

              <td>{patient.name || "--"}</td>
              <td>{patient.mrn}</td>
              <td>{patient.age || "--"}</td>
              <td>{patient.gender || "--"}</td>
              <td>{patient.status}</td>

              <td>

                <button onClick={() => navigate(`/patient-records/${patient._id}`)}>
                  Open
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default PatientRecords;