import React from 'react';

const AboutSection = () => {
  return (
    <section id="about" style={{ padding: '4rem 2rem', backgroundColor: '#ffffff' }}>
      <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '3rem', color: '#333' }}>About the Conference</h2>
      
      <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
        
        {/* Introduction Block */}
        <div>
          <h3 style={{ color: '#0056b3', marginBottom: '1rem', borderBottom: '2px solid #eee', paddingBottom: '0.5rem' }}>Introduction</h3>
          <p style={{ lineHeight: '1.8', color: '#444' }}>
            Department of Electronics and Communication Engineering, National Institute of Technology, Kurukshetra takes immense pleasure in organizing a International Conference on VLSI Design for IoT Applications (ICVDIA-27) during June 09-11, 2027. The ICVDIA-27 conference is technically co-sponsored by the NIT Kurukshetra. The main theme of ICVDIA-27 is <strong>“Technology for a Green World”</strong>. The Conference will be a platform to focus on the core technological advances, research developments in VLSI Design, Embedded Systems, Internet of Things, Electronics Engineering, Instrumentation and Control, Computer Science and Information Technology, Communication Systems and other emerging technologies. ICVDIA-27 aims to provide an opportune forum and vibrant platform for Researchers, Academicians, Scientists and Industrial Practitioners to share their original research work, patents, findings and practical development experiences on the specific new challenges and emerging issues confronting the nation.
          </p>
        </div>

        {/* ECE Department Block */}
        <div>
          <h3 style={{ color: '#0056b3', marginBottom: '1rem', borderBottom: '2px solid #eee', paddingBottom: '0.5rem' }}>About The Electronics and Communication Engineering Department</h3>
          <p style={{ lineHeight: '1.8', color: '#444' }}>
            The Department offers 4 year B. Tech programs in ECE, IIOT, and Microelectronics & VLSI Engineering with various electives leading to sub-specialization in Communication, VLSI, IoT, Signal and image processing etc. M.Tech. and Ph.D. programs are offered to provide opportunity to the students to do research in various niche areas of ECE stream. Various research projects from MHRD and DRDO are being pursued in the Department. The Department endeavours to provide interdisciplinary support to various engineering streams for exploring various applications of ECE.
          </p>
        </div>

        {/* About Kurukshetra Block */}
        <div>
          <h3 style={{ color: '#0056b3', marginBottom: '1rem', borderBottom: '2px solid #eee', paddingBottom: '0.5rem' }}>About Kurukshetra</h3>
          <p style={{ lineHeight: '1.8', color: '#444' }}>
            Kurukshetra is a place of great spiritual significance deeply steeped in history and mythology where Lord Krishna delivered the divine message of "Shrimad Bhagwad Gita". It is one of the premier centre of pilgrimage attracting devotees in a steady stream all-round the year. Kurukshetra is a very well connected by Rail (Delhi-Karnal-Ambala section), by Road (NH1 which connects Delhi-Chandigarh-Amritsar-Jammu) and by Air (Delhi 160 Km and Chandigarh 80 Km). The NIT Campus is about 10 km from Pipli, which is situated on NH1, and about 4 km from Kurukshetra railway station.
          </p>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;