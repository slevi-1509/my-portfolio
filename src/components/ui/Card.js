import React from 'react';
import './Card.css';

const Card = ({
  children,
  className = '',
  hoverable = false,
  padding = 'md'
}) => {
  const classes = `
    card
    card-padding-${padding}
    ${hoverable ? 'card-hoverable' : ''}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <div className={classes}>
      {children}
    </div>
  );
};

export default Card;
