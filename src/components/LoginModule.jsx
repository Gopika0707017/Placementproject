import React, { useState } from 'react';

export default function LoginModule({ onLogin, onRegister }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [regNo, setRegNo] = useState("");
  const [dept, setDept] = useState("IT");
  const [cgpa, setCgpa] = useState("");
  const [skills, setSkills] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (isRegister) {
      if (!name || !regNo || !cgpa) return;
      const res = onRegister({ name, regNo, dept, cgpa: parseFloat(cgpa), skills });
      if (!res.success) {
        setError(res.message);
      }
    } else {
      if (!regNo) return;
      const res = onLogin(regNo);
      if (!res.success) {
        setError(res.message);
      }
    }
  };

  const switchMode = (mode) => {
    setIsRegister(mode);
    setError("");
  };

  return (
    <div className="login-box">
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button
          type="button"
          onClick={() => switchMode(false)}
          style={{
            flex: 1,
            padding: '10px',
            borderRadius: '6px',
            border: 'none',
            cursor: 'pointer',
            fontWeight: 'bold',
            backgroundColor: !isRegister ? '#1e3a8a' : '#e2e8f0',
            color: !isRegister ? '#fff' : '#1e293b'
          }}
        >
          Student Login
        </button>
        <button
          type="button"
          onClick={() => switchMode(true)}
          style={{
            flex: 1,
            padding: '10px',
            borderRadius: '6px',
            border: 'none',
            cursor: 'pointer',
            fontWeight: 'bold',
            backgroundColor: isRegister ? '#1e3a8a' : '#e2e8f0',
            color: isRegister ? '#fff' : '#1e293b'
          }}
        >
          New Registration
        </button>
      </div>

      <h2>{isRegister ? "New Student Registration" : "Student Login"}</h2>
      <p className="sub-text">
        {isRegister
          ? "Register your details to apply for placement drives."
          : "Enter your Register Number to view your profile and applied drives."}
      </p>

      {error && (
        <div style={{ backgroundColor: '#fee2e2', color: '#b91c1c', padding: '10px', borderRadius: '6px', marginBottom: '15px', fontSize: '14px' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="login-form">
        {isRegister && (
          <>
            <label>Student Name</label>
            <input
              type="text"
              placeholder="e.g. Kavya"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </>
        )}

        <label>Register Number</label>
        <input
          type="text"
          placeholder="e.g. 24bit017"
          value={regNo}
          onChange={(e) => setRegNo(e.target.value)}
          required
        />

        {isRegister && (
          <>
            <label>Department</label>
            <select value={dept} onChange={(e) => setDept(e.target.value)}>
              <option value="IT">IT</option>
              <option value="CT">CT</option>
              <option value="CS">CS</option>
              <option value="BCA">BCA</option>
              <option value="Maths">Maths</option>
            </select>

            <label>Current CGPA (out of 10)</label>
            <input
              type="number"
              step="0.1"
              min="0"
              max="10"
              placeholder="e.g. 8.2"
              value={cgpa}
              onChange={(e) => setCgpa(e.target.value)}
              required
            />

            <label>Key Skills</label>
            <input
              type="text"
              placeholder="e.g. Python, SQL, MS Excel"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
            />
          </>
        )}

        <button type="submit" className="btn">
          {isRegister ? "Register & Proceed" : "Login to Portal"}
        </button>
      </form>
    </div>
  );
}
