import React from "react";

function StatCard({ label, value, className }) {
  return (
    <div className={`stat-card ${className || ""}`}>
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

function Dashboard({ summary }) {
  if (!summary) return null;

  return (
    <section className="dashboard">
      <StatCard label="Total" value={summary.total} className="total" />
      <StatCard label="Completed" value={summary.completed} className="completed" />
      <StatCard label="Pending" value={summary.pending} className="pending" />
      <StatCard label="High Priority" value={summary.highPriority} className="high" />
    </section>
  );
}

export default Dashboard;
