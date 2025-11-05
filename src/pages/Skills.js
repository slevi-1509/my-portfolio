import React from 'react';
import Section from '../components/ui/Section';
import Card from '../components/ui/Card';
import { skills } from '../data/portfolioData';
import './Skills.css';

const Skills = () => {
  return (
    <div className="skills-page">
      <Section background="white" padding="lg">
        <div className="page-header">
          <h1 className="page-title">Skills & Technologies</h1>
          <p className="page-subtitle">My technical expertise and proficiency levels</p>
        </div>

        <div className="skills-container">
          {Object.entries(skills).map(([category, skillList]) => (
            <Card key={category} padding="lg" className="skills-category">
              <h2 className="category-title">{category}</h2>
              <div className="skills-list">
                {skillList.map((skill, index) => (
                  <div key={index} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-progress"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section background="gray" padding="lg">
        <div className="additional-info">
          <h2 className="section-heading">Always Learning</h2>
          <p className="info-text">
            I'm constantly expanding my skillset and staying up-to-date with the latest
            technologies and industry best practices. Currently exploring new frameworks,
            cloud technologies, and improving my system design skills.
          </p>
        </div>
      </Section>
    </div>
  );
};

export default Skills;
