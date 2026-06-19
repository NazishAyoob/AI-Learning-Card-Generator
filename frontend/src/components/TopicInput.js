import React, { useState } from 'react';
import './TopicInput.css';

function TopicInput({ onSubmit, disabled }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(input);
    setInput('');
  };

  return (
    <form className="topic-input-form" onSubmit={handleSubmit}>
      <div className="input-wrapper">
        <input
          type="text"
          placeholder="Enter a learning topic (e.g., Photosynthesis, Quantum Physics, Renaissance)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={disabled}
          className="topic-input"
        />
        <button type="submit" disabled={disabled} className="generate-btn">
          Generate Cards
        </button>
      </div>
    </form>
  );
}

export default TopicInput;
