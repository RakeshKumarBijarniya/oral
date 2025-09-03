import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";

const TechnicianDashboard = () => {
  const [customers, setCustomers] = useState([]);

  const fetchPatientData = async () => {
    try {
      const response = await fetch(
        "https://oralbackend.onrender.com/allpatients"
      );
      const data = await response.json();
      console.log(data);
      setCustomers(data);
    } catch (error) {
      console.error("Error fetching patients:", error);
    }
  };

  useEffect(() => {
    fetchPatientData();
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Technician - Customer Management</h2>

      <div className="card p-3 mb-4">
        <Link to="/addPatient">
          <button className="btn btn-success w-100 form-control">
            Add New Patient
          </button>
        </Link>
      </div>

      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>Patient Id</th>
            <th>Patient Name</th>
            <th>Scan Type</th>
            <th>Region</th>
            <th>Image</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((c) => (
            <tr key={c.patientId}>
              <td>{c.patientId}</td>
              <td>{c.patientName}</td>
              <td>{c.scanType}</td>
              <td>{c.region}</td>
              <td>
                {c.scanImage ? (
                  <img
                    src={c.scanImage}
                    alt="patient"
                    style={{ width: "80px", height: "80px" }}
                  />
                ) : (
                  "No Image"
                )}
              </td>
            </tr>
          ))}

          {customers.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center">
                No Customers Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TechnicianDashboard;
