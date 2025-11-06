import React, { useState } from "react";

/*
  UI lists submissions (from assignments) and lets reviewer pick one, add feedback & rating.
*/
export default function ReviewList({ assignments, addReview, reviews, reviewerName }) {
  const [selectedAssign, setSelectedAssign] = useState(assignments[0]?.id || "");
  const [selectedSub, setSelectedSub] = useState("");
  const [feedback, setFeedback] = useState("");
  const [rating, setRating] = useState("");

  React.useEffect(() => {
    const subs = assignments.find(a => a.id === selectedAssign)?.submissions || [];
    setSelectedSub(subs[0]?.id || "");
  }, [selectedAssign, assignments]);

  const handlePost = () => {
    if (!selectedAssign || !selectedSub) return alert("Choose assignment & submission");
    if (!feedback.trim()) return alert("Write feedback");
    addReview({ assignmentId:selectedAssign, submissionId:selectedSub, reviewerName: reviewerName || 'Student', feedback: feedback.trim(), rating: rating ? Number(rating) : null });
    setFeedback(""); setRating("");
    alert("Review posted");
  };

  const subsForSelected = assignments.find(a => a.id === selectedAssign)?.submissions || [];

  return (
    <div className="card">
      <h3>Peer Review</h3>
      <label>Assignment</label>
      <select value={selectedAssign} onChange={e => setSelectedAssign(e.target.value)}>
        <option value="">-- select --</option>
        {assignments.map(a => <option key={a.id} value={a.id}>{a.title}</option>)}
      </select>

      <label>Submission</label>
      <select value={selectedSub} onChange={e => setSelectedSub(e.target.value)}>
        <option value="">-- select submission --</option>
        {subsForSelected.map(s => <option key={s.id} value={s.id}>{s.studentName} • {s.content.slice(0,40)}</option>)}
      </select>

      <label>Feedback</label>
      <textarea value={feedback} onChange={e => setFeedback(e.target.value)} placeholder="Constructive feedback" />
      <label>Rating (1-5)</label>
      <input value={rating} onChange={e => setRating(e.target.value)} placeholder="Optional" />

      <div style={{marginTop:8}}>
        <button onClick={handlePost}>Post Review</button>
      </div>

      <hr />
      <h4>Recent Reviews</h4>
      <div className="review-list">
        {reviews.length === 0 && <div className="small">No reviews yet</div>}
        {reviews.slice(0,8).map(r => (
          <div className="review-item" key={r.id}>
            <div className="small">{r.reviewerName} • {new Date(r.createdAt).toLocaleString()}</div>
            <div>{r.feedback}</div>
            {r.rating != null && <div className="small">Rating: {r.rating}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}