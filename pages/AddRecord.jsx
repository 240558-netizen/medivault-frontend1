import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom"; 
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import InputField from "../components/InputField";
import Button from "../components/Button";

const AddRecord = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // 1. Check if we are in "Edit Mode" by looking at location state
  const editData = location.state?.record;

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  // 2. Pre-fill fields if editing
  useEffect(() => {
    if (editData) {
      setTitle(editData.title);
      setDesc(editData.description);
    }
  }, [editData]);

  const handleSave = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first!");
      navigate("/login");
      return;
    }

    if (!title.trim() || !desc.trim()) {
      alert("Please fill in both the Title and Description!");
      return;
    }

    try {
      // 3. Logic: Agar editData hai to PUT use karo, warna POST
      const method = editData ? "PUT" : "POST";
      const url = editData 
        ? `http://localhost:5000/api/records/${editData._id}` 
        : "http://localhost:5000/api/records";

      const response = await fetch(url, {
        method: method,
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`, 
        },
        body: JSON.stringify({ title, description: desc }), 
      });

      const data = await response.json();

      if (response.ok) {
        alert(editData ? "✅ Record Updated Successfully!" : "✅ Record Saved Successfully!");
        setTitle(""); 
        setDesc("");  
        navigate("/dashboard"); 
      } else {
        alert("❌ Error: " + (data.message || "Something went wrong"));
      }
    } catch (error) {
      console.error("Failed to process:", error);
      alert("Server error. Please check your backend connection.");
    }
  };

  return (
    <div>
      <Navbar />
      <div style={styles.layout}>
        <Sidebar />
        <div style={styles.content}>
          <div style={styles.card}>
            {/* 4. Heading changes based on mode */}
            <h2 style={styles.title}>{editData ? "Edit Health Record" : "Add Health Record"}</h2>

            <InputField
              label="Title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <InputField
              label="Description"
              type="text"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />

            <div style={styles.buttonWrapper}>
              {/* 5. Button text changes based on mode */}
              <Button 
                text={editData ? "Update Record" : "Save Record"} 
                onClick={handleSave} 
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  layout: {
    display: "flex",
    minHeight: "100vh",
    background: "linear-gradient(to right, #eef2f7, #f8fbff)",
  },

  content: {
    flex: 1,
    padding: "40px",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
  },

  card: {
    width: "100%",
    maxWidth: "550px",
    background: "#fff",
    padding: "35px",
    borderRadius: "18px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
    transition: "0.3s ease",
  },

  title: {
    marginBottom: "25px",
    textAlign: "center",
    color: "#222",
    fontFamily: "Arial, sans-serif",
    fontSize: "28px",
    fontWeight: "bold",
    letterSpacing: "0.5px",
  },

  buttonWrapper: {
    marginTop: "20px",
  },
};

export default AddRecord;