import React from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaArrowRight } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Section from '../components/ui/Section';
import { personalInfo } from '../data/portfolioData';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <Section background="white" padding="lg" className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <p className="hero-greeting">Hi, I'm</p>
            <h1 className="hero-title">{personalInfo.name}</h1>
            <h2 className="hero-subtitle">{personalInfo.title}</h2>
            <p className="hero-description">{personalInfo.bio}</p>

            <div className="hero-actions">
              <Link to="/projects">
                <Button variant="primary" size="lg">
                  View My Work <FaArrowRight />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg">
                  Contact Me
                </Button>
              </Link>
            </div>

            <div className="hero-social">
              <a
                href={`https://github.com/slevi-1509`}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                href={`https://www.linkedin.com/in/sagiv-levi/`}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>

          <div className="hero-image">
            <div className="hero-image-placeholder">
              <img
                src="../images/profile/profile-picture.png"
                alt={personalInfo.name}
                className="profile-image"
              />
            </div>
          </div>
        </div>
      </Section>

      <Section background="gray" padding="lg">
        <div className="featured-section">
          <h2 className="section-title">What I Do</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">💻</div>
              <h3 className="feature-title">Frontend Development</h3>
              <p className="feature-description">
                Building responsive and interactive user interfaces with React and modern web technologies.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚙️</div>
              <h3 className="feature-title">Backend Development</h3>
              <p className="feature-description">
                Creating robust server-side applications and APIs with Node.js and database management.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3 className="feature-title">Full Stack Solutions</h3>
              <p className="feature-description">
                Delivering end-to-end web applications from concept to deployment and maintenance.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Home;
