import { useSelector } from 'react-redux';
import './PollDisplay.css';

const PollDisplay = ({ poll, timeRemaining, hasVoted, vote, onVote }) => {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="poll-display">
      <div className="poll-header">
        <h2>{poll.question}</h2>
        <div className="poll-timer">
          Time Remaining: {formatTime(timeRemaining)}
        </div>
      </div>

      <div className="poll-content">
        {hasVoted ? (
          <div className="vote-confirmation">
            <div className="confirmation-icon">✓</div>
            <h3>Vote Submitted!</h3>
            <p>You voted for: <strong>{vote}</strong></p>
            <p>Results will be shown when the poll closes.</p>
          </div>
        ) : (
          <div className="poll-options">
            <h3>Select your answer:</h3>
            <div className="options-list">
              {poll.options.map((option, index) => (
                <button
                  key={index}
                  className="option-button"
                  onClick={() => onVote(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PollDisplay;
