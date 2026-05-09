import React from 'react';
import { motion } from 'framer-motion';
import './Credentials.css';

const Credentials = ({ credentials = [] }) => {
  if (!credentials || credentials.length === 0) return null;

  const cvs = credentials.filter(c => c.category === 'CV');
  const certificates = credentials.filter(c => c.category === 'Certificate');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="credentials" className="credentials">
      <div className="container">
        <div className="section-title">
          <span className="subtitle">— ACHIEVEMENTS —</span>
          <h2>My <span>Credentials</span></h2>
          <p>View or download my resume and course completion certificates.</p>
        </div>

        <motion.div 
          className="credentials-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {cvs.length > 0 && (
            <div className="credential-group">
              <h3>Resume / CV</h3>
              <div className="credential-cards">
                {cvs.map(cv => (
                  <motion.div key={cv.id} variants={itemVariants} className="credential-card glass-card">
                    <div className="cred-icon">📄</div>
                    <div className="cred-info">
                      <h4>{cv.title}</h4>
                      <a href={cv.fileUrl} target="_blank" rel="noopener noreferrer" className="btn-cred">View & Download</a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {certificates.length > 0 && (
            <div className="credential-group">
              <h3>Certifications</h3>
              <div className="credential-cards">
                {certificates.map(cert => (
                  <motion.div key={cert.id} variants={itemVariants} className="credential-card glass-card">
                    <div className="cred-icon">🎓</div>
                    <div className="cred-info">
                      <h4>{cert.title}</h4>
                      <a href={cert.fileUrl} target="_blank" rel="noopener noreferrer" className="btn-cred btn-outline">View Certificate</a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Credentials;
