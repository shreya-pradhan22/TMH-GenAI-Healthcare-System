import React from "react";

function DrugDatabase() {
  return (
    <div className="appointments-page">

      <h1>Drug Database</h1>

      <table className="appointment-table">

        <thead>
          <tr>
            <th>Drug</th>
            <th>Use</th>
            <th>Common Side Effects</th>
          </tr>
        </thead>

        <tbody>

          <tr>
            <td>Paracetamol</td>
            <td>Pain & Fever</td>
            <td>Nausea, Rash</td>
          </tr>

          <tr>
            <td>Amoxicillin</td>
            <td>Bacterial Infection</td>
            <td>Diarrhea, Allergy</td>
          </tr>

          <tr>
            <td>Ibuprofen</td>
            <td>Pain & Inflammation</td>
            <td>Stomach irritation</td>
          </tr>

        </tbody>

      </table>

    </div>
  );
}

export default DrugDatabase;