import './StudentList.css';

const StudentList = ({ students, onRemoveStudent }) => {
  return (
    <div className="student-list">
      <h3>Connected Students ({students.length})</h3>
      <div className="students-container">
        {students.length === 0 ? (
          <p className="no-students">No students connected</p>
        ) : (
          students.map(student => (
            <div key={student.id} className="student-item">
              <div className="student-info">
                <span className="student-name">{student.name}</span>
                <span className={`vote-status ${student.hasVoted ? 'voted' : 'not-voted'}`}>
                  {student.hasVoted ? '✓ Voted' : '○ Pending'}
                </span>
              </div>
              <button 
                className="remove-student-btn"
                onClick={() => onRemoveStudent(student.id)}
                title="Remove student"
              >
                ×
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default StudentList;
