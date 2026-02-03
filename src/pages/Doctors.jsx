import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Doctors = () => {
  const navigate = useNavigate();

  // --- STATE ---
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All'); // NEW FILTER
  const [showModal, setShowModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  // --- MOCK DATA ---
  const doctors = [
    { id: 1, name: "Dr. Sarah Smith", specialty: "Cardiologist", location: "Adajan", exp: "12 Yrs", rating: 4.8 },
    { id: 2, name: "Dr. John Doe", specialty: "Dermatologist", location: "Vesu", exp: "8 Yrs", rating: 4.6 },
    { id: 3, name: "Dr. Emily Blunt", specialty: "Neurologist", location: "City Light", exp: "15 Yrs", rating: 4.9 },
    { id: 4, name: "Dr. Mark Wilson", specialty: "Pediatrician", location: "Adajan", exp: "10 Yrs", rating: 4.7 },
    { id: 5, name: "Dr. Linda Green", specialty: "General Physician", location: "Varachha", exp: "6 Yrs", rating: 4.5 },
    { id: 6, name: "Dr. Raj Patel", specialty: "Orthopedic", location: "Vesu", exp: "20 Yrs", rating: 5.0 },
    { id: 7, name: "Dr. Amit Shah", specialty: "Cardiologist", location: "Vesu", exp: "14 Yrs", rating: 4.7 },
    { id: 8, name: "Dr. Neha Gupta", specialty: "Dermatologist", location: "Adajan", exp: "5 Yrs", rating: 4.4 },
  ];

  // --- GET UNIQUE LISTS FOR DROPDOWNS ---
  const locations = ['All', ...new Set(doctors.map(doc => doc.location))];
  const specialties = ['All', ...new Set(doctors.map(doc => doc.specialty))];

  // --- SMART FILTER LOGIC (Checks BOTH filters) ---
  const filteredDoctors = doctors.filter(doc => {
    const matchLocation = selectedLocation === 'All' || doc.location === selectedLocation;
    const matchSpecialty = selectedSpecialty === 'All' || doc.specialty === selectedSpecialty;
    return matchLocation && matchSpecialty;
  });

  const timeSlots = ["09:00 AM", "10:30 AM", "12:00 PM", "04:00 PM", "05:30 PM"];

  // --- HANDLERS ---
  const openBookingModal = (doctor) => {
    setSelectedDoctor(doctor);
    setSelectedDate('');
    setSelectedTime('');
    setShowModal(true);
  };

  const handleConfirmBooking = () => {
    if (!selectedDate || !selectedTime) {
      toast.error("Please select both a Date and Time! 🗓️");
      return;
    }
    const newAppointment = {
      id: Date.now(),
      doctorName: selectedDoctor.name,
      specialty: selectedDoctor.specialty,
      location: selectedDoctor.location,
      date: selectedDate,
      time: selectedTime,
      status: "Upcoming"
    };

    const existingData = JSON.parse(localStorage.getItem('appointments')) || [];
    localStorage.setItem('appointments', JSON.stringify([...existingData, newAppointment]));
    
    toast.success(`Booked with ${selectedDoctor.name}! ✅`);
    setShowModal(false);
  };

  return (
    <main style={{ padding: '2rem', position: 'relative', maxWidth: '1200px', margin: 'auto' }}>
      
      {/* HEADER SECTION */}
      <div style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <button onClick={() => navigate(-1)} className="btn" style={{ width: 'fit-content', background: 'transparent', color: 'var(--text-color)', border: '1px solid var(--border-color)' }}>← Back</button>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ color: 'var(--primary)', margin: 0 }}>Find a Specialist</h2>
            <p style={{ margin: 0, opacity: 0.7 }}>Filter by location or specialization to find the right doctor.</p>
          </div>

          {/* --- THE FILTER BAR --- */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            
            {/* 1. SPECIALTY FILTER (New!) */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--bg-color)', padding: '0.5rem 1rem', borderRadius: '12px', border: '1px solid var(--primary)' }}>
              <span style={{ fontSize: '1.2rem' }}>🩺</span>
              <select 
                value={selectedSpecialty} 
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                style={{ border: 'none', background: 'transparent', color: 'var(--text-color)', fontSize: '0.9rem', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}
              >
                {specialties.map(spec => (
                  <option key={spec} value={spec} style={{ background: 'var(--bg-color)' }}>
                    {spec === 'All' ? 'All Specialists' : spec}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. LOCATION FILTER */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--bg-color)', padding: '0.5rem 1rem', borderRadius: '12px', border: '1px solid var(--primary)' }}>
              <span style={{ fontSize: '1.2rem' }}>📍</span>
              <select 
                value={selectedLocation} 
                onChange={(e) => setSelectedLocation(e.target.value)}
                style={{ border: 'none', background: 'transparent', color: 'var(--text-color)', fontSize: '0.9rem', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}
              >
                {locations.map(loc => (
                  <option key={loc} value={loc} style={{ background: 'var(--bg-color)' }}>
                    {loc === 'All' ? 'All Locations' : loc}
                  </option>
                ))}
              </select>
            </div>

          </div>
        </div>
      </div>

      {/* DOCTORS GRID */}
      {filteredDoctors.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {filteredDoctors.map((doc) => (
            <div key={doc.id} className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '0.8rem', position: 'relative', overflow: 'hidden' }}>
              
              {/* Badges */}
              <div style={{ position: 'absolute', top: '1rem', right: '1rem', display: 'flex', flexDirection: 'column', gap: '0.3rem', alignItems: 'flex-end' }}>
                 <span style={{ background: 'rgba(34, 211, 238, 0.1)', color: 'var(--primary)', padding: '0.2rem 0.6rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                  📍 {doc.location}
                </span>
              </div>

              <h3 style={{ margin: 0 }}>{doc.name}</h3>
              <p style={{ margin: 0, color: 'var(--primary)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                🩺 {doc.specialty}
              </p>
              
              <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9rem', opacity: 0.7 }}>
                <span>💼 {doc.exp} Exp</span>
                <span>⭐ {doc.rating} Rating</span>
              </div>
              
              <button 
                onClick={() => openBookingModal(doc)} 
                className="btn" 
                style={{ marginTop: '1rem' }}
              >
                Book Visit
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '4rem', opacity: 0.6 }}>
          <h3>No matches found 🔍</h3>
          <p>Try changing your filters.</p>
          <button 
            onClick={() => { setSelectedLocation('All'); setSelectedSpecialty('All'); }}
            style={{ marginTop: '1rem', padding: '0.5rem 1rem', background: 'transparent', border: '1px solid var(--primary)', color: 'var(--primary)', borderRadius: '8px', cursor: 'pointer' }}
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* --- BOOKING MODAL (Unchanged) --- */}
      {showModal && selectedDoctor && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          backgroundColor: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 2000, padding: '1rem'
        }}>
          <div className="card" style={{ width: '100%', maxWidth: '400px', padding: '2rem', animation: 'fadeIn 0.3s ease' }}>
            <h3 style={{ marginTop: 0, color: 'var(--primary)' }}>Book Appointment</h3>
            <p style={{ marginBottom: '0.5rem' }}>with <strong>{selectedDoctor.name}</strong></p>
            <p style={{ marginBottom: '1.5rem', fontSize: '0.9rem', opacity: 0.8 }}>
              🩺 {selectedDoctor.specialty} <br/> 
              📍 {selectedDoctor.location}
            </p>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Select Date</label>
              <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-color)' }} />
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Select Time Slot</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {timeSlots.map(time => (
                  <button key={time} onClick={() => setSelectedTime(time)} style={{ padding: '0.5rem 0.8rem', borderRadius: '8px', border: '1px solid var(--primary)', background: selectedTime === time ? 'var(--primary)' : 'transparent', color: selectedTime === time ? 'white' : 'var(--primary)', cursor: 'pointer', transition: '0.2s', fontSize: '0.85rem' }}>{time}</button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button onClick={() => setShowModal(false)} style={{ flex: 1, padding: '0.8rem', borderRadius: '99px', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-color)', cursor: 'pointer' }}>Cancel</button>
              <button onClick={handleConfirmBooking} className="btn" style={{ flex: 1 }}>Confirm ✅</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Doctors;