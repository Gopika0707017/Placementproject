import React from 'react';

export default function AppliedModule({ companies, applied, student }) {
  const appliedList = companies.filter((c) => applied.includes(c.id));

  return (
    <div>
      {student && (
        <div className="profile-card">
          <h3>Applicant Profile Summary</h3>
          <div className="profile-grid">
            <p><b>Name:</b> {student.name}</p>
            <p><b>Register No:</b> {student.regNo}</p>
            <p><b>Department:</b> {student.dept}</p>
            <p><b>CGPA:</b> {student.cgpa}</p>
            <p><b>Skills:</b> {student.skills || "N/A"}</p>
            <p><b>Total Applied:</b> {appliedList.length} Drives</p>
          </div>
        </div>
      )}

      <h3>My Applied Drives</h3>
      {appliedList.length === 0 ? (
        <div className="empty-box">You have not applied to any drives yet.</div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Company</th>
              <th>Role</th>
              <th>Package</th>
              <th>Drive Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {appliedList.map((c) => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{c.role}</td>
                <td>{c.ctc}</td>
                <td>{c.date}</td>
                <td><span className="status-tag">Submitted to Placement Cell</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
