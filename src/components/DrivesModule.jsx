import React, { useState } from 'react';

export default function DrivesModule({ companies, applied, onApply }) {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [cgpa, setCgpa] = useState("");

  const filtered = companies.filter((c) => {
    const matchName = c.name.toLowerCase().includes(search.toLowerCase());
    const matchType = type === "All" || c.type === type;
    return matchName && matchType;
  });

  return (
    <div>
      <div className="summary">
        <div className="box"><h4>Total Drives</h4><p>{companies.length}</p></div>
        <div className="box"><h4>Students Placed</h4><p>420+</p></div>
        <div className="box"><h4>Highest CTC</h4><p>12 LPA</p></div>
      </div>

      <div className="controls">
        <input 
          type="text" 
          placeholder="Search company..." 
          value={search} 
          onChange={(e) => setSearch(e.target.value)} 
        />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="All">All Categories</option>
          <option value="IT">IT</option>
          <option value="Core">Core</option>
          <option value="Non-IT">Non-IT</option>
        </select>
        <input 
          type="number" 
          step="0.1" 
          placeholder="Your CGPA (e.g. 7.5)" 
          value={cgpa} 
          onChange={(e) => setCgpa(e.target.value)} 
        />
      </div>

      <div className="grid">
        {filtered.map((c) => {
          const isApplied = applied.includes(c.id);
          const eligible = cgpa === "" || parseFloat(cgpa) >= c.cgpa;

          return (
            <div key={c.id} className="card">
              <h3>{c.name}</h3>
              <p className="role">{c.role} ({c.type})</p>
              <p><b>Package:</b> {c.ctc}</p>
              <p><b>Min CGPA:</b> {c.cgpa}</p>
              <p><b>Date:</b> {c.date}</p>

              <button 
                className={`btn ${isApplied ? 'done' : ''}`} 
                disabled={!eligible || isApplied} 
                onClick={() => onApply(c.id)}
              >
                {isApplied ? "Applied" : !eligible ? "Not Eligible" : "Apply Now"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
