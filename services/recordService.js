import api from "./api";

// Get all health records
export const getRecords = async () => {
  return await api.get("/records");
};

// Add new record
export const addRecord = async (data) => {
  return await api.post("/records", data);
};

// Update record
export const updateRecord = async (id, data) => {
  return await api.put(`/records/${id}`, data);
};

// Delete record
export const deleteRecord = async (id) => {
  return await api.delete(`/records/${id}`);
};