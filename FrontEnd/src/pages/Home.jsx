import React from 'react'
import Navbar from '../componets/Navbar';
import Hero from '../componets/Hero';
import AiTools from '../componets/AiTools';
import Testimonial from '../componets/Testimonial';
import Plan from '../componets/Plan';
import Footer from '../componets/Footer';

const Home = () => {
  return (
   <>
   <Navbar/>
   <Hero/>
   <AiTools/>
   <Testimonial/>
   <Plan/>
   <Footer/>
   </>
  )
}

export default Home;