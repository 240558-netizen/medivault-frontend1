import React, { useState } from "react";
import InputField from "../components/InputField";
import Button from "../components/Button";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [cnic, setCnic] = useState(""); // 🔹 Nayi state CNIC ke liye
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    // 🔹 Console mein CNIC check karne ke liye
    console.log("Sending data to backend...", { name, email, cnic, password });

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // 🔹 Body mein cnic ko add kiya
        body: JSON.stringify({ name, email, cnic, password }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("✅ Registration Successful!");
        
        // Input fields clear karein
        setName("");
        setEmail("");
        setCnic(""); // 🔹 CNIC clear karein
        setPassword("");
        
        console.log("Success:", data);
      } else {
        alert("❌ Error: " + data.message);
      }
    } catch (error) {
      console.error("❌ Connection Failed:", error);
      alert("Could not connect to the server. Is your backend running?");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Register</h2>

        <InputField
          label="Name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <InputField
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* 🔹 CNIC Input Field yahan add ki hai */}
        <InputField
          label="CNIC"
          type="text"
          placeholder="42101-XXXXXXX-X"
          value={cnic}
          onChange={(e) => setCnic(e.target.value)}
        />

        <InputField
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div style={styles.buttonWrapper}>
          <Button text="Register" onClick={handleRegister} />
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
  },
  card: {
    width: "350px", // 🔹 Width thodi badha di taaki CNIC fit aaye
    padding: "25px",
    borderRadius: "12px",
    background: "#fff",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
  },
  title: {
    marginBottom: "20px",
    textAlign: "center",
    color: "#333",
    fontFamily: "Arial",
  },
  buttonWrapper: {
    marginTop: "15px",
  },
};

export default Register;