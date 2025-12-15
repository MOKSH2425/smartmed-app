import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Doctors = () => {
  const navigate = useNavigate();

  // --- STATE FOR MODAL ---
  const [selectedDoctor, setSelectedDoctor] = useState(null); // Which doctor is being booked?
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [showModal, setShowModal] = useState(false);

  // Mock Doctors Data
  const doctors = [
    { id: 1, name: "Dr. Sarah Smith", specialty: "Cardiologist", exp: "12 Yrs", rating: 4.8 },
    { id: 2, name: "Dr. John Doe", specialty: "Dermatologist", exp: "8 Yrs", rating: 4.6 },
    { id: 3, name: "Dr. Emily Blunt", specialty: "Neurologist", exp: "15 Yrs", rating: 4.9 },
    { id: 4, name: "Dr. Mark Wilson", specialty: "Pediatrician", exp: "10 Yrs", rating: 4.7 },
    { id: 5, name: "Dr. Linda Green", specialty: "General Physician", exp: "6 Yrs", rating: 4.5 },
  ];

  // Available Time Slots
  const timeSlots = ["09:00 AM", "10:30 AM", "12:00 PM", "04:00 PM", "05:30 PM"];

  // 1. Open the Modal
  const openBookingModal = (doctor) => {
    setSelectedDoctor(doctor);
    setSelectedDate(''); // Reset previous selection
    setSelectedTime('');
    setShowModal(true);
  };

  // 2. Actually Book the Appointment (Final Step)
  const handleConfirmBooking = () => {
    if (!selectedDate || !selectedTime) {
      toast.error("Please select both a Date and Time! 🗓️");
      return;
    }

    // Create the Appointment Object
    const newAppointment = {
      id: Date.now(),
      doctorName: selectedDoctor.name,
      specialty: selectedDoctor.specialty,
      date: selectedDate, // Uses the user's chosen date
      time: selectedTime, // Uses the user's chosen time
      status: "Upcoming"
    };

    // Save to Local Storage
    const existingData = JSON.parse(localStorage.getItem('appointments')) || [];
    const updatedData = [...existingData, newAppointment];
    localStorage.setItem('appointments', JSON.stringify(updatedData));

    // Success & Close
    toast.success(`Booked with ${selectedDoctor.name} on ${selectedDate} at ${selectedTime}! ✅`);
    setShowModal(false);
    
    // Optional: Redirect to history
    // navigate('/history');
  };

  return (
    <main style={{ padding: '2rem', position: 'relative' }}>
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
            
            {/* CLICKING THIS NOW OPENS THE MODAL */}
            <button 
              onClick={() => openBookingModal(doc)} 
              className="btn" 
              style={{ marginTop: 'auto' }}
            >
              Book Appointment
            </button>
          </div>
        ))}
      </div>

      {/* --- THE BOOKING MODAL --- */}
      {showModal && selectedDoctor && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          backgroundColor: 'rgba(0,0,0,0.6)', // Dim background
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 2000, padding: '1rem'
        }}>
          <div className="card" style={{ width: '100%', maxWidth: '400px', padding: '2rem', animation: 'fadeIn 0.3s ease' }}>
            
            <h3 style={{ marginTop: 0, color: 'var(--primary)' }}>Book Appointment</h3>
            <p style={{ marginBottom: '1.5rem' }}>with <strong>{selectedDoctor.name}</strong></p>

            {/* Date Selection */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Select Date</label>
              <input 
                type="date" 
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                style={{ 
                  width: '100%', padding: '0.8rem', borderRadius: '8px', 
                  border: '1px solid var(--border-color)', 
                  background: 'var(--bg-color)', color: 'var(--text-color)',
                  fontFamily: 'inherit'
                }} 
              />
            </div>

            {/* Time Slot Selection */}
            <div style={{ marginBottom: '2rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Select Time Slot</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {timeSlots.map(time => (
                  <button 
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    style={{
                      padding: '0.5rem 0.8rem', borderRadius: '8px', border: '1px solid var(--primary)',
                      background: selectedTime === time ? 'var(--primary)' : 'transparent',
                      color: selectedTime === time ? 'white' : 'var(--primary)',
                      cursor: 'pointer', transition: '0.2s', fontSize: '0.9rem'
                    }}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button 
                onClick={() => setShowModal(false)} 
                style={{ flex: 1, padding: '0.8rem', borderRadius: '99px', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-color)', cursor: 'pointer', fontWeight: '600' }}
              >
                Cancel
              </button>
              <button 
                onClick={handleConfirmBooking} 
                className="btn" 
                style={{ flex: 1 }}
              >
                Confirm ✅
              </button>
            </div>

          </div>
        </div>
      )}

    </main>
  );
};

export default Doctors;