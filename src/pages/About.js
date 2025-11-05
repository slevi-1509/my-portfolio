import React from 'react';
import Section from '../components/ui/Section';
import Card from '../components/ui/Card';
import { aboutContent } from '../data/portfolioData';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <Section background="white" padding="lg">
        <div className="page-header">
          <h1 className="page-title">About Me</h1>
          <p className="page-subtitle">Get to know more about my background and expertise</p>
        </div>

        <div className="about-content">
          <div className="about-intro">
            <h2 className="section-heading">Introduction</h2>
            <p className="intro-text">{aboutContent.introduction}</p>
          </div>

          <div className="about-image">
            <img
              src="https://via.placeholder.com/500x500?text=About+Image"
              alt="About"
              className="about-photo"
            />
          </div>
        </div>
      </Section>

      <Section background="gray" padding="lg">
        <h2 className="section-heading">Areas of Expertise</h2>
        <div className="expertise-grid">
          {aboutContent.expertise.map((item, index) => (
            <Card key={index} hoverable padding="lg">
              <h3 className="expertise-title">{item.title}</h3>
              <p className="expertise-description">{item.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section background="white" padding="lg">
        <h2 className="section-heading">Education</h2>
        <div className="education-list">
          {aboutContent.education.map((edu, index) => (
            <Card key={index} padding="lg" className="education-card">
              <div className="education-header">
                <h3 className="education-degree">{edu.degree}</h3>
                <span className="education-year">{edu.year}</span>
              </div>
              <p className="education-institution">{edu.institution}</p>
              <p className="education-description">{edu.description}</p>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  );
};

export default About;
