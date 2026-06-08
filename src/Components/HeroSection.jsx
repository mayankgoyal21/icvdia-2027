import React from 'react';
import nitLogo from '../assets/nitkkr_logo.jpg'; 

const HeroSection = () => {
  return (
    <header id="home" style={{ textAlign: 'center', padding: '4rem 2rem', backgroundColor: '#e9ecef' }}>
      <img src={nitLogo} alt="NIT Kurukshetra Logo" style={{ height: '120px', marginBottom: '1rem' }} />
      
      <h1 style={{ fontSize: '2.5rem', margin: '0.5rem 0' }}>
        INTERNATIONAL CONFERENCE ON VLSI DESIGN FOR IOT APPLICATIONS
      </h1>
      <h2 style={{ color: '#555', margin: '0.5rem 0' }}>ICVDIA-27 (Hybrid Mode)</h2>
      
      <p style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: '1rem 0' }}>
        June 09-11, 2027 | National Institute of Technology, Kurukshetra
      </p>

      {/* Button Container */}
      <div style={{ 
        marginTop: '2rem', 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '1rem',
        flexWrap: 'wrap'
      }}>
        
        {/* New PDF Registration Button */}
        <a 
          href="/ICVDIA-27-Registration.pdf" 
          download
          style={{ 
            padding: '1rem 2rem', 
            backgroundColor: '#0056b3', 
            color: 'white', 
            textDecoration: 'none', 
            fontWeight: 'bold', 
            borderRadius: '5px',
            transition: 'background-color 0.3s ease'
          }}
        >
          Download Registration Form
        </a>

        {/* Download CFP Button */}
        <a 
          href="/ICVDIA-27-CFP.pdf" 
          download
          style={{ 
            padding: '1rem 2rem', 
            backgroundColor: '#28a745',
            color: 'white', 
            textDecoration: 'none', 
            fontWeight: 'bold', 
            borderRadius: '5px',
            transition: 'background-color 0.3s ease'
          }}
        >
          Download Call for Papers (CFP)
        </a>

      </div>
    </header>
  );
};

export default HeroSection;