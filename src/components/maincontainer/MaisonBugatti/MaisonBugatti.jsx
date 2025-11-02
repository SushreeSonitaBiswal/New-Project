import React from 'react'
import MaisonBugattiIterator from '../../Iterator/MaisonBugattiIterator'
import './MaisonBugatti.css'
// import Image2Maisure from '../../assets/Image2Maisure.avif'
// import Image1Maisure from '../../assets/Image1Maisure.avif'
// import Image3Maisure from '../../assets/Image3Maisure.avif'

const MaisonBugatti = () => {
  return (
    <div>
      <div className="maioncontainer">
        <h1> LA MAISON BUGATTI</h1>
        <p>Since 1909,the people at BUGATTI Automobiles create incomparable products and experiences by pushing the limits of aesthetics and dynamics.</p>
      </div>
     {/* <div className="image"> */}
        {/* <img src={Image2Maisure}alt="" srcset="" />
        <img src={Image1Maisure}alt="" srcset="" />
        <img src={Image3Maisure}alt="" srcset="" /> */}
    {/* <div className="video-overlay">
            <h1>THIS IS FOR <br />ETERNITY</h1>
             <button className='btn'>DISCOVER THE BUGATTI TOURBILLON</button>
          </div> */}
          <MaisonBugattiIterator/> 
{/* </div> */}

    </div>
  )
}

export default MaisonBugatti
