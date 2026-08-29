import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CropCards from './components/CropCards';
import TeamSection from './components/TeamSection';
import PredictionPotato from './components/PredictionPotato';
import OutputView from './components/OutputView';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home'); // 'home', 'predict_potato', 'output'
  const [predictionResult, setPredictionResult] = useState(null);

  const handleSelectCrop = (cropAction) => {
    if (cropAction === 'predict_potato') {
      setCurrentPage('predict_potato');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePredictionComplete = (resultData) => {
    setPredictionResult(resultData);
    setCurrentPage('output');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetPrediction = () => {
    setPredictionResult(null);
    setCurrentPage('predict_potato');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-container">
      <Header 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
      />

      <main>
        {currentPage === 'home' && (
          <>
            <section className="home" id="home">
              <div className="content">
                <div className="badge">
                  <i className="fas fa-seedling"></i> Next-Gen Agriculture AI
                </div>
                <h3>
                  Save Crops from <span>Diseases</span>
                </h3>
                <p>
                  CropDefender AI is a cutting-edge deep learning platform dedicated to revolutionizing 
                  Crop Disease Prediction, foliage analysis, and automated treatment recommendations for farmers worldwide.
                </p>
                <button 
                  className="btn btn-primary"
                  onClick={() => setCurrentPage('predict_potato')}
                >
                  <i className="fas fa-camera"></i> Start Diagnosis
                </button>
              </div>
            </section>

            <CropCards onSelectCrop={handleSelectCrop} />

            <TeamSection />
          </>
        )}

        {currentPage === 'predict_potato' && (
          <PredictionPotato 
            onPredictionComplete={handlePredictionComplete}
            onBack={() => setCurrentPage('home')}
          />
        )}

        {currentPage === 'output' && (
          <OutputView 
            result={predictionResult}
            onReset={handleResetPrediction}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
