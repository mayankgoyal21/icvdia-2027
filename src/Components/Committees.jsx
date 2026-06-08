import React from 'react';

const Committees = () => {
  // 1. Separate the main leadership from the advisory committee
  const leadership = [
    { role: "Chief Patron", members: ["Prof. Brahmjit Singh, Director"] },
    { role: "Patron", members: ["Prof. Arvind Kumar, HOD, ECE"] },
    { role: "Chairpersons", members: ["Dr. Vikas Mittal", "Dr. N.P. Singh"] },
    { role: "Secretaries", members: ["Dr. Dheeraj Kumar Sharma", "Dr. Banavathu Bhaskara Rao", "Dr. Varun Kumar Singh"] }
  ];

  const advisoryCommittee = [
    "Prof. Karan Sharma", 
    "Prof. R. K. Sharma", 
    "Prof. Rajoo Pandey", 
    "Prof. O.P. Sahu", 
    "Prof. Umesh Ghanekar", 
    "Prof. Rajender Kumar", 
    "Prof. Ashutosh Kumar Singh, Director, IIIT Bhopal",
    "Prof. Dharmender Singh, Director, IIIT Vadodara", 
    "Prof. Shyam Lal, NIT Surathkal",
    "Dr. Dushyant Kumar Singh, MNNIT Allahabad", 
    "Dr. Atul Kumar Nishad, NIT Warangal",
    "Dr. Mukesh Kumar, TIT&S Bhiwani"
  ];

  return (
    <section id="committees" style={{ padding: '4rem 2rem', backgroundColor: '#f8f9fa' }}>
      <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '3rem', color: '#333' }}>Organizing Committee</h2>
      
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        
        {/* Top Section: Leadership Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
          {leadership.map((group, index) => (
            <div key={index} style={{ padding: '1.5rem', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
              <h3 style={{ color: '#0056b3', borderBottom: '2px solid #eee', paddingBottom: '0.5rem', marginBottom: '1rem', fontSize: '1.2rem' }}>
                {group.role}
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, lineHeight: '1.6' }}>
                {group.members.map((member, idx) => (
                  <li key={idx} style={{ marginBottom: '0.5rem', color: '#444' }}>{member}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section: Full-Width Advisory Committee */}
        <div style={{ padding: '2rem', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
          <h3 style={{ color: '#0056b3', borderBottom: '2px solid #eee', paddingBottom: '0.5rem', marginBottom: '1.5rem', fontSize: '1.4rem', textAlign: 'center' }}>
            Advisory Committee
          </h3>
          
          {/* Inner Grid for Advisory Members */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {advisoryCommittee.map((member, index) => (
              <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {/* Optional: A small dot or icon next to the name */}
                <div style={{ width: '8px', height: '8px', backgroundColor: '#0056b3', borderRadius: '50%' }}></div>
                <span style={{ color: '#444', lineHeight: '1.4' }}>{member}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Committees;