import { useState } from 'react';
import './PastPolls.css';

const PastPolls = ({ polls, onClose }) => {
  const [selectedPoll, setSelectedPoll] = useState(null);

  const getPercentage = (votes, total) => {
    return total > 0 ? Math.round((votes / total) * 100) : 0;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="past-polls-overlay">
      <div className="past-polls-modal">
        <div className="modal-header">
          <h2>Past Poll Results</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="modal-content">
          {polls.length === 0 ? (
            <p className="no-polls">No past polls available</p>
          ) : (
            <div className="polls-list">
              {polls.map(poll => {
                const totalVotes = poll.results.reduce((sum, result) => sum + result.votes, 0);
                return (
                  <div 
                    key={poll.id} 
                    className={`poll-item ${selectedPoll?.id === poll.id ? 'selected' : ''}`}
                    onClick={() => setSelectedPoll(selectedPoll?.id === poll.id ? null : poll)}
                  >
                    <div className="poll-header">
                      <h3>{poll.question}</h3>
                      <span className="poll-date">
                        {formatDate(poll.createdAt)}
                      </span>
                    </div>
                    <div className="poll-summary">
                      <span>Total Votes: {totalVotes}</span>
                      <span>Duration: {poll.timeLimit}s</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          
          {selectedPoll && (
            <div className="poll-details">
              <h3>{selectedPoll.question}</h3>
              <div className="results-list">
                {selectedPoll.results.map((result, index) => {
                  const totalVotes = selectedPoll.results.reduce((sum, r) => sum + r.votes, 0);
                  return (
                    <div key={index} className="result-item">
                      <div className="result-header">
                        <span className="option-text">{result.option}</span>
                        <span className="vote-count">
                          {result.votes} votes ({getPercentage(result.votes, totalVotes)}%)
                        </span>
                      </div>
                      <div className="progress-bar">
                        <div 
                          className="progress-fill"
                          style={{ width: `${getPercentage(result.votes, totalVotes)}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PastPolls;
