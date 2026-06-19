import React from 'react';
import './CardDisplay.css';

function CardDisplay({ cards, isLoading }) {
  return (
    <div className="cards-container">
      {cards.map((card, index) => (
        <div key={index} className="card fade-in">
          <div className="card-number">Card {index + 1}</div>
          <div className="card-content">
            <h3>Key Concept</h3>
            <p className="key-concept">{card.keyConcept}</p>
            <h3>Fun Fact</h3>
            <p className="fun-fact">{card.funFact}</p>
          </div>
        </div>
      ))}
      
      {isLoading && cards.length > 0 && (
        <div className="card loading-card">
          <div className="card-number">Card {cards.length + 1}</div>
          <div className="card-content">
            <div className="loading-skeleton"></div>
            <div className="loading-skeleton short"></div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CardDisplay;
