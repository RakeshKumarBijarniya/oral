import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import TechnicianDashboard from "./components/TechnicianDashboard";
import DoctorPage from "./components/DoctorPage";
import AddPatientForm from "./components/AddPatientForm";
import ProtectRoute from "./components/ProtectRoute";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route
            path="/tech"
            element={
              <ProtectRoute>
                <TechnicianDashboard />
              </ProtectRoute>
            }
          />
          <Route
            path="/doct"
            element={
              <ProtectRoute>
                <DoctorPage />
              </ProtectRoute>
            }
          />
          <Route
            path="/addPatient"
            element={
              <ProtectRoute>
                <AddPatientForm />
              </ProtectRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
