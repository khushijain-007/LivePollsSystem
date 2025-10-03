import { useSelector } from 'react-redux';
import './ResultsDisplay.css';

const ResultsDisplay = ({ poll, hasVoted, vote }) => {
  const { pollResults, totalVotes } = useSelector(state => state.poll);

  const getPercentage = (votes) => {
    return totalVotes > 0 ? Math.round((votes / totalVotes) * 100) : 0;
  };

  if (!poll) {
    return (
      <div className="results-display">
        <div className="no-poll">
          <h2>No Active Poll</h2>
          <p>Waiting for the teacher to start a new poll...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="results-display">
      <div className="results-header">
        <h2>{poll.question}</h2>
        <div className="poll-info">
          <span>Total Votes: {totalVotes}</span>
          {hasVoted && (
            <span className="your-vote">Your vote: {vote}</span>
          )}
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

        {poll.isClosed && (
          <div className="poll-closed">
            <p>This poll has been closed by the teacher.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultsDisplay;
