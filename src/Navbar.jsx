import React from 'react';

export default function Navbar({ page, setPage, appliedCount, student, onLogout }) {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <h2>College Placement Portal</h2>
        {student && (
          <div className="nav-links">
            <button 
              className={page === 'drives' ? 'active' : ''} 
              onClick={() => setPage('drives')}
            >
              Job Drives
            </button>
            <button 
              className={page === 'applied' ? 'active' : ''} 
              onClick={() => setPage('applied')}
            >
              My Applications ({appliedCount})
            </button>
            <button 
              className={page === 'prep' ? 'active' : ''} 
              onClick={() => setPage('prep')}
            >
              Prep Resources
            </button>
          </div>
        )}
      </div>

      {student && (
        <div className="nav-right">
          <span className="user-info">{student.name} ({student.regNo})</span>
          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
