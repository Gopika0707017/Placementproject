import React from 'react';

export default function Navbar({ page, setPage, appliedCount, student, onLogout }) {
  return (
    <nav className="navbar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 30px' }}>
      <div className="nav-left" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <h2>College Placement Portal</h2>
        {student && (
          <div className="nav-links" style={{ display: 'flex', gap: '10px' }}>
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
        <div className="nav-right" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <span style={{ color: '#fff', fontWeight: 'bold' }}>{student.name} ({student.regNo})</span>
          <button 
            type="button" 
            onClick={onLogout}
            style={{ backgroundColor: '#ef4444', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
