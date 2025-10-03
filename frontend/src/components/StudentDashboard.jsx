import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import socketService from '../services/socketService';
import { setRole, setConnected, setLoading, setShowNameModal } from '../store/slices/uiSlice';
import { setCurrentPoll, updatePollResults, closePoll, setTimeRemaining, setPollTimer, clearPollTimer } from '../store/slices/pollSlice';
import { setCurrentStudent, setVote, resetVote } from '../store/slices/studentSlice';
import { setMessages, addMessage, toggleChat } from '../store/slices/chatSlice';
import NameModal from './student/NameModal';
import PollDisplay from './student/PollDisplay';
import ResultsDisplay from './student/ResultsDisplay';
import Chat from './Chat';
import './StudentDashboard.css';

const StudentDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isConnected, showNameModal } = useSelector(state => state.ui);
  const { currentPoll, isPollActive, timeRemaining } = useSelector(state => state.poll);
  const { currentStudent, hasVoted, vote } = useSelector(state => state.student);
  const { isOpen: isChatOpen } = useSelector(state => state.chat);

  useEffect(() => {
    dispatch(setRole('student'));
    dispatch(setLoading(true));

    // Connect to socket
    const socket = socketService.connect();
    if (socket) {
      dispatch(setConnected(true));
      dispatch(setLoading(false));
      
      // Show name modal for new students
      dispatch(setShowNameModal(true));
    }

    // Set up event listeners
    socketService.onCurrentPoll((poll) => {
      dispatch(setCurrentPoll(poll));
      if (poll && !poll.isClosed) {
        startPollTimer(poll.timeLimit);
      }
    });

    socketService.onPollCreated((poll) => {
      dispatch(setCurrentPoll(poll));
      dispatch(resetVote());
      startPollTimer(poll.timeLimit);
    });

    socketService.onVoteSubmitted((data) => {
      dispatch(updatePollResults(data));
    });

    socketService.onPollClosed((data) => {
      dispatch(closePoll(data));
      dispatch(clearPollTimer());
    });

    socketService.onNewMessage((message) => {
      dispatch(addMessage(message));
    });

    return () => {
      socketService.removeAllListeners();
      dispatch(clearPollTimer());
    };
  }, [dispatch]);

  const startPollTimer = (timeLimit) => {
    let timeLeft = timeLimit;
    dispatch(setTimeRemaining(timeLeft));

    const timer = setInterval(() => {
      timeLeft--;
      dispatch(setTimeRemaining(timeLeft));
      
      if (timeLeft <= 0) {
        clearInterval(timer);
        dispatch(clearPollTimer());
      }
    }, 1000);

    dispatch(setPollTimer(timer));
  };

  const handleNameSubmit = (name) => {
    socketService.joinAsStudent(name);
    dispatch(setCurrentStudent({ name, id: Date.now().toString() }));
    dispatch(setShowNameModal(false));
  };

  const handleVote = (option) => {
    socketService.submitVote(option);
    dispatch(setVote(option));
  };

  const handleSendMessage = (message) => {
    socketService.sendMessage(message, currentStudent?.name || 'Student');
  };

  if (!isConnected) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Connecting to server...</p>
      </div>
    );
  }

  if (showNameModal) {
    return <NameModal onSubmit={handleNameSubmit} />;
  }

  return (
    <div className="student-dashboard">
      <header className="dashboard-header">
        <h1>Student Dashboard</h1>
        <div className="header-actions">
          <span className="student-name">Welcome, {currentStudent?.name}</span>
          <button 
            className="chat-btn"
            onClick={() => dispatch(toggleChat())}
          >
            Chat
          </button>
        </div>
      </header>

      <div className="dashboard-content">
        {isPollActive && currentPoll ? (
          <PollDisplay 
            poll={currentPoll}
            timeRemaining={timeRemaining}
            hasVoted={hasVoted}
            vote={vote}
            onVote={handleVote}
          />
        ) : (
          <ResultsDisplay 
            poll={currentPoll}
            hasVoted={hasVoted}
            vote={vote}
          />
        )}
      </div>

      {isChatOpen && (
        <Chat 
          onSendMessage={handleSendMessage}
          onClose={() => dispatch(toggleChat())}
        />
      )}
    </div>
  );
};

export default StudentDashboard;
