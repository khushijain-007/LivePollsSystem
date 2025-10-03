const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// Store for polls and students
let polls = [];
let students = [];
let currentPoll = null;
let chatMessages = [];

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Handle teacher connection
  socket.on('teacher-join', () => {
    socket.join('teachers');
    socket.emit('teacher-connected', {
      polls,
      currentPoll,
      students,
      chatMessages
    });
  });

  // Handle student connection
  socket.on('student-join', (data) => {
    const { name } = data;
    const student = {
      id: socket.id,
      name,
      hasVoted: false,
      vote: null,
      joinTime: new Date()
    };
    
    students.push(student);
    socket.join('students');
    socket.join('all');
    
    // Notify teacher of new student
    io.to('teachers').emit('student-joined', student);
    
    // Send current poll to student if active
    if (currentPoll && !currentPoll.isClosed) {
      socket.emit('current-poll', currentPoll);
    }
  });

  // Handle poll creation
  socket.on('create-poll', (pollData) => {
    if (socket.rooms.has('teachers')) {
      const poll = {
        id: Date.now().toString(),
        question: pollData.question,
        options: pollData.options,
        timeLimit: pollData.timeLimit || 60,
        createdAt: new Date(),
        isActive: true,
        isClosed: false,
        results: pollData.options.map(option => ({ option, votes: 0 }))
      };
      
      currentPoll = poll;
      polls.push(poll);
      
      // Reset student votes
      students.forEach(student => {
        student.hasVoted = false;
        student.vote = null;
      });
      
      // Broadcast to all clients
      io.emit('poll-created', poll);
      
      // Set timer to close poll
      setTimeout(() => {
        if (currentPoll && currentPoll.id === poll.id) {
          closePoll(poll.id);
        }
      }, poll.timeLimit * 1000);
    }
  });

  // Handle vote submission
  socket.on('submit-vote', (voteData) => {
    const student = students.find(s => s.id === socket.id);
    if (student && currentPoll && !currentPoll.isClosed && !student.hasVoted) {
      student.hasVoted = true;
      student.vote = voteData.option;
      
      // Update poll results
      const result = currentPoll.results.find(r => r.option === voteData.option);
      if (result) {
        result.votes++;
      }
      
      // Broadcast updated results
      io.emit('vote-submitted', {
        pollId: currentPoll.id,
        results: currentPoll.results,
        totalVotes: students.filter(s => s.hasVoted).length
      });
    }
  });

  // Handle closing poll
  socket.on('close-poll', () => {
    if (socket.rooms.has('teachers') && currentPoll) {
      closePoll(currentPoll.id);
    }
  });

  // Handle removing student
  socket.on('remove-student', (studentId) => {
    if (socket.rooms.has('teachers')) {
      const studentIndex = students.findIndex(s => s.id === studentId);
      if (studentIndex !== -1) {
        const student = students[studentIndex];
        students.splice(studentIndex, 1);
        
        // If student had voted, update results
        if (student.hasVoted && currentPoll && !currentPoll.isClosed) {
          const result = currentPoll.results.find(r => r.option === student.vote);
          if (result && result.votes > 0) {
            result.votes--;
          }
        }
        
        // Notify all clients
        io.emit('student-removed', studentId);
        if (currentPoll && !currentPoll.isClosed) {
          io.emit('vote-submitted', {
            pollId: currentPoll.id,
            results: currentPoll.results,
            totalVotes: students.filter(s => s.hasVoted).length
          });
        }
      }
    }
  });

  // Handle chat messages
  socket.on('send-message', (messageData) => {
    const message = {
      id: Date.now().toString(),
      senderId: socket.id,
      senderName: messageData.senderName,
      message: messageData.message,
      timestamp: new Date(),
      isTeacher: socket.rooms.has('teachers')
    };
    
    chatMessages.push(message);
    io.emit('new-message', message);
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    
    // Remove student if they disconnect
    const studentIndex = students.findIndex(s => s.id === socket.id);
    if (studentIndex !== -1) {
      const student = students[studentIndex];
      students.splice(studentIndex, 1);
      
      // If student had voted, update results
      if (student.hasVoted && currentPoll && !currentPoll.isClosed) {
        const result = currentPoll.results.find(r => r.option === student.vote);
        if (result && result.votes > 0) {
          result.votes--;
        }
        
        // Broadcast updated results
        io.emit('vote-submitted', {
          pollId: currentPoll.id,
          results: currentPoll.results,
          totalVotes: students.filter(s => s.hasVoted).length
        });
      }
      
      // Notify teacher
      io.to('teachers').emit('student-left', socket.id);
    }
  });
});

function closePoll(pollId) {
  if (currentPoll && currentPoll.id === pollId) {
    currentPoll.isActive = false;
    currentPoll.isClosed = true;
    currentPoll.closedAt = new Date();
    
    io.emit('poll-closed', {
      pollId,
      results: currentPoll.results,
      totalVotes: students.filter(s => s.hasVoted).length
    });
  }
}

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
