import React, { useState } from "react";

function App() {
  const [students, setStudents] = useState([
    { name: "dhruti", present: false },
    { name: "lasya", present: false },
    { name: "valli", present: false },
  ]);

  const markPresent = (index) => {
    const updated = [...students];
    updated[index].present = true;
    setStudents(updated);
  };

  const markAbsent = (index) => {
    const updated = [...students];
    updated[index].present = false;
    setStudents(updated);
  };

  // NEW RESET FUNCTION ⬇
  const resetAttendance = () => {
    setStudents(students.map((s) => ({ ...s, present: false })));
  };

  return (
    <div>
      <h2>Attendance Tracker</h2>

      {students.map((s, i) => (
        <div key={i} style={{ marginBottom: "10px" }}>
          <span>
            {s.name} — {s.present ? "Present" : "Absent"}
          </span>

          &nbsp;&nbsp;
          <button onClick={() => markPresent(i)}>Mark Present</button>
          &nbsp;
          <button onClick={() => markAbsent(i)}>Mark Absent</button>
        </div>
      ))}

      {/* NEW BUTTON ⬇ */}
      <button onClick={resetAttendance} style={{ marginTop: "20px" }}>
        Reset All
      </button>
    </div>
  );
}

export default App;