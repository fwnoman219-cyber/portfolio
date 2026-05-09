import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Skills.css';

const Skills = ({ skills = [] }) => {
  const [filter, setFilter] = useState('All');

  const filteredSkills = filter === 'All' 
    ? skills 
    : skills.filter(s => s.category === filter);

  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="section-title">
          <span className="subtitle">— WHAT I KNOW —</span>
          <h2>Skills & <span>Technologies</span></h2>
          <p>A snapshot of the tools and technologies I work with regularly.</p>
        </div>

        <div className="skills-filter">
          {['All', 'Frontend', 'Backend'].map(cat => (
            <button 
              key={cat}
              className={filter === cat ? 'active' : ''}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="skills-grid">
          <AnimatePresence>
            {filteredSkills.map(skill => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                key={skill.id} 
                className="skill-card glass-card"
              >
                <div className="skill-icon">
                  <img 
                    src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${
                      skill.name.toLowerCase().replace(/ /g, '').replace(/\.js/g, '')
                    }/${
                      skill.name.toLowerCase().replace(/ /g, '').replace(/\.js/g, '')
                    }-original.svg`} 
                    alt={skill.name} 
                    onError={(e) => { 
                      const cleaned = skill.name.toLowerCase().replace(/ /g, '').replace(/\.js/g, '');
                      // Try -plain version if -original fails
                      if (!e.target.src.includes('-plain')) {
                        e.target.src = `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${cleaned}/${cleaned}-plain.svg`;
                      } else {
                        e.target.src = 'https://placehold.co/60x60/00a3ff/fff?text=' + skill.name.charAt(0);
                      }
                    }}
                  />
                </div>
                <h3>{skill.name}</h3>
                
                {/* Skill Percentage Bar */}
                <div className="skill-progress-bg">
                  <motion.div 
                    className="skill-progress-fill"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage || 0}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    viewport={{ once: true }}
                  />
                </div>
                <span className="skill-percentage-text">{skill.percentage || 0}%</span>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
