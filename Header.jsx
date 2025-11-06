import React from "react";

export default function Header({ role, onLogout }) {
  return (
    <header>
      <h1>FEDF-PS26 — Peer Review Platform</h1>
      <div className="header-actions">
        {role ? <button className="ghost" onClick={onLogout}>Logout</button> : null}
      </div>
    </header>
  );
}