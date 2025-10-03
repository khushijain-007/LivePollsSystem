import { io } from 'socket.io-client';

class SocketService {
  constructor() {
    this.socket = null;
    this.isConnected = false;
  }

  connect() {
    if (!this.socket) {
      this.socket = io('http://localhost:3000', {
        transports: ['websocket', 'polling']
      });

      this.socket.on('connect', () => {
        this.isConnected = true;
        console.log('Connected to server');
      });

      this.socket.on('disconnect', () => {
        this.isConnected = false;
        console.log('Disconnected from server');
      });

      this.socket.on('connect_error', (error) => {
        console.error('Connection error:', error);
        this.isConnected = false;
      });
    }
    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.isConnected = false;
    }
  }

  getSocket() {
    return this.socket;
  }

  isSocketConnected() {
    return this.isConnected && this.socket && this.socket.connected;
  }

  // Teacher methods
  joinAsTeacher() {
    if (this.socket) {
      this.socket.emit('teacher-join');
    }
  }

  createPoll(pollData) {
    if (this.socket) {
      this.socket.emit('create-poll', pollData);
    }
  }

  closePoll() {
    if (this.socket) {
      this.socket.emit('close-poll');
    }
  }

  removeStudent(studentId) {
    if (this.socket) {
      this.socket.emit('remove-student', studentId);
    }
  }

  // Student methods
  joinAsStudent(name) {
    if (this.socket) {
      this.socket.emit('student-join', { name });
    }
  }

  submitVote(option) {
    if (this.socket) {
      this.socket.emit('submit-vote', { option });
    }
  }

  // Chat methods
  sendMessage(message, senderName) {
    if (this.socket) {
      this.socket.emit('send-message', { message, senderName });
    }
  }

  // Event listeners
  onTeacherConnected(callback) {
    if (this.socket) {
      this.socket.on('teacher-connected', callback);
    }
  }

  onStudentJoined(callback) {
    if (this.socket) {
      this.socket.on('student-joined', callback);
    }
  }

  onStudentLeft(callback) {
    if (this.socket) {
      this.socket.on('student-left', callback);
    }
  }

  onPollCreated(callback) {
    if (this.socket) {
      this.socket.on('poll-created', callback);
    }
  }

  onCurrentPoll(callback) {
    if (this.socket) {
      this.socket.on('current-poll', callback);
    }
  }

  onVoteSubmitted(callback) {
    if (this.socket) {
      this.socket.on('vote-submitted', callback);
    }
  }

  onPollClosed(callback) {
    if (this.socket) {
      this.socket.on('poll-closed', callback);
    }
  }

  onStudentRemoved(callback) {
    if (this.socket) {
      this.socket.on('student-removed', callback);
    }
  }

  onNewMessage(callback) {
    if (this.socket) {
      this.socket.on('new-message', callback);
    }
  }

  // Remove all listeners
  removeAllListeners() {
    if (this.socket) {
      this.socket.removeAllListeners();
    }
  }
}

export default new SocketService();
