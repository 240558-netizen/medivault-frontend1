import React, { useState, useContext, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { AuthContext } from '../context/AuthContext'; 
import { bookAppointment } from '../services/appointmentService';

const Appointment = () => {
  const { user } = useContext(AuthContext);
  const token = user?.token || localStorage.getItem("token");

  const [formData, setFormData] = useState({ doctor: '', date: '', time: '', reason: '' });
  const [appointments, setAppointments] = useState([]);
  const [isEditing, setIsEditing] = useState(null);

  const fetchAppointments = async () => {
    if (!token) return;
    try {
      const res = await fetch('http://localhost:5000/api/appointments', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) setAppointments(data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchAppointments(); }, [token]);

  const handleSubmit = async () => {
    if (!formData.doctor || !formData.date || !formData.time) {
      alert("Please fill all required fields");
      return;
    }

    const appointmentData = {
      doctorName: formData.doctor,
      date: formData.date,
      time: formData.time,
      reason: formData.reason
    };

    try {
      let responseData;
      if (isEditing) {
        const res = await fetch(`http://localhost:5000/api/appointments/${isEditing}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify(appointmentData)
        });
        responseData = await res.json();
        const name = responseData.userName || user?.name || "User";
        alert(`Record updated successfully by: ${name}\nDoctor: ${appointmentData.doctorName}`);
      } else {
        responseData = await bookAppointment(appointmentData, token);
        const name = responseData.userName || user?.name || "User";
        // FULL INFORMATION NOTIFICATION
        alert(`Shukriya! ${name}, aapka record jama ho gaya hai.\n\n👨‍⚕️ Doctor: ${appointmentData.doctorName}\n⏰ Time: ${appointmentData.time}\n📅 Date: ${appointmentData.date}`);
      }

      setFormData({ doctor: '', date: '', time: '', reason: '' });
      setIsEditing(null);
      fetchAppointments();
    } catch (err) { alert("Operation failed!"); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    const res = await fetch(`http://localhost:5000/api/appointments/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    if (res.ok) { alert("Deleted!"); fetchAppointments(); }
  };

  const handleEditClick = (appt) => {
    setIsEditing(appt._id);
    setFormData({ doctor: appt.doctorName, date: appt.date, time: appt.time, reason: appt.reason });
  };

  const styles = {
    pageWrapper: { display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: '#f8fafc' },
    mainBody: { display: 'flex', flex: 1, overflow: 'hidden' },
    contentArea: { flex: 1, padding: '50px 60px', overflowY: 'auto' },
    grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' },
    card: { backgroundColor: '#fff', padding: '30px', borderRadius: '20px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' },
    input: { width: '100%', padding: '12px', marginBottom: '20px', borderRadius: '10px', border: '1px solid #ddd' },
    button: { width: '100%', padding: '15px', borderRadius: '10px', backgroundColor: '#2563eb', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold' },
    apptItem: { backgroundColor: '#fff', padding: '15px', borderRadius: '15px', marginBottom: '10px', borderLeft: '5px solid #2563eb', display: 'flex', justifyContent: 'space-between' }
  };

  return (
    <div style={styles.pageWrapper}>
      <Navbar />
      <div style={styles.mainBody}>
        <Sidebar />
        <div style={styles.contentArea}>
          <h2>{isEditing ? "Edit Appointment" : "Book Appointment"}</h2>
          <div style={styles.grid}>
            <div style={styles.card}>
              <select style={styles.input} value={formData.doctor} onChange={(e) => setFormData({...formData, doctor: e.target.value})}>
                <option value="">Choose Specialist</option>
                <option value="Dr. A. Sharma">Dr. A. Sharma (Cardiology)</option>
                <option value="Dr. Chen">Dr. Chen (General Physician)</option>
                <option value="Dr. Sarah Ali (Neurologist)">Dr. Sarah Ali (Neurologist)</option>
                <option value="Dr. Vikram (Orthopedic)">Dr. Vikram (Orthopedic)</option>
                <option value="Dr. Ananya (Dermatologist)">Dr. Ananya (Dermatologist)</option>
                <option value="Dr. Aisha Malik (Pediatrician)">Dr. Aisha Malik (Pediatrician)</option>
                <option value="Dr. Kevin Lee (Gastroenterologist)">Dr. Kevin Lee (Gastroenterologist)</option>
              <option value="Dr. Samina Khan (Nutritionist)">Dr. Samina Khan (Nutritionist)</option>
              <option value="Dr. Rajesh Gupta (ENT Specialist)">Dr. Rajesh Gupta (ENT Specialist)</option>
              <option value="Dr. Arjun Kapoor (Oncologist/Cancer)">Dr. Arjun Kapoor (Oncologist/Cancer)</option>
              <option value="Dr. Emily Watson (Psychiatrist)">Dr. Emily Watson (Psychiatrist)</option>
              <option value="Dr. Hassan Raza (Urologist)">Dr. Hassan Raza (Urologist)</option>
              </select>
              <input type="date" style={styles.input} value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
              <input type="time" style={styles.input} value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})} />
              <textarea style={{...styles.input, height: '80px'}} placeholder="Reason" value={formData.reason} onChange={(e) => setFormData({...formData, reason: e.target.value})} />
              <button style={styles.button} onClick={handleSubmit}>{isEditing ? "Update" : "Confirm Booking"}</button>
            </div>
            <div>
              <h3>Upcoming Appointments</h3>
              {appointments.map(appt => (
                <div key={appt._id} style={styles.apptItem}>
                  <div>
                    <strong>{appt.doctorName}</strong>
                    <p>{appt.date} | {appt.time}</p>
                    <button onClick={() => handleEditClick(appt)} style={{color: 'blue', border:'none', background:'none', cursor:'pointer'}}>Edit</button>
                    <button onClick={() => handleDelete(appt._id)} style={{color: 'red', border:'none', background:'none', cursor:'pointer', marginLeft:'10px'}}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Appointment;