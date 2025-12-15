import React from 'react';
import { reports } from '../data/reportsList';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const MedicalReports = () => {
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
        <h2>📄 Medical Reports</h2>
        <p>Access and download your digital health records securely.</p>
      </div>

      <div style={{ display: 'grid', gap: '1.5rem' }}>
        {reports.map((report) => (
          <div key={report.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            
            {/* Report Details */}
            <div style={{ flex: 1, minWidth: '200px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.5rem' }}>📄</span>
                <h3 style={{ margin: 0 }}>{report.title}</h3>
              </div>
              <p style={{ margin: '0.5rem 0 0 0', color: '#6b7280', fontSize: '0.9rem' }}>
                Referenced by: <strong>{report.doctor}</strong> | {report.date}
              </p>
            </div>

            {/* Type Badge */}
            <span style={{ 
              background: '#f3f4f6', 
              padding: '0.25rem 0.75rem', 
              borderRadius: '99px', 
              fontSize: '0.85rem',
              color: '#374151'
            }}>
              {report.type}
            </span>

            {/* Action Button */}
            <div style={{ textAlign: 'right' }}>
              {report.status === "Ready" ? (
                <button 
                  className="btn" 
                  style={{ padding: '0.5rem 1.5rem' }}
                  onClick={() => toast.success(`Downloading ${report.title}... 📥`)}
                >
                  Download PDF ⬇
                </button>
              ) : (
                <span style={{ 
                  color: '#d97706', 
                  background: '#fef3c7', 
                  padding: '0.5rem 1rem', 
                  borderRadius: '8px', 
                  fontWeight: '600',
                  fontSize: '0.9rem'
                }}>
                  ⏳ Processing...
                </span>
              )}
            </div>

          </div>
        ))}
      </div>

    </main>
  );
};

export default MedicalReports;