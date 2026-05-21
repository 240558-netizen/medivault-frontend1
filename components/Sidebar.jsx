import React from "react";
import { Link } from "react-router-dom"; // Import Link

const Sidebar = () => {
  return (
    <div style={styles.sidebar}>
      <h2 style={styles.title}>Dashboard</h2>

      <ul style={styles.menu}>
        {/* Wrap items in Link tags and set the "to" path */}
       <ul style={styles.menu}>
  {/* Home ko '/' par bhejein */}
  <Link to="/" style={styles.link}><li style={styles.item}>Home</li></Link>
  
  {/* Dashboard ko '/dashboard' par bhejein */}
  <Link to="/dashboard" style={styles.link}><li style={styles.item}>Dashboard</li></Link>
  
  <Link to="/records" style={styles.link}><li style={styles.item}>Records</li></Link>
  <Link to="/add-record" style={styles.link}><li style={styles.item}>Add Record</li></Link>
  <Link to="/profile" style={styles.link}><li style={styles.item}>Profile</li></Link>
  
  {/* Spelling sync: Hum singular '/appointment' use karenge */}
  <Link to="/appointments" style={styles.link}><li style={styles.item}>Appointment</li></Link>
</ul>
      </ul>
    </div>
  );
};

const styles = {
  sidebar: {
    width: "220px",
    height: "100vh",
    backgroundColor: "#0f172a",
    color: "white",
    padding: "20px",
    boxShadow: "2px 0 10px rgba(0,0,0,0.3)",
  },
  title: {
    marginBottom: "30px",
    fontSize: "20px",
    fontWeight: "bold",
    textAlign: "center",
    borderBottom: "1px solid rgba(255,255,255,0.2)",
    paddingBottom: "10px",
  },
  menu: {
    listStyle: "none",
    padding: 0,
  },
  link: {
    textDecoration: "none", // Removes underline from links
    color: "inherit",       // Keeps text white
  },
  item: {
    padding: "12px 10px",
    marginBottom: "10px",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "0.3s",
    // To handle hover properly in React, you'd usually use CSS 
    // but for now, we'll keep your style object clean.
  },
};

export default Sidebar;a