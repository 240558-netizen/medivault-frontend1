import React, { createContext, useState, useEffect } from "react";

// Create Context
export const UserContext = createContext();

// Provider Component
export const UserProvider = ({ children }) => {
  const [userProfile, setUserProfile] = useState(null);

  // Load user profile from localStorage on app start
  useEffect(() => {
    const storedProfile = localStorage.getItem("medivault_profile");
    if (storedProfile) {
      setUserProfile(JSON.parse(storedProfile));
    }
  }, []);

  // Set / Update user profile
  const updateUserProfile = (data) => {
    setUserProfile(data);
    localStorage.setItem("medivault_profile", JSON.stringify(data));
  };

  // Clear profile (logout or reset)
  const clearUserProfile = () => {
    setUserProfile(null);
    localStorage.removeItem("medivault_profile");
  };

  return (
    <UserContext.Provider
      value={{ userProfile, updateUserProfile, clearUserProfile }}
    >
      {children}
    </UserContext.Provider>
  );
};