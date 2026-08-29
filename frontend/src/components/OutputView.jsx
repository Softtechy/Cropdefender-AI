import React from 'react';

export default function OutputView({ result, onReset }) {
  if (!result) return null;

  const isHealthy = result.disease.toLowerCase().includes('healthy');
  const isInvalid = result.disease.toLowerCase().includes('invalid') || result.disease.toLowerCase().includes('not a potato');

  let badgeClass = 'badge-diseased';
  let badgeIcon = 'fa-triangle-exclamation';

  if (isHealthy) {
    badgeClass = 'badge-healthy';
    badgeIcon = 'fa-circle-check';
  } else if (isInvalid) {
    badgeClass = 'badge-invalid';
    badgeIcon = 'fa-circle-question';
  }

  // Format disease name for display
  const formattedDisease = result.disease.replace(/_/g, ' ');

  return (
    <section className="prediction-section">
      <div className="output-card">
        <div className="output-header">
          <div className={`result-badge ${badgeClass}`}>
            <i className={`fas ${badgeIcon}`}></i> {isHealthy ? 'Healthy Crop' : isInvalid ? 'Attention Required' : 'Disease Detected'}
          </div>
          <h2 className="heading" style={{ marginBottom: '1rem' }}>
            Diagnostic <span>Report</span>
          </h2>
          <p style={{ fontSize: '1.5rem', color: '#64748b' }}>
            Deep Learning Analysis completed via CropDefender AI Neural Network.
          </p>
        </div>

        <div className="result-grid">
          <div className="result-image-box">
            <img src={result.imagePreview} alt="Analyzed Leaf" />
          </div>

          <div className="result-details">
            <div className="result-item">
              <h4>Predicted Disease / Status</h4>
              <p style={{ fontSize: '2rem', color: isHealthy ? '#16a34a' : isInvalid ? '#d97706' : '#dc2626' }}>
                {formattedDisease}
              </p>
            </div>

            <div className="result-item">
              <h4>Recommended Treatment / Advisory</h4>
              <p style={{ fontSize: '1.5rem', fontWeight: 'normal', color: '#334155' }}>
                {result.treatment}
              </p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '4rem', textAlign: 'center' }}>
          <button type="button" onClick={onReset} className="btn btn-primary">
            <i className="fas fa-rotate-left"></i> Analyze Another Image
          </button>
        </div>
      </div>
    </section>
  );
}
