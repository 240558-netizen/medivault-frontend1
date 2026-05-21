import React from "react";

// Humne 'id' aur 'onDelete' props add kiye hain
const HealthCard = ({ id, title, description, date, onDelete }) => {
  return (
    <div style={styles.card}>
      <div style={styles.info}>
        <h3 style={styles.title}>{title}</h3>
        <p style={styles.desc}>{description}</p>
        <span style={styles.date}>📅 {date}</span>
      </div>

      {/* Delete Button - Sirf tab dikhega agar onDelete prop pass kiya gaya ho */}
      {onDelete && (
        <button 
          onClick={() => onDelete(id)} 
          style={styles.deleteBtn}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#fee2e2")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "transparent")}
        >
          🗑️ Delete
        </button>
      )}
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: "#ffffff",
    padding: "20px",
    margin: "15px 0",
    borderRadius: "12px",
    borderLeft: "6px solid #3b82f6", // Blue accent line for medical feel
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    transition: "transform 0.2s ease",
  },
  info: {
    flex: 1,
  },
  title: {
    margin: "0 0 8px 0",
    color: "#1e293b",
    fontSize: "18px",
    textTransform: "capitalize",
  },
  desc: {
    margin: "0 0 10px 0",
    color: "#475569",
    fontSize: "14px",
    lineHeight: "1.5",
  },
  date: {
    fontSize: "12px",
    color: "#94a3b8",
    fontWeight: "600",
  },
  deleteBtn: {
    padding: "8px 12px",
    backgroundColor: "transparent",
    color: "#ef4444",
    border: "1px solid #ef4444",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "bold",
    marginLeft: "15px",
    transition: "0.3s",
  },
};

export default HealthCard;