import React from "react";
import { Routes, Route } from "react-router-dom";
// Pages
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import PatientRecords from "../pages/PatientRecords";
import AddRecord from "../pages/AddRecord";
import Profile from "../pages/Profile";
import Appointment from "../pages/Appointment"; // <--- Add this line!
const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected / App Routes */}
     
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/records" element={<PatientRecords />} />
      <Route path="/add-record" element={<AddRecord />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/appointments" element={<Appointment />} />
    </Routes>
  );
};

export default AppRoutes;