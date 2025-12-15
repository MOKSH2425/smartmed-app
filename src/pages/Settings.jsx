import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Settings = () => {
  const navigate = useNavigate();
  
  // State for toggles
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    promos: true
  });

  const [security, setSecurity] = useState({
    fa: false,
    publicProfile: true
  });

  // Handler for saving changes
  const handleSave = () => {
    toast.success("Settings saved successfully! ⚙️");
  };

  // Helper component for a Toggle Switch
  const Toggle = ({ label, checked, onChange }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid #f3f4f6' }}>
      <span style={{ fontWeight: '500' }}>{label}</span>
      <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '26px' }}>
        <input 
          type="checkbox" 
          checked={checked} 
          onChange={onChange}
          style={{ opacity: 0, width: 0, height: 0 }} 
        />
        <span style={{ 
          position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0, 
          backgroundColor: checked ? '#2563eb' : '#ccc', 
          transition: '.4s', borderRadius: '34px' 
        }}></span>
        <span style={{ 
          position: 'absolute', content: "", height: '20px', width: '20px', left: '3px', bottom: '3px', 
          backgroundColor: 'white', transition: '.4s', borderRadius: '50%',
          transform: checked ? 'translateX(24px)' : 'translateX(0px)'
        }}></span>
      </label>
    </div>
  );

  return (
    <main style={{ padding: '2rem', maxWidth: '600px', margin: 'auto' }}>
      
      {/* Back Button */}
      <button 
        onClick={() => navigate(-1)} 
        className="btn"
        style={{ background: 'transparent', color: '#4b5563', padding: '0.5rem 0', marginBottom: '1rem', boxShadow: 'none' }}
      >
        ← Back
      </button>

      <h2>⚙️ Settings</h2>

      {/* Notifications Section */}
      <div className="card" style={{ marginTop: '2rem' }}>
        <h3 style={{ borderBottom: '2px solid #f3f4f6', paddingBottom: '0.5rem', marginBottom: '1rem' }}>🔔 Notifications</h3>
        
        <Toggle 
          label="Email Notifications" 
          checked={notifications.email} 
          onChange={() => setNotifications({...notifications, email: !notifications.email})} 
        />
        <Toggle 
          label="SMS Alerts" 
          checked={notifications.sms} 
          onChange={() => setNotifications({...notifications, sms: !notifications.sms})} 
        />
        <Toggle 
          label="Marketing Emails" 
          checked={notifications.promos} 
          onChange={() => setNotifications({...notifications, promos: !notifications.promos})} 
        />
      </div>

      {/* Security Section */}
      <div className="card" style={{ marginTop: '2rem' }}>
        <h3 style={{ borderBottom: '2px solid #f3f4f6', paddingBottom: '0.5rem', marginBottom: '1rem' }}>🔒 Security</h3>
        
        <Toggle 
          label="Two-Factor Authentication (2FA)" 
          checked={security['2fa']} 
          onChange={() => setSecurity({...security, '2fa': !security['2fa']})} 
        />
        <Toggle 
          label="Make Profile Public" 
          checked={security.publicProfile} 
          onChange={() => setSecurity({...security, publicProfile: !security.publicProfile})} 
        />
      </div>

      {/* Save Button */}
      <div style={{ marginTop: '2rem', textAlign: 'right' }}>
        <button className="btn" onClick={handleSave} style={{ padding: '0.75rem 2rem' }}>
          Save Changes
        </button>
      </div>

    </main>
  );
};

export default Settings;