import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Profile = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  // Initial User Data
  const [user, setUser] = useState({
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    phone: "+1 234 567 8900",
    age: 28,
    gender: "Male",
    bloodGroup: "O+",
    address: "123 Health St, Wellness City, NY"
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setIsEditing(false);
    toast.success("Profile Updated Successfully! ✅");
  };

  // --- STYLE LOGIC ---
  // This ensures text is always visible regardless of Dark Mode
  const inputStyle = {
    // If editing: White background, BLACK text (Forces high contrast)
    // If not editing: Transparent background, 'inherit' text color (Adapts to Dark/Light mode)
    background: isEditing ? '#ffffff' : 'transparent', 
    color: isEditing ? '#000000' : 'inherit', 
    border: isEditing ? '1px solid #d1d5db' : '1px solid transparent',
    borderRadius: '8px',
    padding: '0.75rem',
    width: '100%',
    cursor: isEditing ? 'text' : 'default',
    fontWeight: '500'
  };

  return (
    <main style={{ padding: '2rem', maxWidth: '800px', margin: 'auto' }}>
      
      {/* Back Button */}
      <button 
        onClick={() => navigate(-1)} 
        className="btn"
        style={{ 
          background: 'transparent', 
          color: 'var(--text-color)', // Adapts to Dark Mode automatically
          padding: '0.5rem 0', 
          marginBottom: '1rem', 
          boxShadow: 'none',
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.5rem',
          width: 'fit-content'
        }}
      >
        ← Back
      </button>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2>👤 My Profile</h2>
          <button 
            className="btn" 
            style={{ background: isEditing ? '#dc2626' : '#2563eb' }}
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? "Cancel Edit" : "Edit Profile"}
          </button>
        </div>

        <form onSubmit={handleSave}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            
            {/* Full Name */}
            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>Full Name</label>
              <input 
                type="text" 
                name="name" 
                value={user.name} 
                onChange={handleChange} 
                disabled={!isEditing} 
                style={inputStyle}
              />
            </div>

            {/* Email (Read-only) */}
            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>Email</label>
              <input 
                type="email" 
                name="email" 
                value={user.email} 
                disabled 
                style={{ 
                  ...inputStyle, 
                  background: isEditing ? '#e5e7eb' : 'transparent', // Grey out only when editing
                  color: isEditing ? '#6b7280' : 'inherit',
                  cursor: 'not-allowed' 
                }}
                title="Email cannot be changed"
              />
            </div>

            {/* Phone */}
            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>Phone Number</label>
              <input 
                type="tel" 
                name="phone" 
                value={user.phone} 
                onChange={handleChange} 
                disabled={!isEditing} 
                style={inputStyle}
              />
            </div>

            {/* Address */}
            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>Address</label>
              <input 
                type="text" 
                name="address" 
                value={user.address} 
                onChange={handleChange} 
                disabled={!isEditing} 
                style={inputStyle}
              />
            </div>

            {/* Age & Gender Row */}
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>Age</label>
                <input 
                  type="number" 
                  name="age" 
                  value={user.age} 
                  onChange={handleChange} 
                  disabled={!isEditing} 
                  style={inputStyle}
                />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>Gender</label>
                <select 
                  name="gender" 
                  value={user.gender} 
                  onChange={handleChange} 
                  disabled={!isEditing} 
                  style={inputStyle}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* Blood Group */}
            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>Blood Group</label>
              <input 
                type="text" 
                name="bloodGroup" 
                value={user.bloodGroup} 
                onChange={handleChange} 
                disabled={!isEditing} 
                style={inputStyle}
              />
            </div>

          </div>

          {/* Save Button (Visible only when editing) */}
          {isEditing && (
            <div style={{ marginTop: '2rem', textAlign: 'right' }}>
              <button type="submit" className="btn" style={{ padding: '0.75rem 3rem' }}>
                Save Changes
              </button>
            </div>
          )}
        </form>
      </div>
    </main>
  );
};

export default Profile;