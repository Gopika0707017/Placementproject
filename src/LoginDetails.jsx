import React, { useState } from 'react';

export default function LoginModule({ onLogin }) {
  const [name, setName] = useState("");
  const [regNo, setRegNo] = useState("");
  const [dept, setDept] = useState("IT");
  const [cgpa, setCgpa] = useState("");
  const [skills, setSkills] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !regNo || !cgpa) return;
    onLogin({ name, regNo, dept, cgpa: parseFloat(cgpa), skills });
  };

  return (
    <div className="login-box">
      <h2>Student Placement Registration</h2>
      <p className="sub-text">Enter your academic details to check eligibility and apply for drives.</p>
      
      <form onSubmit={handleSubmit} className="login-form">
        <label>Student Name</label>
        <input 
          type="text" 
          placeholder="e.g. Kavya"
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          required 
        />

        <label>Register Number</label>
        <input 
          type="text" 
          placeholder="e.g. 24bit017" 
          value={regNo} 
          onChange={(e) => setRegNo(e.target.value)} 
          required 
        />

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

        <button type="submit" className="btn">Proceed to Placement Portal</button>
      </form>
    </div>
  );
}
