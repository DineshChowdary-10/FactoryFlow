import React from 'react';
import { X, Pencil, Trash2, Calendar, User, Building2, CheckCircle2, Hash } from 'lucide-react';
import { StatusBadge, ProgressBar } from './StatusBadge';

export default function ProjectDetailDrawer({ project, onClose, onEdit, onDelete, isInternal }) {
  if (!project) return null;

  const daysRemaining = (() => {
    if (!project.dueDate) return null;
    const diff = Math.ceil((new Date(project.dueDate) - new Date()) / (1000 * 60 * 60 * 24));
    return diff;
  })();

  const milestones = [
    { label: 'Design Freeze & BOM Approval', done: project.progress >= 25 },
    { label: 'Material Procurement & Kitting', done: project.progress >= 50 },
    { label: 'Assembly & In-Process QA', done: project.progress >= 75 },
    { label: 'Factory Acceptance & Dispatch', done: project.progress >= 100 },
  ];

  return (
    <div className="overlay overlay-drawer" onClick={onClose}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()} aria-label="Project details">
        <div className="modal-header">
          <div>
            <span className="page-eyebrow">Project Details</span>
            <h2 className="modal-title" style={{ marginTop: 2 }}>
              {project.projectName}
            </h2>
          </div>
          <button type="button" className="btn-icon" onClick={onClose} aria-label="Close drawer">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body" style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <StatusBadge status={project.status} />
            <span style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Hash size={13} /> PRJ-{String(project.id).padStart(3, '0')}
            </span>
          </div>

          <div style={{ marginTop: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span className="form-label">Overall Completion</span>
              <span style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                {daysRemaining === null
                  ? '—'
                  : daysRemaining < 0
                    ? `${Math.abs(daysRemaining)}d overdue`
                    : `${daysRemaining}d remaining`}
              </span>
            </div>
            <ProgressBar value={project.progress} status={project.status} />
          </div>

          <div className="detail-kv-grid">
            <div className="detail-kv">
              <div className="detail-k" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <Building2 size={12} /> Customer
              </div>
              <div className="detail-v">{project.customerName}</div>
            </div>
            <div className="detail-kv">
              <div className="detail-k" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <User size={12} /> Owner
              </div>
              <div className="detail-v">{project.owner}</div>
            </div>
            <div className="detail-kv">
              <div className="detail-k" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <Calendar size={12} /> Start Date
              </div>
              <div className="detail-v cell-mono">{project.startDate || '—'}</div>
            </div>
            <div className="detail-kv">
              <div className="detail-k" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <Calendar size={12} /> Due Date
              </div>
              <div className="detail-v cell-mono">{project.dueDate || '—'}</div>
            </div>
          </div>

          <div style={{ marginTop: 24 }}>
            <h3 className="card-title" style={{ marginBottom: 12 }}>
              Delivery Gates
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {milestones.map((m) => (
                <div
                  key={m.label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '10px 12px',
                    borderRadius: 9,
                    border: '1px solid var(--border-light)',
                    background: m.done ? 'var(--green-soft)' : 'var(--bg)',
                  }}
                >
                  <CheckCircle2
                    size={17}
                    color={m.done ? '#16A34A' : '#94A3B8'}
                  />
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 500,
                      color: m.done ? '#166534' : 'var(--text)',
                    }}
                  >
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer" style={{ justifyContent: isInternal ? 'space-between' : 'flex-end' }}>
          {isInternal && (
            <button
              type="button"
              className="btn btn-secondary"
              style={{ color: 'var(--red)', borderColor: '#fecaca' }}
              onClick={() => onDelete(project)}
            >
              <Trash2 size={15} /> Delete
            </button>
          )}
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
            {isInternal && (
              <button type="button" className="btn btn-primary" onClick={() => onEdit(project)}>
                <Pencil size={15} /> Edit Project
              </button>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
