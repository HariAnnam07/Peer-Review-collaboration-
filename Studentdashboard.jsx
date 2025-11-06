import React, { useState } from "react";
import AssignmentCard from "./AssignmentCard";
import ReviewList from "./ReviewList";

export default function StudentDashboard({ assignments, submitWork, addReview, reviews, userName }) {
  const [selectedAssignment, setSelectedAssignment] = useState(assignments.length ? assignments[0].id : null);
  const [content, setContent] = useState("");

  React.useEffect(() => { if (assignments.length && !selectedAssignment) setSelectedAssignment(assignments[0].id); }, [assignments, selectedAssignment]);

  const handleSubmit = () => {
    if (!selectedAssignment) return alert("Choose assignment");
    if (!content.trim()) return alert("Enter your work");
    submitWork(selectedAssignment, userName, content.trim());
    setContent("");
    alert("Submitted");
  };

  return (
    <div className="container">
      <div>
        <div className="card">
          <h2>Submit Work</h2>
          <label>Assignment</label>
          <select value={selectedAssignment || ""} onChange={e => setSelectedAssignment(e.target.value)}>
            {assignments.map(a => <option key={a.id} value={a.id}>{a.title}</option>)}
          </select>
          <label>Your Work</label>
          <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Paste text or link" />
          <div style={{marginTop:8}}>
            <button onClick={handleSubmit}>Submit</button>
          </div>
        </div>

        <div className="card">
          <h2>Submitted Works</h2>
          {assignments.flatMap(a => a.submissions.map(s => ({...s, assignmentTitle:a.title, assignmentId:a.id})))
            .sort((a,b)=> b.submittedAt.localeCompare(a.submittedAt))
            .map(s => (
              <div className="sub-item" key={s.id}>
                <div className="small">{s.assignmentTitle} • {new Date(s.submittedAt).toLocaleString()}</div>
                <div><b>{s.studentName}</b></div>
                <div style={{marginTop:6}}>{s.content}</div>
              </div>
            ))
          }
        </div>
      </div>

      <aside>
        <ReviewList assignments={assignments} addReview={addReview} reviews={reviews} reviewerName={userName} />
      </aside>
    </div>
  );
}