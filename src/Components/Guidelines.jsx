import React from 'react';

const Guidelines = () => {
  return (
    <section id="guidelines" style={{ padding: '4rem 2rem', backgroundColor: '#ffffff' }}>
      <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '2rem' }}>Guidelines & Registration</h2>
      
      <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Author Guidelines Card */}
        <div style={{ padding: '2rem', border: '1px solid #eee', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <h3 style={{ color: '#0056b3', marginBottom: '1rem' }}>Author Guidelines</h3>
          <ul style={{ paddingLeft: '1.2rem', lineHeight: '1.8' }}>
            <li>Strictly follow IEEE format for preparing the manuscripts of the research articles.</li>
            <li>Submit only the electronic copy of the paper in .doc or .docx format to <strong>icvdia27@gmail.com</strong>.</li>
            <li>The name of the presenting author should be marked with an asterisk (*).</li>
            <li>Extended versions of selected papers may be published in UGC approved/SCOPUS/Web of Science indexed journals.</li>
          </ul>
          
          {/* NEW: Abstract Template Download Button */}
          <a 
            href="/ICVDIA-27-Abstract-Template.docx" 
            download
            style={{ 
              display: 'inline-block',
              marginTop: '1.5rem',
              padding: '0.8rem 1.5rem', 
              backgroundColor: '#17a2b8', 
              color: 'white', 
              textDecoration: 'none', 
              fontWeight: 'bold', 
              borderRadius: '5px',
              transition: 'background-color 0.3s ease'
            }}
          >
            Download Abstract Template (.docx)
          </a>
        </div>

        {/* Registration Fees Card */}
        <div style={{ padding: '2rem', border: '1px solid #eee', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <h3 style={{ color: '#0056b3', marginBottom: '1rem' }}>Registration Fees</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <tbody>
              <tr style={{ borderBottom: '1px solid #eee' }}>
                <th style={{ padding: '0.75rem 0' }}>Student Delegate</th>
                <td style={{ padding: '0.75rem 0' }}>Rs. 8000</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #eee' }}>
                <th style={{ padding: '0.75rem 0' }}>Academic Institutions</th>
                <td style={{ padding: '0.75rem 0' }}>Rs. 10000</td>
              </tr>
              <tr>
                <th style={{ padding: '0.75rem 0' }}>Industry Delegate</th>
                <td style={{ padding: '0.75rem 0' }}>Rs. 12000</td>
              </tr>
            </tbody>
          </table>
          <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#666', lineHeight: '1.5' }}>
            <strong>Note:</strong> The registration fee can be paid online through SBI Collect or through Demand Draft. Registration after the last date will be accepted with a late fee of Rs. 1000. On-spot registration incurs an additional fee of Rs. 1200.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Guidelines;