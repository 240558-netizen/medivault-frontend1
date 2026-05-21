import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import HealthCard from "../components/HealthCard";

const Dashboard = () => {
  const [records, setRecords] = useState([]);
  const [appointments, setAppointments] = useState([]); // 1. Add this state
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        // Fetch Records
        const resRecords = await fetch("http://localhost:5000/api/records", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const dataRecords = await resRecords.json();
        if (resRecords.ok) setRecords(dataRecords);

        // 2. Fetch Appointments for the count
        const resAppt = await fetch("http://localhost:5000/api/appointments", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const dataAppt = await resAppt.json();
        if (resAppt.ok) setAppointments(dataAppt);

      } catch (error) {
        console.error("Connection Error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [navigate]);

  return (
    <div>
      <Navbar />
      <div style={{ display: "flex", background: "#f4f6f9", minHeight: "100vh" }}>
        <Sidebar />
        <div style={styles.content}>
          <div style={styles.statsRow}>
            <div style={styles.statCard}>
              <p style={styles.statLabel}>Total Records</p>
              <h3 style={styles.statValue}>{records.length}</h3>
            </div>
            {/* 3. Correctly placed Appointment Card */}
            <div style={styles.statCard}>
              <p style={styles.statLabel}> Upcomming Appointments</p>
              <h3 style={styles.statValue}>{appointments.length}</h3>
            </div>
            <div style={styles.statCard}>
              <p style={styles.statLabel}>Last Record</p>
              <h3 style={styles.statValue}>
                {records.length > 0 ? new Date(records[0].createdAt).toLocaleDateString() : "N/A"}
              </h3>
            </div>
          </div>

          <div style={styles.sectionHeader}>
            <h2>Recent Health Records</h2>
            <button onClick={() => navigate("/records")} style={styles.viewBtn}>View All</button>
          </div>

          {loading ? <p>Loading...</p> : (
            records.slice(0, 3).map((record) => (
              <HealthCard key={record._id} title={record.title} date={new Date(record.createdAt).toLocaleDateString()} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

// ... Styles remain the same

const styles = {
  content: { padding: "30px", width: "100%" },
  statsRow: { display: "flex", gap: "20px", marginBottom: "30px" },
  statCard: { 
    background: "#fff", 
    padding: "20px", 
    borderRadius: "10px", 
    boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
    flex: 1,
    textAlign: "center"
  },
  statLabel: { color: "#64748b", margin: 0, fontSize: "14px" },
  statValue: { color: "#1e293b", margin: "10px 0 0 0", fontSize: "24px" },
  sectionHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" },
  viewBtn: { background: "none", border: "1px solid #3b82f6", color: "#3b82f6", padding: "5px 15px", borderRadius: "5px", cursor: "pointer" },
  emptyState: { textAlign: "center", marginTop: "50px", color: "#64748b" }
};

export default Dashboard;