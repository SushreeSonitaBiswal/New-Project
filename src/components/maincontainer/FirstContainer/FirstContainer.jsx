import React from 'react';
import Real from '../../../assets/Real.mp4';
import './FirstContainer.css';

const FirstContainer = ({ images = [] }) => {
  return (
    <div className="first-container">
      {/* Video Section */}
      <div className="media">
        <div className="video-container">
          <video
            className="video"
            src={Real}
            autoPlay
            muted
            loop
            playsInline
            controls={false}
            style={{ width: '100%', height: 'auto', border: 'none' }}
          />
          <div className="video-overlay">
            <h1>THIS IS FOR <br />ETERNITY</h1>
             <button className='btnn'>DISCOVER THE BUGATTI TOURBILLON</button>
          </div>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="gallery-container">
        {Array.isArray(images) && images.map((src, index) => (
          <div key={index} className="image-card">
            <img src={src} alt={`Image ${index + 1}`} />
            {/* <div className="overlay-content">
               
              <h2>THIS IS FOR ETERNITY</h2>
              <button>Click Me</button>
            </div> */}
          </div>
        ))}
      </div>
    </div> // <-- ✅ this was missing
  );
};

export default FirstContainer;

