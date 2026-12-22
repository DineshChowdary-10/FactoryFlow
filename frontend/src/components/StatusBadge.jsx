import React from 'react';

const STATUS_MAP = {
  Completed: 'badge-green',
  Approved: 'badge-green',
  Delivered: 'badge-green',
  Resolved: 'badge-green',
  Running: 'badge-green',
  'On Track': 'badge-teal',
  'In Progress': 'badge-blue',
  'In Transit': 'badge-blue',
  Open: 'badge-blue',
  Planning: 'badge-slate',
  Draft: 'badge-slate',
  'Under Review': 'badge-amber',
  'Material Wait': 'badge-amber',
  Maintenance: 'badge-amber',
  Hold: 'badge-amber',
  Medium: 'badge-amber',
  'At Risk': 'badge-red',
  Delayed: 'badge-red',
  Rework: 'badge-red',
  Escalated: 'badge-red',
  High: 'badge-red',
  Low: 'badge-slate',
};

export function StatusBadge({ status }) {
  const cls = STATUS_MAP[status] || 'badge-slate';
  return (
    <span className={`badge ${cls}`}>
      <span className="badge-dot" />
      {status || 'Unknown'}
    </span>
  );
}

export function ProgressBar({ value = 0, status }) {
  const pct = Math.max(0, Math.min(100, Number(value) || 0));
  let color = '#2563EB';
  if (status === 'Completed' || pct === 100) color = '#16A34A';
  else if (status === 'At Risk') color = '#DC2626';
  else if (status === 'On Track') color = '#0F766E';
  else if (status === 'Planning') color = '#64748B';

  return (
    <div className="progress-wrap">
      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
      <span className="progress-label">{pct}%</span>
    </div>
  );
}
