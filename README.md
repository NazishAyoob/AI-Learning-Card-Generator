# AI Learning Card Generator

A web application that generates personalized learning cards using AI (OpenAI). Users enter a learning topic, and the system creates 3 educational cards with key concepts and fun facts using streaming WebSocket technology.

## Project Features

- **Frontend**: React application with real-time card generation UI
- **Backend**: Node.js/Express server with WebSocket support
- **AI Integration**: OpenAI API for intelligent card generation
- **Real-time Streaming**: WebSocket connection for live card updates
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Tech Stack

**Frontend:**

- React 18
- WebSocket for real-time communication
- CSS3 for styling and animations

**Backend:**

- Node.js
- Express.js
- WebSocket (ws library)
- OpenAI API

## Project Structure

```
ai-learning-card-generator/
├── backend/
│   ├── src/
│   │   ├── index.js           # Main server file
│   │   └── utils/
│   │       └── aiGenerator.js # AI card generation logic
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TopicInput.js  # Input component
│   │   │   └── CardDisplay.js # Card display component
│   │   ├── hooks/
│   │   │   └── useWebSocket.js # WebSocket hook
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   └── .env.example
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- OpenAI API key

### Backend Setup

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file from `.env.example`:

   ```bash
   cp .env.example .env
   ```

4. Add your OpenAI API key to `.env`:

   ```
   OPENAI_API_KEY=your_api_key_here
   BACKEND_PORT=5000
   FRONTEND_URL=http://localhost:3000
   ```

5. Start the backend server:
   ```bash
   npm run dev
   ```
   The backend will run at `http://localhost:5000`

### Frontend Setup

1. In a new terminal, navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file from `.env.example`:

   ```bash
   cp .env.example .env
   ```

4. Start the frontend development server:
   ```bash
   npm start
   ```
   The frontend will open at `http://localhost:3000`

## How to Use

1. **Enter a Topic**: Type a learning topic in the input field (e.g., "Photosynthesis", "Quantum Physics")
2. **Generate Cards**: Click "Generate Cards"
3. **View Results**: Watch as learning cards are generated and streamed in real-time
4. **Success Scenario**: All 3 cards display successfully
5. **Error Handling**: Clear error messages if generation fails

## Success & Failure Modes

### Success Mode

- All 3 cards are generated and displayed
- Completion message is shown
- Cards have smooth animations

### Failure Mode

- Card 1: Generates successfully
- Card 2: Generates successfully
- Card 3: Fails with error message
- Error is clearly communicated to the user
- User can retry with a new topic

## API Specifications

### WebSocket Messages

**Client → Server:**

```json
{
  "topic": "Photosynthesis"
}
```

**Server → Client:**

```json
{
  "type": "status",
  "message": "Generating learning cards..."
}
```

```json
{
  "type": "card",
  "data": {
    "keyConcept": "...",
    "funFact": "..."
  },
  "index": 1
}
```

```json
{
  "type": "complete",
  "message": "All cards generated successfully"
}
```

```json
{
  "type": "error",
  "message": "Error description"
}
```

## Evaluation Criteria

- ✅ Clean and readable code
- ✅ Proper WebSocket implementation
- ✅ Error handling and recovery
- ✅ User experience and UI clarity
- ✅ Responsive design
- ✅ Well-documented code

## Bonus Features (Optional)

- Dark mode toggle
- Card metadata with improved error indicators
- Animation enhancements
- Typing indicators during generation

## Video Demo

A 5-minute Loom video demonstrating:

1. Project setup and introduction
2. Feature walkthrough
3. Success and failure scenarios
4. Code explanation

## License

ISC

## Support

For issues or questions, please check the README and ensure:

- Backend server is running on port 5000
- Frontend is running on port 3000
- OpenAI API key is valid
- Both services can communicate via WebSocket
