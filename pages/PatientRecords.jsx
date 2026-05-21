import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import HealthCard from "../components/HealthCard";

const PatientRecords = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // 1. Fetch Records
  const fetchRecords = async () => {
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/records", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();
      if (response.ok) {
        setRecords(data);
      } else {
        console.error("Fetch error:", data.message);
      }
    } catch (error) {
      console.error("Server connection failed:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, [navigate]);

  // 2. Filter logic
  // Updated Filter logic
const filteredRecords = records.filter((record) => {
  const query = searchQuery.toLowerCase();
  return (
    record.title?.toLowerCase().includes(query) ||
    record.description?.toLowerCase().includes(query) ||
    record.cnic?.includes(searchQuery) // This allows CNIC searching
  );
});

  // 3. Delete Function
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;

    try {
      const response = await fetch(`http://localhost:5000/api/records/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        alert("🗑️ Record Deleted Successfully!");
        setRecords(records.filter((rec) => rec._id !== id));
      } else {
        alert("❌ Failed to delete record");
      }
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  return (
    <div>
      <Navbar />
      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={styles.content}>
          <h2 style={styles.header}>📋 Patient Medical History</h2>

          {/* LEFT STEP 1: Add the Input Field here */}
          <div style={styles.searchContainer}>
            <input
              type="text"
              placeholder="🔍 Search records..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={styles.searchInput}
            />
          </div>

          {loading ? (
            <p>Fetching your medical history...</p>
          ) : filteredRecords.length > 0 ? ( // LEFT STEP 2: Use filteredRecords here
            <div style={styles.grid}>
              {filteredRecords.map((record) => (
                <div key={record._id} style={styles.cardWrapper}>
                  <HealthCard
                    title={record.title}
                    description={record.description}
                    date={new Date(record.createdAt).toLocaleDateString()}
                  />
                  <div style={styles.actionSection}>
                    <button
                      style={styles.editBtn}
                      onClick={() => navigate("/add-record", { state: { record } })}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      style={styles.deleteBtn}
                      onClick={() => handleDelete(record._id)}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p>{searchQuery ? "No matching records found." : "No records found. Your history is empty."}</p>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  content: {
    padding: "30px",
    flex: 1,
    backgroundColor: "#f8fafc",
    minHeight: "100vh",
  },
  header: {
    marginBottom: "20px",
    color: "#1e293b",
  },
  // LEFT STEP 3: Add these missing styles
  searchContainer: {
    marginBottom: "20px",
  },
  searchInput: {
    width: "100%",
    padding: "10px 15px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "16px",
    outline: "none",
  },
  grid: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  cardWrapper: {
    backgroundColor: "#fff",
    borderRadius: "10px",
    padding: "15px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  actionSection: {
    display: "flex",
    gap: "10px",
  },
  editBtn: {
    padding: "8px 15px",
    backgroundColor: "#f59e0b",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "600",
  },
  deleteBtn: {
    padding: "8px 15px",
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "600",
  },
};

export default PatientRecords;