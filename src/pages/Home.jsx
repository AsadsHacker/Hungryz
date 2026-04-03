import React from 'react';
import Hero from '../components/Hero';
import FoodCards from '../components/FoodCards';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';

const Home = () => {
  return (
    <main>
      <Hero />
      <FoodCards />
      <WhyChooseUs />
      <Testimonials />
    </main>
  );
};

export default Home;
