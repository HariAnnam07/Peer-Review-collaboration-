import React, { useState } from "react";
import "./App.css";

function App() {
  const [role, setRole] = useState("");
  const [assignments, setAssignments] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [reviews, setReviews] = useState([]);

  const [newAssignment, setNewAssignment] = useState("");
  const [studentName, setStudentName] = useState("");
  const [workContent, setWorkContent] = useState("");
  const [feedbackText, setFeedbackText] = useState("");

  const addAssignment = () => {
    if (!newAssignment.trim()) return;
    setAssignments([...assignments, newAssignment]);
    setNewAssignment("");
  };

  const submitWork = () => {
    if (!studentName.trim() || !workContent.trim()) return;
    setSubmissions([...submissions, { student: studentName, content: workContent }]);
    setWorkContent("");
  };

  const giveFeedback = (index) => {
    if (!feedbackText.trim()) return;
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
    <div className="app">
      <header>
        <h1>Peer Review Platform</h1>
      </header>

      {!role && (
        <div className="login-card">
          <h2>Select Role</h2>
          <div className="role-buttons">
            <button onClick={() => setRole("admin")}>Teacher</button>
            <button onClick={() => setRole("student")}>Student</button>
          </div>
        </div>
      )}

      {role === "admin" && (
        <div className="card">
          <h2>Teacher Dashboard</h2>

          <label>Create Assignment:</label>
          <input
            type="text"
            placeholder="Assignment title"
            value={newAssignment}
            onChange={(e) => setNewAssignment(e.target.value)}
          />
          <button onClick={addAssignment}>Add Assignment</button>

          <h3>All Assignments</h3>
          {assignments.length === 0 ? <p>No assignments yet</p> : (
            assignments.map((a, i) => <p key={i}>✅ {a}</p>)
          )}

          <h3>Submissions</h3>
          {submissions.length === 0 ? <p>No submissions yet</p> :
            submissions.map((s, i) => (
              <div key={i} className="sub-item">
                <b>{s.student}</b>: {s.content}
              </div>
            ))
          }

          <h3>Peer Reviews</h3>
          {reviews.length === 0 ? <p>No reviews yet</p> :
            reviews.map((r, i) => (
              <div key={i} className="review-item">
                <b>To:</b> {r.targetStudent}<br />
                <b>Feedback:</b> {r.feedback}
              </div>
            ))
          }
        </div>
      )}

      {role === "student" && (
        <div className="card">
          <h2>Student Panel</h2>

          <label>Your Name:</label>
          <input
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
          />

          <label>Your Work:</label>
          <textarea
            value={workContent}
            onChange={(e) => setWorkContent(e.target.value)}
          />
          <button onClick={submitWork}>Submit Work</button>

          <h3>Review Others</h3>
          {submissions.length === 0 ? <p>No work to review</p> :
            submissions.map((s, index) => (
              <div key={index} className="sub-item">
                <p><b>{s.student} wrote:</b> {s.content}</p>

                <textarea
                  placeholder="Write feedback..."
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                />
                <button onClick={() => giveFeedback(index)}>Submit Review</button>
              </div>
            ))
          }
        </div>
      )}
    </div>
  );
}

export default App;