import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import CourseModalities from '../components/CourseModalities';
import FeaturedCourses from '../components/FeaturedCourses';
import Differentials from '../components/Differentials';
import Blog from '../components/Blog';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <CourseModalities />
      <FeaturedCourses />
      <Differentials />
      <Blog />
      <Contact />
      <Footer />
    </>
  );
};

export default HomePage;