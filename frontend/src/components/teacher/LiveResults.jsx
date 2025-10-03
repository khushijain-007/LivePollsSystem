import { useSelector } from 'react-redux';
import './LiveResults.css';

const LiveResults = ({ poll, timeRemaining, onClosePoll }) => {
  const { pollResults, totalVotes } = useSelector(state => state.poll);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getPercentage = (votes) => {
    return totalVotes > 0 ? Math.round((votes / totalVotes) * 100) : 0;
  };

  return (
    <div className="live-results">
      <div className="results-header">
        <h2>{poll.question}</h2>
        <div className="poll-info">
          <div className="time-remaining">
            Time Remaining: {formatTime(timeRemaining)}
          </div>
          <div className="total-votes">
            Total Votes: {totalVotes}
          </div>
        </div>
      </div>

      <div className="results-content">
        <div className="results-list">
          {pollResults.map((result, index) => (
            <div key={index} className="result-item">
              <div className="result-header">
                <span className="option-text">{result.option}</span>
                <span className="vote-count">
                  {result.votes} votes ({getPercentage(result.votes)}%)
                </span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ width: `${getPercentage(result.votes)}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        <div className="results-actions">
          <button 
            className="close-poll-btn"
            onClick={onClosePoll}
          >
            Close Poll
          </button>
        </div>
      </div>
    </div>
  );
};

export default LiveResults;
