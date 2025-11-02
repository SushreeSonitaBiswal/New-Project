 import React from 'react'
 import BugattiHand from '../../../assets/BugattiHand.avif'
// import LeftContainer from '../LeftRightContainer/LeftContainer'
// import RightContainer from '../LeftRightContainer/RightContainer'
import './SurMesure.css'
 
 const SurMesure = () => {
   return (
    <div className='cont'>
    <div className="actualcontainer">
      
        <h1> BUGATTI SUR MESURE</h1>
        <p>The pinnacle of automative engineering and ultra-luxury lifestyle.</p>
      </div>
     <div className="leftandrightcontainer">
       <div className='left'>
         <img src={BugattiHand} />
       {/* <LeftContainer/> */}
       </div>
       <div className='right'>
       <h1>HERITAGE,CRAFTSMANSHIP <br />
       <span>AND INNOVATION</span></h1>
       <p>At BUGATTI, we translate our customers'<br />visions to create     
        
        unique pieces of personalized automative art.</p>
        <button className='bt'>LEARN MORE ABOUT SUR MESURE</button>
       {/* <RightContainer/>  */}
       </div>
       
      </div>
  
    </div>
  
   )
 }
 
 export default SurMesure
 