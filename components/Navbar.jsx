import React from "react";
import { useNavigate } from "react-router-dom"; // Need this to redirect
import "../styles/navbar.css";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // 1. Remove the token from local storage
    localStorage.removeItem("token");
    
    // 2. Optional: show a small alert or toast
    alert("Logged out successfully!");

    // 3. Send the user back to the login page
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <h2 onClick={() => navigate("/dashboard")} style={{ cursor: "pointer" }}>
        MediVault 🏥
      </h2>
      <div>
        <button style={styles.btn} onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px",
    backgroundColor: "#1e293b",
    color: "white",
    alignItems: "center",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)", // Added a small shadow for depth
  },
  btn: {
    padding: "8px 15px",
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    cursor: "pointer",
    borderRadius: "5px",
    fontWeight: "bold",
  },
};

export default Navbar;