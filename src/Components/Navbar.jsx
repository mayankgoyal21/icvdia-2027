import React from 'react';

const Navbar = () => {
  return (
    <nav style={{ 
      position: 'sticky', 
      top: 0, 
      zIndex: 1000, // Keeps it above all other content while scrolling
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      padding: '1rem 2rem', 
      backgroundColor: '#ffffff', 
      borderBottom: '1px solid #eaeaea',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
      flexWrap: 'wrap', // Ensures the navbar doesn't break on smaller screens
      gap: '1rem'
    }}>
      {/* Brand / Logo Area */}
      <div style={{ fontWeight: '900', fontSize: '1.4rem', color: '#0056b3' }}>
        ICVDIA-27
      </div>

      {/* Navigation Links */}
      <ul style={{ 
        display: 'flex', 
        listStyle: 'none', 
        gap: '1.5rem', 
        margin: 0, 
        padding: 0,
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        <li><a href="#home" style={linkStyle}>Home</a></li>
        <li><a href="#about" style={linkStyle}>About</a></li>
        <li><a href="#topics" style={linkStyle}>Topics</a></li>
        <li><a href="#guidelines" style={linkStyle}>Guidelines</a></li>
        <li><a href="#accommodation" style={linkStyle}>Accommodation</a></li>
        <li><a href="#sponsorship" style={linkStyle}>Sponsorship</a></li>
        <li><a href="#committees" style={linkStyle}>Committees</a></li>
      </ul>
    </nav>
  );
};

// Reusable style object to keep the code clean
const linkStyle = {
  textDecoration: 'none', 
  color: '#444', 
  fontWeight: '600',
  fontSize: '0.95rem'
};

export default Navbar;