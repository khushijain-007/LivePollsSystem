import { useNavigate } from 'react-router-dom';
import './RoleSelection.css';

const RoleSelection = () => {
  const navigate = useNavigate();

  const handleRoleSelection = (role) => {
    if (role === 'teacher') {
      navigate('/teacher');
    } else {
      navigate('/student');
    }
  };

  return (
    <div className="role-selection">
      <div className="role-container">
        <h1 className="title">Live Polling System</h1>
        <p className="subtitle">Choose your role to continue</p>
        
        <div className="role-buttons">
          <button 
            className="role-button teacher-button"
            onClick={() => handleRoleSelection('teacher')}
          >
            <div className="role-icon">👨‍🏫</div>
            <h2>Teacher</h2>
            <p>Create polls, view results, and manage students</p>
          </button>
          
          <button 
            className="role-button student-button"
            onClick={() => handleRoleSelection('student')}
          >
            <div className="role-icon">👨‍🎓</div>
            <h2>Student</h2>
            <p>Join polls, submit answers, and view results</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;
