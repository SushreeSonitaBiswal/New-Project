import React from 'react'
import './Footer.css'
import download from '../../assets/download.png'
import facebook from '../../assets/facebook.png'
import instagram from '../../assets/instagram.webp'
import XTwitter from '../../assets/XTwitter.png'
import Youtube from '../../assets/Youtube.avif'

const Footer = () => {
  return (
    <div className="contentmain">
      <img src={download} width={'100px'} height={'100px'}/>
       <div className='footer'>
      
      <ol>
        <h1>LA MARQUE</h1>
        <li>Discover BUGATTI</li>
        <li>Careers</li>
        <li>Newsroom</li>
        <li>Classic Icons</li>
        <li>Historic Models</li>
        <li>Racing Legends</li>
        <li>Less Patrons</li>
        <li>La Maison Pur Sang</li>
        <li>Dealer Finder</li>
        <li>Contact</li>
      </ol>
      <br />
      <ol>
        <h1>HYPER SPORTS CARS</h1>
        <li>TOURBILLON</li>
        <li>W16 MISTRAL</li>
        <li>BOLIDE</li>
        <li>CHIRON</li>
        <li>LA VOITURE NOIRE</li>
        <li>DIVO</li>
        <li>CENTODIECI</li>
        <li>Sur Mesure</li> 
      </ol>
      <ol>
        <h1>CUSTOMER SERVICE</h1>
        <li>Individual Service and Contact</li>
        <li>Maintenance</li>
        <li>Service Partner Network</li>
        <li>Passport Tranquilite</li>
        <li>Warranty</li>
        <li>Roadside Assistance</li>
        <li>Genuine Parts</li>
        <li>Bugatti Accessories</li>
         
      </ol>
      <br />
      <ol>
        <h1>LIFESTYLE</h1>
        <li>Discover BUGATTI</li>
        <li>Careers</li>
        <li>Newsroom</li>
        <li>Classic Icons</li>
        <li>Historic Models</li>
        <li>Racing Legends</li>
        <li>Less Patrons</li>
        <li>La Maison Pur Sang</li>
        <li>Dealer Finder</li>
        <li>Contact</li>
      </ol>
      <div className="copy">
       
          <div>© 2025 BUGATTI Automobiles S.A.S.</div>
         <div>LANGUAGE</div>
         
      
      </div>
     <br />
     <br />
      <div className="foot">
         <div className="firstline">
  <div>Legal Notice</div>
          <div>Privacy Settings</div>
          <div>Fuel Consumption</div>
          <div>Gender Equality Index</div>
          <div>Privacy Policy</div>
          <div>Cookie  Policy</div>
           <div>Compliance & Whistleblower</div>
          <div>Modern Slavery Statement</div>
          <br />
         </div>
        <div className="secondline">
          <div>English</div>
         <div>Francies</div>
        </div>
        <div className="icons">

        </div>
        <br />
        <br />
         
     <div className="icons">
    <img src={facebook} alt="Icon 1" width="40" height="40" />
    <img src={XTwitter} alt="Icon 2" width="40" height="40" />
    <img src={Youtube} alt="Icon 2" width="40" height="40" />
    <img src={instagram} alt="Icon 2" width="40" height="40" />
    {/* Add more icons as needed */}
  </div>
  {/* <div className="logoicons">
    <img src={logoIcon} alt="Logo Icon" width="100" height="100" />
  </div> */}
            </div>
             
  

      
     
     
     
    </div>
    </div>
   
  )
}

export default Footer
