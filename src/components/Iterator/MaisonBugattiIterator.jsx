import React from 'react';
import Image2Maisure from '../../assets/Image2Maisure.avif';
import Image1Maisure from '../../assets/Image1Maisure.avif';
import Image3Maisure from '../../assets/Image3Maisure.avif';

const mediaData = [
  {
    type: 'image',
    src: Image2Maisure,
    title: 'DISCOVER BUGATTI',
    description: 'IF COMPARABLE, IT IS NO LONGER BUGATTI',
    buttonText: 'LEARN MORE ABOUT BUGATTI'
  },
  {
    type: 'image',
    src: Image1Maisure,
    title: 'HISTORIC MODELS',
    description: 'MILESTONES IN THE AUTOMATIVE HISTORY',
    buttonText: 'LEARN MORE ABOUT OUR HISTORIC MODELS'
  },
  {
    type: 'image',
    src: Image3Maisure,
    title: 'CAREERS',
    description: 'WORKING AT BUGATTI',
    buttonText:  'LEARN MORE ABOUT CAREERS AT BUGATTI '
  },
];

const ContentIterator = () => {
  return (
    <div className="content-container">
      {mediaData.map((item, index) => (
        <div className="media-item" key={index}>
          {item.type === 'image' && (
            <img src={item.src} alt={item.title} className="media-image" />
          )}

          <div className="media-info">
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

export default ContentIterator;
