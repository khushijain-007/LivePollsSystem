import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import socketService from '../services/socketService';
import { setRole, setConnected, setLoading, setError } from '../store/slices/uiSlice';
import { setCurrentPoll, updatePollResults, closePoll, setTimeRemaining, setPollTimer, clearPollTimer } from '../store/slices/pollSlice';
import { setStudents, addStudent, removeStudent } from '../store/slices/studentSlice';
import { setMessages, addMessage, toggleChat } from '../store/slices/chatSlice';
import PollCreator from './teacher/PollCreator';
import LiveResults from './teacher/LiveResults';
import StudentList from './teacher/StudentList';
import PastPolls from './teacher/PastPolls';
import Chat from './Chat';
import './TeacherDashboard.css';

const TeacherDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isConnected } = useSelector(state => state.ui);
  const { currentPoll, pastPolls, isPollActive, timeRemaining } = useSelector(state => state.poll);
  const { students } = useSelector(state => state.student);
  const { isOpen: isChatOpen } = useSelector(state => state.chat);
  const [showPastPolls, setShowPastPolls] = useState(false);

  useEffect(() => {
    dispatch(setRole('teacher'));
    dispatch(setLoading(true));

    // Connect to socket
    const socket = socketService.connect();
    if (socket) {
      dispatch(setConnected(true));
      dispatch(setLoading(false));
      
      // Join as teacher
      socketService.joinAsTeacher();
    }

    // Set up event listeners
    socketService.onTeacherConnected((data) => {
      dispatch(setCurrentPoll(data.currentPoll));
      dispatch(setStudents(data.students));
      dispatch(setMessages(data.chatMessages));
    });

    socketService.onStudentJoined((student) => {
      dispatch(addStudent(student));
    });

    socketService.onStudentLeft((studentId) => {
      dispatch(removeStudent(studentId));
    });

    socketService.onPollCreated((poll) => {
      dispatch(setCurrentPoll(poll));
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

  const handleCreatePoll = (pollData) => {
    socketService.createPoll(pollData);
  };

  const handleClosePoll = () => {
    socketService.closePoll();
  };

  const handleRemoveStudent = (studentId) => {
    socketService.removeStudent(studentId);
  };

  const handleSendMessage = (message) => {
    socketService.sendMessage(message, 'Teacher');
  };

  if (!isConnected) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Connecting to server...</p>
      </div>
    );
  }

  return (
    <div className="teacher-dashboard">
      <header className="dashboard-header">
        <h1>Teacher Dashboard</h1>
        <div className="header-actions">
          <button 
            className="past-polls-btn"
            onClick={() => setShowPastPolls(!showPastPolls)}
          >
            Past Polls
          </button>
          <button 
            className="chat-btn"
            onClick={() => dispatch(toggleChat())}
          >
            Chat ({students.length})
          </button>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="main-content">
          {!isPollActive ? (
            <PollCreator onCreatePoll={handleCreatePoll} />
          ) : (
            <LiveResults 
              poll={currentPoll}
              timeRemaining={timeRemaining}
              onClosePoll={handleClosePoll}
            />
          )}
        </div>

        <div className="sidebar">
          <StudentList 
            students={students}
            onRemoveStudent={handleRemoveStudent}
          />
        </div>
      </div>

      {showPastPolls && (
        <PastPolls 
          polls={pastPolls}
          onClose={() => setShowPastPolls(false)}
        />
      )}

      {isChatOpen && (
        <Chat 
          onSendMessage={handleSendMessage}
          onClose={() => dispatch(toggleChat())}
        />
      )}
    </div>
  );
};

export default TeacherDashboard;
