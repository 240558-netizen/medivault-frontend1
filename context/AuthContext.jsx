import React, { createContext, useState, useEffect } from "react";

// Create Context
export const AuthContext = createContext();

// Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Load user from localStorage when app starts
  useEffect(() => {
    const storedUser = localStorage.getItem("medivault_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Login function
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("medivault_user", JSON.stringify(userData));
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem("medivault_user");
  };

  // Change your return to include the token from the user object
return (
  <AuthContext.Provider value={{ 
    user, 
    token: user?.token, // This extracts the token so Appointment.jsx can find it
    login, 
    logout 
  }}>
    {children}
  </AuthContext.Provider>
);
};