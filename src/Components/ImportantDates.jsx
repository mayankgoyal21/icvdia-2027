import React from 'react';

const ImportantDates = () => {
  // Array reordered to match the exact sequence in the image
  const dates = [
    { event: "Last date for submission of paper", date: "April 06, 2027" },
    { event: "Notification of acceptance", date: "May 06, 2027" },
    { event: "Submission of final paper", date: "May 25, 2027" },
    { event: "Registration starts on", date: "May 20, 2027" },
    { event: "Last date for registration", date: "May 25, 2027" }
  ];

  return (
    <section style={{ padding: '4rem 2rem', backgroundColor: '#f8f9fa' }}>
      <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '2rem' }}>Important Dates</h2>
      <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: '#fff', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {dates.map((item, index) => (
            <li key={index} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderBottom: index !== dates.length - 1 ? '1px solid #eee' : 'none' }}>
              <span style={{ fontWeight: '500' }}>{item.event}</span>
              <span style={{ color: '#d9534f', fontWeight: 'bold' }}>{item.date}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ImportantDates;