import React from 'react';
import Real from '../../../assets/Second.mp4'
import './LatestNews.css'

const LatestNews = () => {
  return (
    <div className="firstcontainer">
      {/* Video Section */}
      <div className="media">
        <h1>OUR LATEST NEWS</h1>
        <div className="videocontainer">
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
          <div className="heading">
            <h1>A RECORD-BREAKING FORCE OF NATURE </h1>
      <p>
  Setting a new benchmark at 453.91km/h. A triumph of passion, precision,
  <span className="break-line">and performance.</span>
</p>


             
            <button className="bn">WATCH THE RECORD</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LatestNews;
