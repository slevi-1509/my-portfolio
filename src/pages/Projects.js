import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import Section from '../components/ui/Section';
import Card from '../components/ui/Card';
import { projects } from '../data/portfolioData';
import './Projects.css';

const Projects = () => {
  return (
    <div className="projects-page">
      <Section background="white" padding="lg">
        <div className="page-header">
          <h1 className="page-title">My Projects</h1>
          <p className="page-subtitle">A selection of projects I've worked on</p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <Card key={project.id} hoverable padding="none" className="project-card">
              <div className="project-image-container">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                />
                {project.featured && (
                  <span className="featured-badge">Featured</span>
                )}
              </div>

              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <FaGithub /> Code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  );
};

export default Projects;
