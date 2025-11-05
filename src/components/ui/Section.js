import React from 'react';
import './Section.css';

const Section = ({
  children,
  className = '',
  background = 'white',
  padding = 'lg',
  id
}) => {
  const classes = `
    section
    section-bg-${background}
    section-padding-${padding}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <section id={id} className={classes}>
      <div className="section-container">
        {children}
      </div>
    </section>
  );
};

export default Section;
