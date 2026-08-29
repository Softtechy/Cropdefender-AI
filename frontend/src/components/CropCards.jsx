import React from 'react';

const crops = [
  {
    id: 'potato',
    name: 'Potato Health',
    description: 'Detect Early Blight, Late Blight, and general leaf health status with AI VGG19 deep learning model.',
    image: '/images/potato1.jpg',
    status: 'active',
    action: 'predict_potato'
  },
  {
    id: 'corn',
    name: 'Corn Health',
    description: 'Diagnose Common Rust, Gray Leaf Spot, and Blight disease progression on maize leaves.',
    image: '/images/corn-1.jpg',
    status: 'coming_soon'
  },
  {
    id: 'tomato',
    name: 'Tomato Health',
    description: 'Identify Bacterial Spot, Early Blight, Late Blight, and Leaf Mold symptoms.',
    image: '/images/to2.jpg',
    status: 'coming_soon'
  },
  {
    id: 'grapes',
    name: 'Grapes Health',
    description: 'Detect Black Rot, Esca (Black Measles), and Leaf Blight on vineyard foliage.',
    image: '/images/grapes-1.jpg',
    status: 'coming_soon'
  }
];

export default function CropCards({ onSelectCrop }) {
  return (
    <div className="icons-container">
      {crops.map((crop) => (
        <div className="icons" key={crop.id}>
          <div className="img-wrapper">
            <img src={crop.image} alt={crop.name} />
          </div>
          <h3>{crop.name}</h3>
          <p>{crop.description}</p>
          {crop.status === 'active' ? (
            <button 
              className="btn btn-primary"
              onClick={() => onSelectCrop(crop.action)}
            >
              <i className="fas fa-microscope"></i> Predict Disease
            </button>
          ) : (
            <button 
              className="btn" 
              style={{ opacity: 0.75, cursor: 'default' }}
              onClick={() => alert(`${crop.name} detection module is currently in development and will be released soon!`)}
            >
              <i className="fas fa-clock"></i> Coming Soon
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
