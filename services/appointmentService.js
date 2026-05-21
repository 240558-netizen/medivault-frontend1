import axios from 'axios';
const API_URL = 'http://localhost:5000/api/appointments'; // Adjust port if needed

// services/appointmentService.js
export const bookAppointment = async (data, token) => {
    const res = await fetch('http://localhost:5000/api/appointments', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(data)
    });
    return res.json(); 
};