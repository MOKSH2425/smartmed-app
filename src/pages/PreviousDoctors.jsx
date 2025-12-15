import React from 'react';
import { previousDoctors } from '../data/previousDoctors';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const PreviousDoctors = () => {
    const navigate = useNavigate();
  return (
    <main style={{ padding: '2rem', maxWidth: '1000px', margin: 'auto' }}>
        <button 
  onClick={() => navigate(-1)} 
  className="btn"
  style={{ 
    background: 'transparent', 
    color: '#4b5563', 
    padding: '0.5rem 0', 
    marginBottom: '1rem', 
    boxShadow: 'none',
    display: 'flex', 
    alignItems: 'center', 
    gap: '0.5rem',
    width: 'fit-content',
    cursor: 'pointer'
  }}
>
  ← Back
</button>
      
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2>👩‍⚕️ Your Care Team</h2>
        <p>Quickly re-book appointments with doctors you trust.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        
        {previousDoctors.map((doctor) => (
          <div key={doctor.id} className="card">
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div>
                <h3 style={{ margin: 0 }}>{doctor.name}</h3>
                <p style={{ color: '#2563eb', fontWeight: '600', margin: '0.25rem 0' }}>{doctor.specialty}</p>
              </div>
              <span style={{ background: '#f3f4f6', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem' }}>
                ⭐ {doctor.rating}
              </span>
            </div>
            
            <div style={{ margin: '1rem 0', fontSize: '0.9rem', color: '#4b5563' }}>
              <p>🏥 <strong>Clinic:</strong> {doctor.clinic}</p>
              <p>🕒 <strong>Last Visited:</strong> {doctor.lastVisit}</p>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button 
                className="btn" 
                style={{ flex: 1 }}
                onClick={() => toast.success(`Appointment booked with ${doctor.name}! 📅`)}
              >
                Book Again
              </button>
              
              <button 
                className="btn" 
                style={{ flex: 1, background: 'white', border: '1px solid #d1d5db', color: '#374151' }}
                onClick={() => toast("Chat feature coming soon! 💬", { icon: '🚧' })}
              >
                Chat
              </button>
            </div>

          </div>
        ))}

      </div>
    </main>
  );
};

export default PreviousDoctors;