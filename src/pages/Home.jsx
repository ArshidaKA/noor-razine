import React from 'react'
import MarineHero from '../components/home/Hero'
import AboutHero from '../components/home/Section2'
import UpdatesSlider from '../components/home/Section3'
import WhyChooseUs from '../components/home/Section4'
import Products from '../components/home/Section5'
import GetInTouch from '../components/home/Section6'


function Home() {
  return (
    <div>
      <MarineHero/>
      <AboutHero/>
      <UpdatesSlider/>
      <WhyChooseUs/>
      <Products/>
      <GetInTouch/>
      
    </div>
  )
}

export default Home
