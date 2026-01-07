import React from 'react';

function EmptyState({ message }) {
  return (
    <div className="empty-state">
      <svg width="250" height="200" viewBox="0 0 250 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="125" cy="180" rx="100" ry="15" fill="#E8EAF6" opacity="0.5"/>
        <ellipse cx="125" cy="85" rx="95" ry="75" fill="#E8EAF6"/>
        <rect x="80" y="120" width="90" height="60" rx="5" fill="#5B5FC7"/>
        <circle cx="125" cy="60" r="25" fill="#FFC4A3"/>
        <path d="M100 60 Q100 45, 115 45 Q125 40, 135 45 Q150 45, 150 60" fill="#4A4DB5"/>
        <circle cx="115" cy="60" r="3" fill="#2C3E50"/>
        <circle cx="135" cy="60" r="3" fill="#2C3E50"/>
        <path d="M115 70 Q125 75, 135 70" stroke="#2C3E50" strokeWidth="2" fill="none"/>
        <rect x="70" y="115" width="110" height="12" rx="6" fill="#4A4DB5"/>
        <circle cx="100" cy="165" r="8" fill="#2C3E50"/>
        <circle cx="150" cy="165" r="8" fill="#2C3E50"/>
      </svg>
      <p className="empty-state-text">{message}</p>
    </div>
  );
}

export default EmptyState;
