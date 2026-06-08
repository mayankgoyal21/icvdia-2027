import React from 'react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#212529', color: '#fff', padding: '3rem 2rem', textAlign: 'center' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ margin: '0 0 1rem 0' }}>Contact Us</h3>
        <p style={{ margin: '0.5rem 0' }}>
          <strong>Email:</strong> <a href="mailto:icvdia27@gmail.com" style={{ color: '#17a2b8', textDecoration: 'none' }}>icvdia27@gmail.com</a>
        </p>
        <p style={{ margin: '0.5rem 0' }}>
          <strong>Query:</strong> +91 9716558828, +91 9440188027
        </p>
        <p style={{ margin: '0.5rem 0' }}>
          <strong>Website:</strong> <a href="http://www.nitkkr.ac.in" target="_blank" rel="noopener noreferrer" style={{ color: '#17a2b8', textDecoration: 'none' }}>www.nitkkr.ac.in</a>
        </p>
      </div>
      <p style={{ fontSize: '0.9rem', color: '#adb5bd', marginTop: '2rem', borderTop: '1px solid #495057', paddingTop: '1.5rem' }}>
        &copy; 2027 National Institute of Technology, Kurukshetra. All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;