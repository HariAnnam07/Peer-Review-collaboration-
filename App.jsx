import React, { useState } from "react";
import "./App.css";

function App() {
  // roles: admin | student
  const [role, setRole] = useState("");
  const [assignments, setAssignments] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [reviews, setReviews] = useState([]);

  // admin input
  const [newAssignment, setNewAssignment] = useState("");

  // student inputs
  const [studentName, setStudentName] = useState("");
  const [workContent, setWorkContent] = useState("");
  const [feedbackText, setFeedbackText] = useState("");

  // ✅ Admin creates assignment
  const addAssignment = () => {
    if (newAssignment.trim() === "") return;
    setAssignments([...assignments, newAssignment]);
    setNewAssignment("");
  };

  // ✅ Student submits work
  const submitWork = () => {
    if (studentName.trim() === "" || workContent.trim() === "") return;
    setSubmissions([
      ...submissions,
      { student: studentName, content: workContent },
    ]);
    setWorkContent("");
  };

  // ✅ Student reviews a submission
  const giveFeedback = (index) => {
    if (feedbackText.trim() === "") return;
    setReviews([
      ...reviews,
      {
        work: submissions[index].content,
        targetStudent: submissions[index].student,
        feedback: feedbackText,
      },
    ]);
    setFeedbackText("");
  };

  return (
    <div className="container">
      <h1>Peer Review & Collaboration Platform</h1>

      {/* Step 1: Role Selection */}
      {!role && (
        <>
          <h2>Select Role</h2>
          <button onClick={() => setRole("admin")}>Login as Teacher</button>
          <button onClick={() => setRole("student")}>Login as Student</button>
        </>
      )}

      {/* ADMIN SECTION */}
      {role === "admin" && (
        <div className="box">
          <h2>Teacher Dashboard (Admin)</h2>

          {/* Create assignment */}
          <h3>Create Peer Review Assignment</h3>
          <input
            type="text"
            placeholder="Enter assignment title"
            value={newAssignment}
            onChange={(e) => setNewAssignment(e.target.value)}
          />
          <button onClick={addAssignment}>Add Assignment</button>

          {/* Show assignments */}
          <h3>All Assignments</h3>
          {assignments.length === 0 && <p>No assignments yet</p>}
          <ul>
            {assignments.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>

          {/* Monitor student submissions */}
          <h3>Students' Submitted Work</h3>
          {submissions.length === 0 && <p>No submissions yet</p>}
          {submissions.map((s, i) => (
            <div key={i} className="card">
              <p><b>Student:</b> {s.student}</p>
              <p><b>Work:</b> {s.content}</p>
            </div>
          ))}

          {/* View reviews */}
          <h3>Peer Reviews</h3>
          {reviews.length === 0 && <p>No reviews submitted</p>}
          {reviews.map((r, i) => (
            <div key={i} className="card">
              <p><b>Reviewed Work:</b> {r.work}</p>
              <p><b>Feedback:</b> {r.feedback}</p>
              <p><b>Review given to:</b> {r.targetStudent}</p>
            </div>
          ))}
        </div>
      )}

      {/* STUDENT SECTION */}
      {role === "student" && (
        <div className="box">
          <h2>Student Panel</h2>

          {/* submit work */}
          <h3>Submit Work</h3>
          <input
            type="text"
            placeholder="Your Name"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
          />
          <textarea
            placeholder="Write your project or answer..."
            value={workContent}
            onChange={(e) => setWorkContent(e.target.value)}
          />
          <button onClick={submitWork}>Submit</button>

          <h3>Review Peers' Work</h3>
          {submissions.length === 0 && <p>No work to review yet</p>}
          {submissions.map((s, index) => (
            <div key={index} className="card">
              <p><b>{s.student} submitted:</b></p>
              <p>{s.content}</p>
              <textarea
                placeholder="Write feedback"
                onChange={(e) => setFeedbackText(e.target.value)}
              />
              <button onClick={() => giveFeedback(index)}>Give Feedback</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;