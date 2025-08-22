import React from 'react'
import Hero from './Hero/Hero'
import Services from './Services/Services'
import Mid from './Mid/Mid'
import IconsSec from './Icons/IconsSec'
import Stories from './Stories/Stories'
import Callback from './Callback/Callback'
import Footer from './Footer/Footer'

const Home = () => {
  return <div className='overflow-hidden'>
    <Hero />
    <Services />
    <Mid />
    <IconsSec />
    <Stories />
    <Callback />
    <Footer />
  </div>
  
}

export default Home