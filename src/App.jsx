import React, { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import LoginModule from './components/LoginModule';
import DrivesModule from './components/DrivesModule';
import AppliedModule from './components/AppliedModule';
import PrepModule from './components/PrepModule';

const companiesData = [
  { id: 1, name: "Zoho", role: "Software Developer", type: "IT", ctc: "8.4 LPA", cgpa: 7.5, date: "22 Dec 2026" },
  { id: 2, name: "TCS", role: "System Engineer", type: "IT", ctc: "7.0 LPA", cgpa: 7.0, date: "26 Dec 2026" },
  { id: 3, name: "GEP Worldwide", role: "Process Associate", type: "Non-IT", ctc: "4.5 LPA", cgpa: 6.5, date: "29 Dec 2026" },
  { id: 4, name: "L&T Tech", role: "Engineer Trainee", type: "Core", ctc: "5.2 LPA", cgpa: 7.2, date: "04 Jan 2027" },
  { id: 5, name: "Cognizant", role: "Programmer Analyst", type: "IT", ctc: "4.2 LPA", cgpa: 6.0, date: "08 Jan 2027" },
  { id: 6, name: "Bosch", role: "Embedded Engineer", type: "Core", ctc: "6.5 LPA", cgpa: 7.8, date: "12 Jan 2027" }
];

export default function App() {
  const [student, setStudent] = useState(null);
  const [applied, setApplied] = useState([]);
  const [page, setPage] = useState('drives');

  const getAllRecords = () => {
    const data = localStorage.getItem('all_students_records');
    return data ? JSON.parse(data) : {};
  };

  useEffect(() => {
    if (student && student.regNo) {
      const key = student.regNo.trim().toLowerCase();
      const allRecords = getAllRecords();
      allRecords[key] = {
        student: student,
        applied: applied
      };
      localStorage.setItem('all_students_records', JSON.stringify(allRecords));
    }
  }, [student, applied]);

  const handleRegister = (studentData) => {
    const key = studentData.regNo.trim().toLowerCase();
    const allRecords = getAllRecords();

    if (allRecords[key]) {
      return { success: false, message: "Register Number already exists! Please switch to Student Login." };
    }

    setStudent(studentData);
    setApplied([]);
    setPage('drives');
    return { success: true };
  };

  const handleLogin = (regNo) => {
    const key = regNo.trim().toLowerCase();
    const allRecords = getAllRecords();

    if (allRecords[key]) {
      setStudent(allRecords[key].student);
      setApplied(allRecords[key].applied || []);
      setPage('drives');
      return { success: true };
    } else {
      return { success: false, message: "Register Number not found! Please register first." };
    }
  };

  const handleLogout = () => {
    setStudent(null);
    setApplied([]);
    setPage('drives');
  };

  const handleApply = (id) => {
    if (!applied.includes(id)) {
      setApplied([...applied, id]);
    }
  };

  return (
    <div>
      <Navbar 
        page={page} 
        setPage={setPage} 
        appliedCount={applied.length} 
        student={student} 
        onLogout={handleLogout} 
      />
      <div className="container">
        {!student ? (
          <LoginModule onLogin={handleLogin} onRegister={handleRegister} />
        ) : (
          <>
            {page === 'drives' && (
              <DrivesModule 
                companies={companiesData} 
                applied={applied} 
                onApply={handleApply} 
                student={student} 
              />
            )}
            {page === 'applied' && (
              <AppliedModule 
                companies={companiesData} 
                applied={applied} 
                student={student} 
              />
            )}
            {page === 'prep' && <PrepModule />}
          </>
        )}
      </div>
    </div>
  );
}
