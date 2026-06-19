import React, { useState } from 'react';
import { useWebSocket } from './hooks/useWebSocket';
import CardDisplay from './components/CardDisplay';
import TopicInput from './components/TopicInput';
import './App.css';

function App() {
  const [cards, setCards] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [topic, setTopic] = useState('');
  const { sendMessage, isConnected } = useWebSocket({
    onMessage: (data) => {
      if (data.type === 'card') {
        setCards(prev => [...prev, data.data]);
      } else if (data.type === 'status') {
        setIsLoading(true);
        setError(null);
      } else if (data.type === 'complete') {
        setIsLoading(false);
      } else if (data.type === 'error') {
        setError(data.message);
        setIsLoading(false);
      }
    }
  });

  const handleGenerateCards = (inputTopic) => {
    if (!inputTopic.trim()) {
      setError('Please enter a topic');
      return;
    }

    if (!isConnected) {
      setError('Not connected to server. Please try again.');
      return;
    }

    setTopic(inputTopic);
    setCards([]);
    setError(null);
    setIsLoading(true);

    sendMessage({ topic: inputTopic });
  };

  return (
    <div className="App">
      <div className="container">
        <h1>AI Learning Card Generator</h1>
        <p className="subtitle">Generate learning cards powered by AI</p>
        
        <TopicInput onSubmit={handleGenerateCards} disabled={isLoading} />

        {error && <div className="error-message">{error}</div>}

        {isLoading && cards.length === 0 && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Generating your learning cards...</p>
          </div>
        )}

        <CardDisplay cards={cards} isLoading={isLoading} />

        {!isConnected && (
          <div className="connection-status">
            Connecting to server...
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
