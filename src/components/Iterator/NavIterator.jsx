import React from 'react'
// import './NavIterator.css'
//  import NavbarImg  from '../assets/NavbarImage.jpg'
const ListIterator = () => {
      //!Array
   const list1=[" LA MARQUEE","HYPER SPORTS CAR","LIFE STYLE"]
   const list3=["NEWSROOM","STORE","EN","FR"]


  return (
    <div className="navbar">
  <div className="logo">
  {/* <img src={NavbarImg} alt="Navbar Logo" /> */}
  </div>
  {/* <div className="container"> */}
 <div className='list1'>
       
      {list1.map((serial, index) => (
    <p key={index}>{serial}</p>
  ))}


    </div>
    <div className='list2'>
<h1 style={{ marginTop: '20px', paddingLeft: '15px',marginRight:'40px' }}>BUGATTI</h1>
    </div>
    
     <div className='list3'>
       
      {list3.map((serial, index) => (
    <p key={index}>{serial}</p>
  ))}


    </div>
  </div>
   
    // </div>
  
  )
}

export default ListIterator
