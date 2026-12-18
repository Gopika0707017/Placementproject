import React from 'react';

const topics = [
  { id: 1, title: "Quantitative Aptitude", desc: "Percentages, Profit & Loss, Time & Work, Probability" },
  { id: 2, title: "Data Structures & Algorithms", desc: "Arrays, Strings, Linked List, Trees, Sorting" },
  { id: 3, title: "Core CS Subjects", desc: "DBMS, SQL Queries, Operating Systems, Computer Networks" },
  { id: 4, title: "HR & Mock Interview", desc: "Self Introduction, Project Explanation, Resume Walkthrough" }
];

export default function PrepModule() {
  return (
    <div>
      <h3>Placement Preparation Guide</h3>
      <div className="grid">
        {topics.map((t) => (
          <div key={t.id} className="card">
            <h3>{t.title}</h3>
            <p>{t.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
