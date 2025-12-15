import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const SymptomChecker = () => {
  const navigate = useNavigate();
  const [symptom, setSymptom] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [report, setReport] = useState(null);

  // 🧠 THE "BRAIN" - Now with SPECIFIC Medicine Recommendations
  const medicalDatabase = {
    head: {
      condition: "Tension Headache / Migraine",
      severity: "Low - Moderate",
      // Specific Recommendation
      medicine: "Paracetamol (500mg) or Ibuprofen",
      dosage: "1 tablet after food",
      action: "Rest in a dark room. Stay hydrated.",
      specialist: "Neurologist"
    },
    fever: {
      condition: "Viral Fever / Flu",
      severity: "Moderate",
      medicine: "Paracetamol (Dolo 650mg) / Acetaminophen",
      dosage: "1 tablet every 6 hours if temp > 100°F",
      action: "Cold compress on forehead. Drink plenty of water.",
      specialist: "General Physician"
    },
    stomach: {
      condition: "Acid Reflux / Gastritis",
      severity: "Low",
      medicine: "Antacids (Gelusil) or Omeprazole (20mg)",
      dosage: "1 tsp syrup or 1 capsule before meal",
      action: "Avoid spicy food. Eat small meals.",
      specialist: "Gastroenterologist"
    },
    cold: {
      condition: "Common Cold / Congestion",
      severity: "Low",
      medicine: "Cetirizine (10mg) or Decongestant Spray",
      dosage: "1 tablet at night",
      action: "Steam inhalation twice a day.",
      specialist: "ENT Specialist"
    },
    chest: {
      condition: "Potential Cardiac Issue / Muscle Strain",
      severity: "HIGH - SEEK HELP",
      medicine: "Aspirin (Disprin) - Only if advised by emergency services",
      dosage: "Do not self-medicate",
      action: "Visit Emergency Room immediately.",
      specialist: "Cardiologist"
    }
  };

  const handleCheck = (e) => {
    e.preventDefault();
    if (!symptom.trim()) {
      toast.error("Please describe your symptoms first.");
      return;
    }

    setIsAnalyzing(true);
    setReport(null);

    // Simulate "Thinking" Delay
    setTimeout(() => {
      setIsAnalyzing(false);
      const text = symptom.toLowerCase();
      let result = null;

      if (text.includes('head') || text.includes('migraine')) result = medicalDatabase.head;
      else if (text.includes('fever') || text.includes('hot') || text.includes('temp')) result = medicalDatabase.fever;
      else if (text.includes('stomach') || text.includes('pain') || text.includes('belly')) result = medicalDatabase.stomach;
      else if (text.includes('cold') || text.includes('runny') || text.includes('nose')) result = medicalDatabase.cold;
      else if (text.includes('chest') || text.includes('heart')) result = medicalDatabase.chest;
      else {
        result = {
          condition: "General Fatigue / Undetermined",
          severity: "Unknown",
          medicine: "Multivitamins (Zinc/Vit C)",
          dosage: "1 tablet daily",
          action: "Rest well and monitor symptoms.",
          specialist: "General Physician"
        };
      }
      setReport(result);
      toast.success("Medicine Recommended 💊");
    }, 2000);
  };

  return (
    <main style={{ padding: '2rem', maxWidth: '800px', margin: 'auto' }}>
      <button onClick={() => navigate(-1)} className="btn" style={{ marginBottom: '1rem', background: 'transparent', color: 'var(--text-color)', border: '1px solid var(--border-color)' }}>← Back</button>
      
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 style={{ color: 'var(--primary)', fontSize: '2rem', marginBottom: '0.5rem' }}>AI Medicine Recommender</h2>
        <p style={{ opacity: 0.7 }}>Describe your symptoms to get an instant medicine recommendation.</p>
      </div>

      <div className="card" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <textarea
          rows="4"
          placeholder="E.g., I have a high fever and body ache..."
          value={symptom}
          onChange={(e) => setSymptom(e.target.value)}
          style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-color)', fontSize: '1rem', fontFamily: 'inherit' }}
        />
        <button 
          onClick={handleCheck} 
          disabled={isAnalyzing}
          className="btn" 
          style={{ width: '100%', marginTop: '1rem', opacity: isAnalyzing ? 0.7 : 1 }}
        >
          {isAnalyzing ? "Analyzing Symptoms..." : "Get Recommendation 💊"}
        </button>
      </div>

      {report && (
        <div className="card" style={{ overflow: 'hidden', border: '1px solid var(--primary)', animation: 'fadeIn 0.5s ease' }}>
          {/* Header */}
          <div style={{ background: 'var(--primary)', color: 'white', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0 }}>🩺 Recommendation Report</h3>
            <span style={{ background: 'rgba(255,255,255,0.2)', padding: '0.2rem 0.8rem', borderRadius: '99px', fontSize: '0.8rem' }}>AI ANALYSIS</span>
          </div>

          <div style={{ padding: '2rem' }}>
            
            {/* 1. Condition & Severity */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
              <div>
                <h4 style={{ margin: 0, opacity: 0.6, fontSize: '0.85rem', textTransform: 'uppercase' }}>Identified Condition</h4>
                <p style={{ margin: 0, fontSize: '1.2rem', fontWeight: '600', color: 'var(--text-color)' }}>{report.condition}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <h4 style={{ margin: 0, opacity: 0.6, fontSize: '0.85rem', textTransform: 'uppercase' }}>Severity</h4>
                <span style={{ color: report.severity.includes('HIGH') ? '#dc2626' : '#166534', fontWeight: 'bold' }}>{report.severity}</span>
              </div>
            </div>

            {/* 2. THE MEDICINE BOX (Highlighted) */}
            <div style={{ background: 'rgba(37, 99, 235, 0.1)', padding: '1.5rem', borderRadius: '12px', borderLeft: '5px solid var(--primary)', marginBottom: '2rem' }}>
              <h3 style={{ color: 'var(--primary)', marginTop: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
                💊 Recommended Medicine
              </h3>
              
              <div style={{ fontSize: '1.3rem', fontWeight: 'bold', color: 'var(--text-color)', marginBottom: '0.5rem' }}>
                {report.medicine}
              </div>
              
              <p style={{ margin: 0, opacity: 0.8 }}><strong>Dosage:</strong> {report.dosage}</p>

              {/* ⚠️ THE DISCLAIMER YOU ASKED FOR */}
              <div style={{ marginTop: '1rem', padding: '0.8rem', background: '#fffbeb', color: '#b45309', borderRadius: '8px', fontSize: '0.9rem', border: '1px solid #fcd34d', display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                <span>⚠️</span>
                <span>
                  <strong>Disclaimer:</strong> This is an AI-generated suggestion. Please <u>verify with a pharmacist or doctor</u> before consuming any medication to avoid allergies or side effects.
                </span>
              </div>
            </div>

            {/* 3. Action Plan */}
            <div>
              <h4 style={{ margin: '0 0 0.5rem 0', opacity: 0.8 }}>💡 Suggested Home Care</h4>
              <ul style={{ paddingLeft: '1.2rem', lineHeight: '1.6', color: 'var(--text-color)' }}>
                <li>{report.action}</li>
                <li>Track your temperature and symptoms.</li>
              </ul>
            </div>
            
          </div>

          {/* Footer: Consult Specialist */}
          <div style={{ background: 'var(--bg-color)', padding: '1rem 2rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.9rem', opacity: 0.7 }}>Need a second opinion?</span>
            <button 
              onClick={() => navigate('/doctors')}
              className="btn" 
              style={{ fontSize: '0.9rem', padding: '0.6rem 1.2rem' }}
            >
              Consult a {report.specialist} →
            </button>
          </div>
        </div>
      )}
    </main>
  );
};

export default SymptomChecker;