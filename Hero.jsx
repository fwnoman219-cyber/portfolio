import React from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaWhatsapp, FaGithub } from 'react-icons/fa';
import './Hero.css';

const Hero = ({ profile }) => {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-content"
        >
          <span className="badge">Available for opportunities</span>
          <h1>Hi, I'm <br /><span>{profile?.name || "Noman Rahman"}</span></h1>
          <p className="typewriter">{profile?.title || "Full Stack Developer"}</p>
          <p className="hero-bio">{profile?.bio}</p>
          <div className="hero-btns">
            <a href="#projects" className="btn-primary flex">View My Work</a>
            <a href="#contact" className="btn-secondary">Get In Touch</a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="hero-image-container"
        >
          <div className="orbital-rings">
            <div className="ring ring-1"></div>
            <div className="ring ring-2"></div>
            <div className="dot"></div>
          </div>
          <div className="profile-img-box">
            <img src={profile?.imageUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop"} alt="Profile" />
          </div>
          <div className="social-floating">
            <a href={profile?.linkedInUrl} className="social-icon linkedin" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
            <a href={profile?.whatsAppUrl} className="social-icon whatsapp" target="_blank" rel="noopener noreferrer"><FaWhatsapp /></a>
            <a href={profile?.githubUrl} className="social-icon github" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
