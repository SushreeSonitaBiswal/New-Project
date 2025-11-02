import React from 'react'
import HyperCar1 from '../../assets/HyperCar1.avif'
 import HyperCar2 from '../../assets/HyperCar2.avif'
import HyperCar3 from '../../assets/HyperCar3.avif'
import HyperCar4 from '../../assets/HyperCar4.avif'
import HyperCar5 from '../../assets/HyperCar5.avif'
import HyperCar6 from '../../assets/HyperCar6.avif'
 
const mediaData = [
  
  {
    type: 'image',
    src: HyperCar1,
    title: 'TIMELESS ELEGANCE AND SPEED',
    description: 'Tourbillon',
    buttonText: 'LEARN MORE '
  },
  {
    type: 'image',
    src: HyperCar2,
    title: 'THE ULTIMATE ROADSTER',
    description: 'Mistral',
    buttonText: 'LEARN MORE '
  },
  {
    type: 'image',
    src:HyperCar3,
    title: 'LA PUR SANG DES AUTOMOBILES',
    description: 'Bolide',
    buttonText:  'LEARN MORE  '
  },
  {
    type: 'image',
    src:HyperCar4,
    title: 'FACETS OF PERFORMANCE',
    description: 'Chiron',
    buttonText:  'LEARN MORE  '
  },
  {
    type: 'image',
    src:HyperCar5,
    title: 'MODERN COACHBUILDING AT ITS BEST',
    description: 'Divo',
    buttonText:  'LEARN MORE  '
  },
  {
    type: 'image',
    src:HyperCar6,
    title: 'REMINISCENCE OF AN ICON',
    description: 'Centodieci',
    buttonText:  'LEARN MORE '
  },
  
];
const ImageIterator = () => {
  return (
   <div className="content">
  {mediaData.map((item, index) => (
    <div className="item" key={index}>
      {item.type === 'image' && (
        <div className="zoom-container">
          <img src={item.src} alt={item.title} className="mediaimg" />
        </div>
      )}

      <div className="mediaI">
        <h3>{item.title}</h3>
        <p>
          {item.description.split('\n').map((line, i) => (
            <span key={i}>
              {line}
              <br />
            </span>
          ))}
        </p>
        <button>{item.buttonText}</button>
      </div>
    </div>
  ))}
</div>

  );
};
  export default ImageIterator