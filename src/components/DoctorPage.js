import React, { useState, useEffect } from "react";
import jsPDF from "jspdf";
import "bootstrap/dist/css/bootstrap.min.css";

const DentistPage = () => {
  const [patients, setPatients] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await fetch(
          "https://oralbackend.onrender.com/allpatients"
        );
        const data = await response.json();
        console.log("Patients from API:", data);
        setPatients(data);
      } catch (error) {
        console.error("Error fetching patients:", error);
      }
    };

    fetchPatients();
  }, []);

  const toDataURL = (url) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "Anonymous";
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);
        resolve(canvas.toDataURL("image/jpeg"));
      };
      img.onerror = (err) => reject(err);
      img.src = url;
    });
  };

  const downloadPDF = async (patient) => {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text(`Patient Report`, 10, 10);
    doc.setFontSize(12);
    doc.text(`Patient Name: ${patient.patientName}`, 10, 20);
    doc.text(`Patient ID: ${patient.patientId}`, 10, 30);
    doc.text(`Scan Type: ${patient.scanType}`, 10, 40);
    doc.text(`Region: ${patient.region}`, 10, 50);
    doc.text(`Upload Date: ${patient.uploadDate}`, 10, 60);

    if (patient.scanImage) {
      try {
        const imgData = await toDataURL(patient.scanImage);

        const imgProps = doc.getImageProperties(imgData);
        const pdfWidth = 180;
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

        doc.addImage(imgData, "JPEG", 10, 70, pdfWidth, pdfHeight);
      } catch (err) {
        console.error("Error adding image to PDF:", err);
      }
    }

    doc.save(`${patient.patientName}_Report.pdf`);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Dentist - Stored Scans</h2>

      <table className="table table-bordered text-center">
        <thead className="table-dark">
          <tr>
            <th>Patient Name</th>
            <th>Patient ID</th>
            <th>Scan Type</th>
            <th>Region</th>
            <th>Upload Date</th>
            <th>Image Thumbnail</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((patient, index) => (
            <tr key={index}>
              <td>{patient.patientName}</td>
              <td>{patient.patientId}</td>
              <td>{patient.scanType}</td>
              <td>{patient.region}</td>
              <td>{patient.uploadDate}</td>
              <td>
                <img
                  src={patient.scanImage}
                  alt="Thumbnail"
                  width="80"
                  className="rounded"
                />
              </td>
              <td>
                <button
                  className="btn btn-primary btn-sm me-2"
                  onClick={() => setSelectedImage(patient.scanImage)}
                >
                  View Image
                </button>
                <button
                  className="btn btn-success btn-sm"
                  onClick={() => downloadPDF(patient)}
                >
                  Download PDF
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedImage && (
        <div
          className="modal show fade d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Full Image</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedImage(null)}
                ></button>
              </div>
              <div className="modal-body text-center">
                <img
                  src={selectedImage}
                  alt="Full Scan"
                  className="img-fluid rounded"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DentistPage;
