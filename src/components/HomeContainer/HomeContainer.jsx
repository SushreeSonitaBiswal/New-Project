import React from 'react'
import Navbar from '../navbar/Navbar'
import FirstContainer from '../maincontainer/FirstContainer/FirstContainer'
import LatestNews from '../maincontainer/LatestNews/LatestNews'
import MaisonBugatti from '../maincontainer/MaisonBugatti/MaisonBugatti'
import HyperCar from '../maincontainer/HyperCar/HyperCar'
import SurMesure from '../maincontainer/SurMesure/SurMesure'
import Marquee from '../maincontainer/Marquee/Marquee'
import BugattiLive from '../maincontainer/BugattiLive/BugattiLive'
import Footer from '../footer/Footer'

const HomeContainer = () => {
  return (
    <div>
       <Navbar/> 
       <FirstContainer/> 
       <LatestNews/> 
       <MaisonBugatti/>
       <HyperCar/> 
       <SurMesure/> 
       <Marquee/> 
       <BugattiLive/> 
       <Footer/> 
    </div>
  )
}

export default HomeContainer
