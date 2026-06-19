# Copilot Instructions

This is a full-stack AI Learning Card Generator project.

## Project Overview
- **Frontend**: React application at `./frontend`
- **Backend**: Node.js Express server at `./backend`
- **Communication**: WebSocket for real-time card streaming
- **AI Provider**: OpenAI API

## Key Directories
- `./backend/src/` - Server code
- `./frontend/src/components/` - React components
- `./frontend/src/hooks/` - Custom React hooks

## Development Commands

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm start
```

## Environment Variables

### Backend (.env)
```
OPENAI_API_KEY=your_key_here
BACKEND_PORT=5000
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env)
```
REACT_APP_BACKEND_URL=ws://localhost:5000
```

## Important Notes
- Ensure both services are running for the application to work
- Backend must be started before Frontend
- WebSocket connection requires both services to be accessible
- Use the `.env.example` files as templates
