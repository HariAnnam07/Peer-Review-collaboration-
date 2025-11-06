import React from "react";

export default function AssignmentCard({ a, showSubmissions }) {
  return (
    <div className="assignment-card">
      <div style={{display:'flex',justifyContent:'space-between'}}>
        <div>
          <b>{a.title}</b>
          <div className="small">{a.description}</div>
          <div className="small">Created: {a.createdAt?.slice(0,10)}</div>
        </div>
      </div>

      {showSubmissions && (
        <div className="submissions">
          <div className="small">Submissions ({a.submissions?.length || 0})</div>
          {(!a.submissions || a.submissions.length===0) && <div className="small">No submissions yet</div>}
          {a.submissions?.map(s => (
            <div className="sub-item" key={s.id}>
              <div className="small">{s.studentName} • {new Date(s.submittedAt).toLocaleString()}</div>
              <div>{s.content}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}