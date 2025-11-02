import React from 'react';
import './Marquee.css';
import CarMarquee from '../../../assets/CarMarquee.avif';

const Marquee = () => {
  return (
    <div className="marqueewrap">
      <div className="marqueecontent">
        <span className="marqueeitem">
          <span className="marqueetext">
            If comparable, it is no longer Bugatti
          </span>
          <img src={CarMarquee} alt="icon" className="marqueeimg" />
        </span>
        <span className="marqueeitem">
          <span className="marqueetext">
            If comparable, it is no longer Bugatti
          </span>
          <img src={CarMarquee} alt="icon" className="marqueeimg" />
        </span>
        {/* Repeat this line if you want more items in the loop */}
      </div>
    </div>
  );
};

export default Marquee;
