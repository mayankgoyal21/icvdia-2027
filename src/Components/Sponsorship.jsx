import React from 'react';

const Sponsorship = () => {
  const tiers = [
    { name: "Diamond", amount: "1 Lakh or more", color: "#b9f2ff" },
    { name: "Golden", amount: "50 Thousand or more", color: "#ffd700" },
    { name: "Silver", amount: "20 Thousand or more", color: "#e3e4e5" },
    { name: "Bronze", amount: "Others", color: "#cd7f32" }
  ];

  return (
    <section id="sponsorship" style={{ padding: '4rem 2rem', backgroundColor: '#f8f9fa' }}>
      <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '1rem', color: '#333' }}>Sponsorship Opportunities</h2>
      <p style={{ textAlign: 'center', color: '#555', maxWidth: '800px', margin: '0 auto 3rem auto', lineHeight: '1.6' }}>
        Excellent and Rewarding Sponsorship Opportunities for industry/vendors in various categories. Sponsors will get benefits like showcasing of their services & products etc., excellent networking opportunities, acknowledgements at various forums and prominent displays of their logos and taglines etc.
      </p>

      <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
        {tiers.map((tier, index) => (
          <div key={index} style={{ padding: '2rem 1rem', textAlign: 'center', backgroundColor: '#ffffff', borderRadius: '8px', borderTop: `5px solid ${tier.color}`, boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.5rem', color: '#333' }}>{tier.name}</h3>
            <p style={{ margin: 0, fontWeight: 'bold', color: '#0056b3' }}>{tier.amount}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Sponsorship;