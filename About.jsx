import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = ({ profile }) => {
  return (
    <section id="about" className="about">
      <div className="container">
        <motion.div 
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 50 }}
          viewport={{ once: true }}
          className="section-title"
        >
          <span className="subtitle">— ABOUT ME —</span>
          <h2>Crafting Digital <br /><span>Experiences</span></h2>
        </motion.div>

        <div className="about-content">
          <p className="highlight-text">{profile?.subTitle}</p>
          <div className="about-text">
            <p>{profile?.bio}</p>
            <p>I thrive at the intersection of logic and creativity. Whether I am optimizing a financial outcome or a backend API, my focus remains the same: delivering high-quality, actionable results.</p>
          </div>
          <a href="#contact" className="btn-primary">Contact Me</a>
        </div>
      </div>
    </section>
  );
};

export default About;
