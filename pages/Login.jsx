import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // To move to dashboard after login
import InputField from "../components/InputField";
import Button from "../components/Button";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("✅ Login Successful!");
        
        // 1. Save the token so the user stays logged in
        localStorage.setItem("token", data.token);
        
        // 2. Clear the form
        setEmail("");
        setPassword("");

        // 3. Go to the dashboard/home page
        navigate("/dashboard"); 
      } else {
        alert("❌ Error: " + data.message);
      }
    } catch (error) {
      alert("❌ Connection Failed. Is the backend running?");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Login</h2>
        <InputField 
          label="Email" 
          type="email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
        />
        <InputField 
          label="Password" 
          type="password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
        />
        <div style={styles.buttonWrapper}>
          <Button text="Login" onClick={handleLogin} />
        </div>
      </div>
    </div>
  );
};

// ... copy your styles from Register.jsx here ...
const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
  },
  card: {
    width: "320px",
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

export default Login;