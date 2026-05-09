import React from 'react';
import './Footer.css';

const Footer = ({ profile }) => {
  return (
    <footer className="footer glass-card">
      <div className="container footer-content">
        <div className="footer-logo">
          Noman's <span>Portfolio</span>
        </div>
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="copyright">
          © {new Date().getFullYear()} {profile?.name || "Talha Ahmed"}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
