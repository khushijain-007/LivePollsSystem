import { useState } from 'react';
import './NameModal.css';

const NameModal = ({ onSubmit }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onSubmit(name.trim());
    }
  };

  return (
    <div className="name-modal-overlay">
      <div className="name-modal">
        <div className="modal-header">
          <h2>Enter Your Name</h2>
          <p>Please enter a unique name to join the polling session</p>
        </div>
        
        <form onSubmit={handleSubmit} className="name-form">
          <div className="form-group">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
              maxLength={20}
              autoFocus
            />
          </div>
          
          <button type="submit" className="join-btn">
            Join Session
          </button>
        </form>
      </div>
    </div>
  );
};

export default NameModal;
