import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const Profile = () => {
  const [profiles, setProfiles] = useState([]);
  const API_URL = "http://localhost:5000/api/user";

  // Sirf data mangwane ka function
  const fetchProfiles = async () => {
    try {
      const { data } = await axios.get(API_URL);
      setProfiles(data);
    } catch (err) {
      console.error("Fetch Error:", err);
    }
  };

  useEffect(() => {
    fetchProfiles();
  }, []);

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f8f9fa" }}>
      <Sidebar />
      <div style={{ flex: 1 }}>
        <Navbar />
        <div style={{ padding: "50px 20px" }}>
          
          <div style={{ 
            maxWidth: "700px", 
            margin: "0 auto", 
            backgroundColor: "#ffffff", 
            padding: "40px", 
            borderRadius: "20px", 
            boxShadow: "0 10px 25px rgba(0,0,0,0.05)" 
          }}>
            <h2 style={{ 
              textAlign: "center", 
              marginBottom: "40px", 
              fontWeight: "800", 
              fontSize: "24px",
              color: "#333" 
            }}>
              Registered Profiles
            </h2>

            {profiles.length > 0 ? (
              profiles.map((user) => (
                <div key={user._id} style={{ 
                  borderBottom: "1px solid #edf2f7", 
                  padding: "20px 0",
                  display: "flex",
                  flexDirection: "column"
                }}>
                  <span style={{ 
                    fontSize: "18px", 
                    fontWeight: "700", 
                    color: "#1a202c",
                    marginBottom: "4px"
                  }}>
                    {user.name}
                  </span>
                  <span style={{ 
                    fontSize: "15px", 
                    color: "#718096",
                    fontWeight: "400"
                  }}>
                    {user.email}
                  </span>
                </div>
              ))
            ) : (
              <p style={{ textAlign: "center", color: "#a0aec0" }}>No records found.</p>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;