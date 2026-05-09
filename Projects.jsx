import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Projects.css';

const Projects = ({ projects = [] }) => {
  const [filter, setFilter] = useState('All');
  
  const categories = ['All', ...new Set(projects.map(p => p.category))];
  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-title">
          <span className="subtitle">— MY WORK —</span>
          <h2>Featured <span>Projects</span></h2>
          <p>A selection of projects that demonstrate my skills and passion.</p>
        </div>

        <div className="projects-filter">
          {categories.map(cat => (
            <button 
              key={cat}
              className={filter === cat ? 'active' : ''}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence>
            {filteredProjects.map(project => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={project.id} 
                className="project-card glass-card"
              >
                <div className="project-img">
                  <img src={project.imageUrl || "https://via.placeholder.com/600x400"} alt={project.title} />
                </div>
                <div className="project-info">
                  <div className="project-tags">
                    {project.tags.split(',').map(tag => <span key={tag}>{tag}</span>)}
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <a href={project.liveDemoUrl} target="_blank" rel="noreferrer" className="live-demo">Live Demo →</a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
