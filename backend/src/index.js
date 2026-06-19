import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { WebSocketServer } from 'ws';
import dotenv from 'dotenv';
import { generateLearningCards } from './utils/aiGenerator.js';

dotenv.config();

const app = express();
const PORT = process.env.BACKEND_PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Create HTTP server
const server = createServer(app);

// Create WebSocket server
const wss = new WebSocketServer({ server });

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// WebSocket connection handling
wss.on('connection', (ws) => {
  console.log('New WebSocket client connected');

  ws.on('message', async (message) => {
    try {
      const data = JSON.parse(message);
      const { topic } = data;

      if (!topic) {
        ws.send(JSON.stringify({ 
          type: 'error', 
          message: 'Topic is required' 
        }));
        return;
      }

      console.log(`Generating cards for topic: ${topic}`);

      // Start generation
      ws.send(JSON.stringify({ 
        type: 'status', 
        message: 'Generating learning cards...' 
      }));

      // Call AI generator with streaming
      const cards = await generateLearningCards(topic);

      // Send each card as it's generated
      cards.forEach((card, index) => {
        setTimeout(() => {
          ws.send(JSON.stringify({ 
            type: 'card', 
            data: card,
            index: index + 1
          }));
        }, index * 500);
      });

      // Send completion message
      setTimeout(() => {
        ws.send(JSON.stringify({ 
          type: 'complete', 
          message: 'All cards generated successfully' 
        }));
      }, cards.length * 500);

    } catch (error) {
      console.error('Error:', error);
      ws.send(JSON.stringify({ 
        type: 'error', 
        message: error.message || 'Failed to generate cards' 
      }));
    }
  });

  ws.on('close', () => {
    console.log('WebSocket client disconnected');
  });

  ws.on('error', (error) => {
    console.error('WebSocket error:', error);
  });
});

// Start server
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`WebSocket server ready at ws://localhost:${PORT}`);
});
