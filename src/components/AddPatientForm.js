import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddPatientForm = () => {
  const [patientId, setPatientId] = useState("");
  const [patientName, setPatientName] = useState("");
  const [region, setRegion] = useState("Frontal"); // default value
  const [scanImage, setScanImage] = useState(null);
  const [message, setMessage] = useState("");
  const navigation = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("patientId", patientId);
    formData.append("patientName", patientName);
    formData.append("region", region);
    formData.append("scanType", "RGB");
    if (scanImage) {
      formData.append("scanImage", scanImage);
    }

    try {
      const res = await fetch("https://oralbackend.onrender.com/patients", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      console.log(data);
      if (res.ok) {
        setMessage("Patient added successfully!");
        setPatientId("");
        setPatientName("");
        setRegion("Frontal");
        setScanImage(null);
        navigation("/tech");
      } else {
        setMessage("Error: " + data.error);
      }
    } catch (err) {
      setMessage("Server Error: " + err.message);
    }
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "20px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px",
      }}
    >
      <h2>Add New Patient</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label>Patient ID:</label>
          <input
            type="text"
            value={patientId}
            onChange={(e) => setPatientId(e.target.value)}
            required
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Patient Name:</label>
          <input
            type="text"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            required
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Scan Type:</label>
          <input
            type="text"
            value="RGB"
            readOnly
            style={{
              width: "100%",
              padding: "8px",
              marginTop: "5px",
              background: "#f0f0f0",
            }}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Region:</label>
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          >
            <option value="Frontal">Frontal</option>
            <option value="Upper Arch">Upper Arch</option>
            <option value="Lower Arch">Lower Arch</option>
          </select>
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Scan Image:</label>
          <input
            type="file"
            onChange={(e) => setScanImage(e.target.files[0])}
            accept="image/*"
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            background: "blue",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Add Patient
        </button>
      </form>
    </div>
  );
};

export default AddPatientForm;
