import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaBriefcase } from 'react-icons/fa';
import './Experience.css';

const Experience = ({ experiences = [] }) => {
  const workExp = experiences.filter(e => e.type === 'Work');
  const eduExp = experiences.filter(e => e.type === 'Education');

  return (
    <section id="experience" className="experience">
      <div className="container">
        <div className="section-title">
          <span className="subtitle">— MY JOURNEY —</span>
          <h2>Experience & <span>Education</span></h2>
        </div>

        <div className="experience-grid">
          <div className="timeline-col">
            <h3 className="col-title"><FaBriefcase /> Work Experience</h3>
            <div className="timeline">
              {workExp.map((exp, idx) => (
                <div key={idx} className="timeline-item">
                  <div className="dot"></div>
                  <div className="timeline-content glass-card">
                    <span className="date">{exp.dateRange}</span>
                    <h4>{exp.title}</h4>
                    <h5>{exp.organization}</h5>
                    <p>{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="timeline-col">
            <h3 className="col-title"><FaGraduationCap /> Education</h3>
            <div className="timeline">
              {eduExp.map((exp, idx) => (
                <div key={idx} className="timeline-item">
                  <div className="dot"></div>
                  <div className="timeline-content glass-card">
                    <span className="date">{exp.dateRange}</span>
                    <h4>{exp.title}</h4>
                    <h5>{exp.organization}</h5>
                    {exp.grade && <p className="grade">Grade: {exp.grade}</p>}
                    <p>{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
