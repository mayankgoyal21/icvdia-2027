import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ConferenceTracks from './components/ConferenceTracks';
import ImportantDates from './components/ImportantDates';
import Guidelines from './components/Guidelines';
import Accommodation from './components/Accommodation'; // <--- Import here
import Sponsorship from './components/Sponsorship';     // <--- Import here
import Committees from './components/Committees';
import Footer from './components/Footer';

function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', color: '#333' }}>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ConferenceTracks />
      <ImportantDates />
      <Guidelines />
      <Accommodation /> 
      <Sponsorship />   
      <Committees />
      <Footer />
    </div>
  );
}

export default App;