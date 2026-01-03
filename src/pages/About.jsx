import React from 'react'
import AboutHero from '../components/about/Hero'
import AboutContent from '../components/about/Section1'
import MissionVisionValues from '../components/about/Section2'
import WhyChooseNoorRazine from '../components/about/Section3'
import IndustriesWeServe from '../components/about/Section4'
import OurCommitment from '../components/about/Section5'

function About() {
  return (
    <div>
      <AboutHero/>
      <AboutContent/>
      <MissionVisionValues/>
            <IndustriesWeServe/>

      <WhyChooseNoorRazine/>
      <OurCommitment/>
      
    </div>
  )
}

export default About
