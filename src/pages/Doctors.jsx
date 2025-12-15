import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Doctors = () => {
  const navigate = useNavigate();

  // Mock Doctors Data
  const doctors = [
    { id: 1, name: "Dr. Sarah Smith", specialty: "Cardiologist", exp: "12 Yrs", rating: 4.8 },
    { id: 2, name: "Dr. John Doe", specialty: "Dermatologist", exp: "8 Yrs", rating: 4.6 },
    { id: 3, name: "Dr. Emily Blunt", specialty: "Neurologist", exp: "15 Yrs", rating: 4.9 },
    { id: 4, name: "Dr. Mark Wilson", specialty: "Pediatrician", exp: "10 Yrs", rating: 4.7 },
    { id: 5, name: "Dr. Linda Green", specialty: "General Physician", exp: "6 Yrs", rating: 4.5 },
  ];

  const handleBook = (doctor) => {
    // 1. Create the Appointment Object
    const newAppointment = {
      id: Date.now(), // Unique ID based on time
      doctorName: doctor.name,
      specialty: doctor.specialty,
      date: new Date().toLocaleDateString(), // Sets date to Today
      time: "10:00 AM", // Mock time
      status: "Upcoming"
    };

    // 2. Get existing appointments from Storage (or empty array)
    const existingData = JSON.parse(localStorage.getItem('appointments')) || [];

    // 3. Add the new one to the list
    const updatedData = [...existingData, newAppointment];

    // 4. Save back to Storage
    localStorage.setItem('appointments', JSON.stringify(updatedData));

    // 5. Success Message & Redirect
    toast.success(`Appointment booked with ${doctor.name}! ✅`);
    
    // Optional: Send them to history page to see it immediately
    // navigate('/history'); 
  };

  return (
    <main style={{ padding: '2rem' }}>
      <button onClick={() => navigate(-1)} className="btn" style={{ marginBottom: '1rem', background: 'transparent', color: 'var(--text-color)', border: '1px solid var(--border-color)' }}>← Back</button>
      
      <h2 style={{ marginBottom: '2rem', textAlign: 'center', color: 'var(--primary)' }}>Find a Specialist</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {doctors.map((doc) => (
          <div key={doc.id} className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0 }}>{doc.name}</h3>
              <span style={{ background: '#dbeafe', color: '#1e40af', padding: '0.2rem 0.6rem', borderRadius: '99px', fontSize: '0.8rem', fontWeight: '600' }}>{doc.rating} ★</span>
            </div>
            
            <p style={{ margin: 0, color: 'var(--text-color)', opacity: 0.8 }}>{doc.specialty}</p>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-color)', opacity: 0.6 }}>Experience: {doc.exp}</p>
            
            <button 
              onClick={() => handleBook(doc)} 
              className="btn" 
              style={{ marginTop: 'auto' }}
            >
              Book Appointment
            </button>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Doctors;