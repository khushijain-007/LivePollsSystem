# Live Polling System

A real-time polling application built with React frontend and Node.js backend using Socket.IO for live updates.

## Features

### Teacher Features
- ✅ Create polls with multiple options
- ✅ Set configurable time limits (30s, 1min, 2min, 5min)
- ✅ View live results in real-time
- ✅ Restrict creating new polls until current one is closed
- ✅ Remove students from the session
- ✅ View past poll results
- ✅ Chat with students

### Student Features
- ✅ Enter unique name on first visit
- ✅ Submit answers within time limit
- ✅ View live results after voting
- ✅ Chat with teacher and other students

### Real-time Features
- ✅ Socket.IO integration for instant updates
- ✅ Live vote counting
- ✅ Real-time chat
- ✅ Automatic poll closing with timer

## Quick Start

### 1. Install Dependencies

**Backend:**
```bash
cd livePollingSystem/backend
npm install
```

**Frontend:**
```bash
cd livePollingSystem/frontend
npm install
```

### 2. Start the Application

**Terminal 1 - Backend:**
```bash
cd livePollingSystem/backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd livePollingSystem/frontend
npm run dev
```

### 3. Access the Application

- Open your browser and go to `http://localhost:5173`
- Choose your role (Teacher or Student)
- Start polling!

## Usage

### For Teachers:
1. Click "Teacher" to access the teacher dashboard
2. Create a new poll with your question and options
3. Set the time limit (30s to 5 minutes)
4. Watch live results as students vote
5. Close the poll manually or let it auto-close
6. View past poll results
7. Manage connected students
8. Chat with students

### For Students:
1. Click "Student" to access the student dashboard
2. Enter your unique name
3. Wait for the teacher to start a poll
4. Vote on the active poll within the time limit
5. View live results
6. Chat with teacher and other students

## Technical Implementation

### Frontend (React + Redux)
- **State Management**: Redux Toolkit for centralized state
- **Routing**: React Router for navigation
- **Real-time**: Socket.IO client for live updates
- **UI/UX**: Responsive design with modern CSS
- **Components**: Modular component architecture

### Backend (Node.js + Socket.IO)
- **Server**: Express.js with Socket.IO
- **Real-time**: WebSocket connections for live updates
- **Data**: In-memory storage for polls and students
- **CORS**: Enabled for cross-origin requests

### Key Features Implemented:
- ✅ Role-based access (Teacher/Student)
- ✅ Real-time polling with Socket.IO
- ✅ Configurable time limits
- ✅ Live vote counting and results
- ✅ Student management (add/remove)
- ✅ Chat functionality
- ✅ Past poll results storage
- ✅ Responsive design
- ✅ Error handling and loading states

## Project Structure

```
livePollingSystem/
├── backend/
│   ├── index.js          # Main server file
│   └── package.json       # Backend dependencies
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── store/         # Redux store and slices
│   │   ├── services/      # Socket.IO service
│   │   └── App.jsx        # Main app component
│   └── package.json       # Frontend dependencies
└── README.md
```

## Testing the Application

1. **Start both servers** (backend on port 3000, frontend on port 5173)
2. **Open multiple browser tabs/windows**
3. **Test Teacher Flow:**
   - Open one tab as Teacher
   - Create a poll with multiple options
   - Set a time limit
   - Watch live results
4. **Test Student Flow:**
   - Open another tab as Student
   - Enter a unique name
   - Vote on the active poll
   - View live results
5. **Test Real-time Features:**
   - Vote from multiple student tabs
   - Watch results update in real-time
   - Test chat functionality
   - Test poll auto-closing

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Troubleshooting

- **Connection Issues**: Ensure backend is running on port 3000
- **CORS Errors**: Check that backend CORS is properly configured
- **Socket Errors**: Verify Socket.IO client/server versions match
- **Build Issues**: Run `npm install` in both frontend and backend directories