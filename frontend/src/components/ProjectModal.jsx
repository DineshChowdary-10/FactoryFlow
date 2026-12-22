import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { PROJECT_STATUSES } from '../data/mockData';

const EMPTY_FORM = {
  projectName: '',
  customerName: '',
  owner: '',
  status: 'In Progress',
  progress: 25,
  startDate: new Date().toISOString().slice(0, 10),
  dueDate: '',
};

export default function ProjectModal({ open, mode, initialData, saving, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!open) return;
    if (mode === 'edit' && initialData) {
      setForm({
        projectName: initialData.projectName || '',
        customerName: initialData.customerName || '',
        owner: initialData.owner || '',
        status: initialData.status || 'In Progress',
        progress: Number(initialData.progress ?? 0),
        startDate: initialData.startDate || '',
        dueDate: initialData.dueDate || '',
      });
    } else {
      const due = new Date();
      due.setDate(due.getDate() + 45);
      setForm({
        ...EMPTY_FORM,
        dueDate: due.toISOString().slice(0, 10),
      });
    }
    setErrors({});
  }, [open, mode, initialData]);

  if (!open) return null;

  const updateField = (key, value) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === 'status' && value === 'Completed') {
        next.progress = 100;
      }
      return next;
    });
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.projectName.trim()) next.projectName = 'Project name is required.';
    if (!form.customerName.trim()) next.customerName = 'Customer name is required.';
    if (!form.owner.trim()) next.owner = 'Project owner is required.';
    if (!form.startDate) next.startDate = 'Start date is required.';
    if (!form.dueDate) next.dueDate = 'Due date is required.';
    if (form.startDate && form.dueDate && form.dueDate < form.startDate) {
      next.dueDate = 'Due date must be on or after the start date.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave({
      projectName: form.projectName.trim(),
      customerName: form.customerName.trim(),
      owner: form.owner.trim(),
      status: form.status,
      progress: Math.max(0, Math.min(100, Number(form.progress) || 0)),
      startDate: form.startDate,
      dueDate: form.dueDate,
    });
  };

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className="modal-header">
          <div>
            <h2 className="modal-title">
              {mode === 'edit' ? 'Edit Project' : 'Create New Project'}
            </h2>
            <p className="modal-subtitle">
              {mode === 'edit'
                ? 'Update project details and sync directly to MySQL.'
                : 'Register a manufacturing project in factoryflow_db.'}
            </p>
          </div>
          <button type="button" className="btn-icon" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-grid">
              <div className="form-field full">
                <label className="form-label" htmlFor="projectName">
                  Project Name <span className="req">*</span>
                </label>
                <input
                  id="projectName"
                  className="form-input"
                  placeholder="e.g. Apex Robotics Actuator Line"
                  value={form.projectName}
                  onChange={(e) => updateField('projectName', e.target.value)}
                />
                {errors.projectName && <span className="form-error">{errors.projectName}</span>}
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="customerName">
                  Customer Name <span className="req">*</span>
                </label>
                <input
                  id="customerName"
                  className="form-input"
                  placeholder="e.g. Apex Robotics"
                  value={form.customerName}
                  onChange={(e) => updateField('customerName', e.target.value)}
                />
                {errors.customerName && <span className="form-error">{errors.customerName}</span>}
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="owner">
                  Project Owner <span className="req">*</span>
                </label>
                <input
                  id="owner"
                  className="form-input"
                  placeholder="e.g. Elena Vance"
                  value={form.owner}
                  onChange={(e) => updateField('owner', e.target.value)}
                />
                {errors.owner && <span className="form-error">{errors.owner}</span>}
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="status">
                  Status
                </label>
                <select
                  id="status"
                  className="form-select"
                  value={form.status}
                  onChange={(e) => updateField('status', e.target.value)}
                >
                  {PROJECT_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="progress">
                  Progress (%)
                </label>
                <div className="form-range-row" style={{ height: '40px' }}>
                  <input
                    id="progress"
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    className="form-range"
                    value={form.progress}
                    onChange={(e) => updateField('progress', Number(e.target.value))}
                  />
                  <span className="form-range-val">{form.progress}%</span>
                </div>
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="startDate">
                  Start Date <span className="req">*</span>
                </label>
                <input
                  id="startDate"
                  type="date"
                  className="form-input"
                  value={form.startDate}
                  onChange={(e) => updateField('startDate', e.target.value)}
                />
                {errors.startDate && <span className="form-error">{errors.startDate}</span>}
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="dueDate">
                  Due Date <span className="req">*</span>
                </label>
                <input
                  id="dueDate"
                  type="date"
                  className="form-input"
                  value={form.dueDate}
                  onChange={(e) => updateField('dueDate', e.target.value)}
                />
                {errors.dueDate && <span className="form-error">{errors.dueDate}</span>}
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={saving}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving...' : mode === 'edit' ? 'Save Changes' : 'Create Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
