import React from 'react';

const Footer = () => {
  return (
    <footer style={{ 
      backgroundColor: '#007bff', 
      color: '#ffffff', 
      padding: '20px', 
      textAlign: 'center',
      marginTop: 'auto' // Helps push it to the bottom
    }}>
      <div>
        <h3 style={{ color: '#ffffff', margin: '0 0 10px 0'}}>About JobWave</h3>
        <p style={{ color: '#ffffff' }}>JobWave is your premier platform for connecting top talent with industry-leading companies.</p>
        
        <h3 style={{ color: '#ffffff', margin: '0 0 10px 0'}}>Contact Us</h3>
        <p style={{ color: '#ffffff' }}>Email: support@jobwave.com | Phone: +1 (555) 123-4567</p>
      </div>
      
      <p style={{ marginTop: '20px', fontSize: '0.8em', color: '#ffffff' }}>&copy; 2026 JobWave. All rights reserved.</p>
    </footer>
  );
};

export default Footer;