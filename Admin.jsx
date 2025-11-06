import React, { useState } from "react";
import AssignmentCard from "./AssignmentCard";

export default function AdminDashboard({ createAssignment, assignments, reviews, userName }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const handleCreate = () => {
    if (!title.trim()) return alert("Enter title");
    createAssignment(title.trim(), desc.trim());
    setTitle(""); setDesc("");
    alert("Assignment created");
  };

  return (
    <div className="container">
      <div>
        <div className="card">
          <div className="section-title">
            <h2>Create Assignment</h2>
          </div>
          <label>Title</label>
          <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Assignment title" />
          <label>Description</label>
          <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="Short description" />
          <div style={{marginTop:10}}>
            <button onClick={handleCreate}>Create Assignment</button>
          </div>
        </div>

        <div className="card">
          <div className="section-title"><h2>Assignments</h2></div>
          <div className="assignment-list">
            {assignments.length === 0 && <p className="small">No assignments yet</p>}
            {assignments.map(a => <AssignmentCard key={a.id} a={a} showSubmissions />)}
          </div>
        </div>
      </div>

      <aside>
        <div className="card">
          <h3>Admin Monitor</h3>
          <p className="small">Logged in as <b>{userName}</b></p>
          <p className="small">Total Assignments: {assignments.length}</p>
          <p className="small">Total Reviews: {reviews.length}</p>
        </div>

        <div className="card">
          <h3>Recent Reviews</h3>
          {reviews.length === 0 && <p className="small">No reviews yet</p>}
          {reviews.slice(0,6).map(r => (
            <div key={r.id} style={{marginBottom:8}}>
              <div className="small">{r.reviewerName} on {r.createdAt.slice(0,10)}</div>
              <div>{r.feedback}</div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}