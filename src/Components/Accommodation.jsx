import React from 'react';

const Accommodation = () => {
  return (
    <section id="accommodation" style={{ padding: '4rem 2rem', backgroundColor: '#ffffff' }}>
      <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '2rem', color: '#333' }}>Accommodation</h2>
      
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem', backgroundColor: '#f8f9fa', borderRadius: '8px', borderLeft: '5px solid #0056b3', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
        <p style={{ lineHeight: '1.8', color: '#444', fontSize: '1.1rem', marginBottom: '1rem' }}>
          Limited accommodation is available in the Institute guest house and hostels on payment basis.
        </p>
        <p style={{ lineHeight: '1.8', color: '#444', fontSize: '1.1rem', margin: 0 }}>
          There are good hotels near by the Institute; reservation can be made in advance on request.
        </p>
      </div>
    </section>
  );
};

export default Accommodation;