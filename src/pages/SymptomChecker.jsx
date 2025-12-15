import React, { useState } from 'react';
import { symptomData } from '../data/symptomsList'; // Import the data
import { useNavigate } from 'react-router-dom';

const SymptomChecker = () => {
  const navigate = useNavigate();
  const [selectedSymptom, setSelectedSymptom] = useState("");
  const [result, setResult] = useState(null);

  const handleCheck = (e) => {
    e.preventDefault();
    // Find the medicine for the selected symptom
    const foundData = symptomData.find(item => item.symptom === selectedSymptom);
    setResult(foundData);
  };

  return (
    <main style={{ padding: '2rem', maxWidth: '800px', margin: 'auto', minHeight: '60vh' }}>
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
      
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2>🩺 AI Symptom Checker</h2>
        <p>Select your main symptom to get instant medicine recommendations.</p>
      </div>

      <div className="card" style={{ maxWidth: '500px', margin: 'auto' }}>
        <form onSubmit={handleCheck}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
            What are you feeling?
          </label>
          
          <select 
            className="form-input" 
            value={selectedSymptom} 
            onChange={(e) => setSelectedSymptom(e.target.value)}
            required
            style={{ background: 'white' }}
          >
            <option value="" disabled>-- Select a Symptom --</option>
            {symptomData.map((item) => (
              <option key={item.id} value={item.symptom}>
                {item.symptom}
              </option>
            ))}
          </select>

          <button type="submit" className="btn" style={{ width: '100%', marginTop: '1rem' }}>
            Check Medicine
          </button>
        </form>
      </div>

      {/* Result Section (Only shows if a result is found) */}
      {result && (
        <div className="card" style={{ maxWidth: '500px', margin: '2rem auto', borderLeft: '5px solid #2563eb', textAlign: 'left' }}>
          <h3 style={{ color: '#2563eb', marginTop: 0 }}>Recommended Treatment</h3>
          
          <p><strong>💊 Medicine:</strong> {result.medicine}</p>
          <p><strong>💡 Advice:</strong> {result.advice}</p>
          
          <div style={{ marginTop: '1rem', padding: '0.5rem', background: '#fff3cd', color: '#856404', fontSize: '0.8rem', borderRadius: '4px' }}>
            ⚠️ Disclaimer: This is AI advice. Please consult a real doctor for serious conditions.
          </div>
        </div>
      )}

    </main>
  );
};

export default SymptomChecker;