import React from 'react';

const ConferenceTracks = () => {
  const tracks = [
    { title: "Track I: Signal Processing", topics: ["Digital Signal Processing", "Adaptive Signal Processing", "Image Synthesis", "Bio Medical Signals"] },
    { title: "Track II: VLSI & Embedded Systems", topics: ["Micro Electronics", "Embedded Systems", "Low Power VLSI Design", "Nano scale device design"] },
    { title: "Track III: Internet of Things", topics: ["Sensors and Actuators", "Industrial Internet of Things", "Industry 4.0", "Cyber Physical System"] },
    { title: "Track IV: Communication & Networking", topics: ["Wireless & Mobile Communications", "Information & Network Security", "Green Networks", "5G & 6G"] }
  ];

  return (
    <section id="topics" style={{ padding: '4rem 2rem', backgroundColor: '#ffffff' }}>
      <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '2rem' }}>Topics of the Conference</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
        {tracks.map((track, index) => (
          <div key={index} style={{ padding: '1.5rem', border: '1px solid #eee', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <h3 style={{ color: '#0056b3', borderBottom: '2px solid #0056b3', paddingBottom: '0.5rem' }}>{track.title}</h3>
            <ul style={{ paddingLeft: '1.2rem', marginTop: '1rem', lineHeight: '1.8' }}>
              {track.topics.map((topic, idx) => (
                <li key={idx}>{topic}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ConferenceTracks;