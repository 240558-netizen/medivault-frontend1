import React from "react";
import { useNavigate } from "react-router-dom"; // Navigation hook
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const Home = () => {
  const navigate = useNavigate(); // Hook initialize kiya

  return (
    <div style={styles.container}>
      <Navbar />
      <div style={styles.mainLayout}>
        <Sidebar />
        
        <div style={styles.contentArea}>
          {/* Glassmorphism Card */}
          <div style={styles.glassCard}>
            <div style={styles.iconContainer}>
              <span style={{ fontSize: "60px" }}>🏥</span>
            </div>
            <h1 style={styles.title}>MediVault</h1>
            <p style={styles.description}>
              Welcome to your digital health vault. Securely manage your medical 
              records, appointments, and profile in one place.
            </p>

            <div style={styles.buttonGroup}>
              {/* Yeh buttons aapke AppRoutes.jsx ke paths se match karte hain */}
              <button 
                style={styles.loginBtn} 
                onClick={() => navigate("/login")}
              >
                Login to Account
              </button>
              
              <button 
                style={styles.registerBtn}
                onClick={() => navigate("/register")}
              >
                Register Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)",
    fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  },
  mainLayout: {
    display: "flex",
    minHeight: "calc(100vh - 70px)", // Adjust based on your Navbar height
  },
  contentArea: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "30px",
  },
  glassCard: {
    background: "rgba(255, 255, 255, 0.95)",
    borderRadius: "28px",
    padding: "60px 45px",
    width: "100%",
    maxWidth: "480px",
    textAlign: "center",
    boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
    border: "1px solid rgba(255,255,255,0.4)",
  },
  iconContainer: { marginBottom: "15px" },
  title: {
    fontSize: "2.8rem",
    fontWeight: "800",
    color: "#1a2a6c",
    margin: "0",
  },
  tagline: {
    color: "#4facfe",
    fontWeight: "bold",
    fontSize: "0.9rem",
    letterSpacing: "3px",
    textTransform: "uppercase",
    margin: "10px 0",
  },
  divider: {
    height: "5px",
    width: "60px",
    background: "linear-gradient(to right, #4facfe 0%, #00f2fe 100%)",
    margin: "20px auto",
    borderRadius: "10px",
  },
  description: {
    color: "#576574",
    lineHeight: "1.6",
    marginBottom: "40px",
  },
  buttonGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  registerBtn: {
    background: "linear-gradient(to right, #1a2a6c, #b21f1f, #fdbb2d)",
    // Ya phir simple medical blue gradient:
    background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    color: "white",
    padding: "16px",
    borderRadius: "14px",
    border: "none",
    fontSize: "1.1rem",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 10px 20px rgba(79, 172, 254, 0.3)",
    transition: "transform 0.2s ease",
  },
  loginBtn: {
    background: "#fff",
    color: "#1a2a6c",
    padding: "16px",
    borderRadius: "14px",
    border: "2px solid #e0eafc",
    fontSize: "1.1rem",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
};

export default Home;