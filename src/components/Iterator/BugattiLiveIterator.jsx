import React from 'react';
import carimg1 from '../../assets/carimg1.jpg';
import carvdo1 from '../../assets/carvdo1.jpg';
import carimg2 from '../../assets/carimg2.jpg';
import carimg3 from '../../assets/carimg3.jpg';
import carimg5 from '../../assets/carimg5.jpg';
import carimg6 from '../../assets/car img 6.jpg';
 import { FcLike } from "react-icons/fc";

const mediaData = [
  {
    type: 'image',
    src: carimg1,
    title: 'TIMELESS ELEGANCE AND SPEED',
    description: 'Tourbillon',
  },
  {
    type: 'image',
    src: carimg2,
    title: 'THE ULTIMATE ROADSTER',
    description: 'Mistral',
  },
  {
    type: 'image',
    src: carvdo1,
    title: 'LA PUR SANG DES AUTOMOBILES',
    description: 'Bolide',
  },
  {
    type: 'image',
    src: carimg3,
    title: 'FACETS OF PERFORMANCE',
    description: 'Chiron',
  },
  {
    type: 'image',
    src: carimg5,
    title: 'MODERN COACHBUILDING AT ITS BEST',
    description: 'Divo',
  },
  {
    type: 'image',
    src: carimg6,
    title: 'REMINISCENCE OF AN ICON',
    description: '🤍',
  },
];

const ImageIterator = () => {
  return (
    <div className="allcontainer">
      <div className="contentsection">
        {mediaData.map((item, index) => (
          <div className="item" key={index}>
            <div className="zoomcontainer">
              <img src={item.src} alt={item.title} className="itemimg" />
            </div>
            <div className="mediainform">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <FcLike />
            </div>
          </div>
        ))}
      </div >
      <button className="bttn">LOAD MORE POSTS</button>
    </div>
  );
};

export default ImageIterator;
