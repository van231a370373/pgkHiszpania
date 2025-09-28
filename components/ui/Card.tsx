import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div className={`bg-white/90 backdrop-blur-sm rounded-2xl border border-pgk-gold/20 shadow-premium ${className}`}>
      {children}
    </div>
  );
};

export default Card;
