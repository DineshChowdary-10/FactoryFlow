import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
  FolderKanban,
  RefreshCw,
  Database,
  AlertTriangle,
} from 'lucide-react';
import { projectsApi } from '../services/api';
import { PROJECT_STATUSES } from '../data/mockData';
import { StatusBadge, ProgressBar } from '../components/StatusBadge';
import ProjectModal from '../components/ProjectModal';
import ProjectDetailDrawer from '../components/ProjectDetailDrawer';
import { useApp } from '../context/AppContext';

export default function Projects() {
  const { role, globalSearch, showToast } = useApp();
  const isInternal = role === 'internal';
  const [searchParams, setSearchParams] = useSearchParams();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(null);

  const [search, setSearch] = useState(globalSearch || '');
  const [statusFilter, setStatusFilter] = useState('All');

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('create');
  const [editingProject, setEditingProject] = useState(null);
  const [saving, setSaving] = useState(false);

  const [selectedProject, setSelectedProject] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setSearch(globalSearch);
  }, [globalSearch]);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    try {
      const data = await projectsApi.getAll();
      setProjects(Array.isArray(data) ? data : []);
      setApiError(null);
    } catch {
      setProjects([]);
      setApiError(
        'Cannot connect to GET /api/projects. Ensure MySQL (factoryflow_db) and the Spring Boot server on port 8080 are running.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  useEffect(() => {
    if (searchParams.get('new') === '1' && isInternal) {
      setModalMode('create');
      setEditingProject(null);
      setModalOpen(true);
      searchParams.delete('new');
      setSearchParams(searchParams, { replace: true });
    }
  }, [searchParams, setSearchParams, isInternal]);

  const openCreate = () => {
    setModalMode('create');
    setEditingProject(null);
    setModalOpen(true);
  };

  const openEdit = (project) => {
    setSelectedProject(null);
    setModalMode('edit');
    setEditingProject(project);
    setModalOpen(true);
  };

  const handleSave = async (payload) => {
    setSaving(true);
    try {
      if (modalMode === 'edit' && editingProject) {
        const updated = await projectsApi.update(editingProject.id, payload);
        setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
        showToast(`Updated "${updated.projectName}" in MySQL`, 'success');
      } else {
        const created = await projectsApi.create(payload);
        setProjects((prev) => [created, ...prev]);
        showToast(`Created "${created.projectName}" in MySQL`, 'success');
      }
      setModalOpen(false);
      setEditingProject(null);
      setApiError(null);
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        'Save failed. Verify the Spring Boot backend and MySQL database are running.';
      showToast(msg, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await projectsApi.remove(deleteTarget.id);
      setProjects((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      if (selectedProject?.id === deleteTarget.id) setSelectedProject(null);
      showToast(`Deleted "${deleteTarget.projectName}"`, 'info');
      setDeleteTarget(null);
    } catch {
      showToast('Failed to delete project from MySQL.', 'error');
    } finally {
      setDeleting(false);
    }
  };

  const handleViewProject = async (proj) => {
    setSelectedProject(proj);
    try {
      const fresh = await projectsApi.getById(proj.id);
      if (fresh) setSelectedProject(fresh);
    } catch {
      // Keep already-loaded row data visible if refresh fails
    }
  };

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
      const matchesQuery =
        !q ||
        p.projectName?.toLowerCase().includes(q) ||
        p.customerName?.toLowerCase().includes(q) ||
        p.owner?.toLowerCase().includes(q) ||
        p.status?.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [projects, search, statusFilter]);

  const counts = useMemo(() => {
    return {
      total: projects.length,
      inProgress: projects.filter((p) => p.status === 'In Progress' || p.status === 'On Track').length,
      atRisk: projects.filter((p) => p.status === 'At Risk').length,
      completed: projects.filter((p) => p.status === 'Completed').length,
    };
  }, [projects]);

  return (
    <div>
      <div className="page-header">
        <div className="page-title-group">
          <span className={`page-eyebrow ${isInternal ? '' : 'teal'}`}>
            {isInternal ? 'Full CRUD • Spring Data JPA + MySQL' : 'Customer Program Tracker'}
          </span>
          <h1 className="page-title">
            {isInternal ? 'Projects Management' : 'Projects & Milestones'}
          </h1>
          <p className="page-subtitle">
            {isInternal
              ? 'Create, update, inspect, and track all manufacturing projects persisted in factoryflow_db.'
              : 'Monitor live status, progress bars, and delivery dates for your assigned programs.'}
          </p>
        </div>

        <div className="page-actions">
          <button type="button" className="btn btn-secondary" onClick={loadProjects}>
            <RefreshCw size={15} /> Sync MySQL
          </button>
          {isInternal && (
            <button type="button" className="btn btn-primary" onClick={openCreate}>
              <Plus size={16} /> Add Project
            </button>
          )}
        </div>
      </div>

      {apiError && (
        <div className="api-banner warning">
          <div className="api-banner-left">
            <Database size={18} />
            <span>
              <strong>MySQL API Disconnected:</strong> {apiError}
            </span>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={loadProjects}>
            Retry Connection
          </button>
        </div>
      )}

      <div className="stat-mini-grid">
        <div className="stat-mini">
          <div>
            <div className="stat-mini-label">Total Projects</div>
            <div className="stat-mini-val">{counts.total}</div>
          </div>
          <span className="badge badge-slate">All</span>
        </div>
        <div className="stat-mini">
          <div>
            <div className="stat-mini-label">Active / On Track</div>
            <div className="stat-mini-val" style={{ color: 'var(--blue)' }}>
              {counts.inProgress}
            </div>
          </div>
          <span className="badge badge-blue">Live</span>
        </div>
        <div className="stat-mini">
          <div>
            <div className="stat-mini-label">At Risk</div>
            <div className="stat-mini-val" style={{ color: 'var(--red)' }}>
              {counts.atRisk}
            </div>
          </div>
          <span className="badge badge-red">Alert</span>
        </div>
        <div className="stat-mini">
          <div>
            <div className="stat-mini-label">Completed</div>
            <div className="stat-mini-val" style={{ color: 'var(--green)' }}>
              {counts.completed}
            </div>
          </div>
          <span className="badge badge-green">Done</span>
        </div>
      </div>

      <div className="card">
        <div className="toolbar">
          <div className="toolbar-left">
            <div className="search-input-wrap">
              <Search size={15} />
              <input
                type="text"
                placeholder="Search project, customer, owner..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              className="filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
            >
              <option value="All">All Statuses</option>
              {PROJECT_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div className="chip-group">
            {['All', 'In Progress', 'On Track', 'At Risk', 'Completed'].map((chip) => (
              <button
                key={chip}
                type="button"
                className={`filter-chip ${statusFilter === chip ? 'active' : ''}`}
                onClick={() => setStatusFilter(chip)}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        <div className="table-wrap">
          {loading ? (
            <div className="empty-state">
              <div className="spinner" />
              <span className="empty-desc">Fetching projects from MySQL...</span>
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <FolderKanban size={24} />
              </div>
              <div className="empty-title">
                {projects.length === 0
                  ? apiError
                    ? 'Backend connection required'
                    : 'No projects in database yet'
                  : 'No matching projects'}
              </div>
              <div className="empty-desc">
                {projects.length === 0
                  ? apiError
                    ? 'Once Spring Boot and MySQL are running, your real persisted projects will appear here.'
                    : 'Click "Add Project" to create your first record in factoryflow_db.'
                  : 'Try adjusting your search query or clearing the status filter.'}
              </div>
              {isInternal && !apiError && projects.length === 0 && (
                <button type="button" className="btn btn-primary btn-sm" onClick={openCreate}>
                  <Plus size={14} /> Add First Project
                </button>
              )}
              {projects.length > 0 && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setSearch('');
                    setStatusFilter('All');
                  }}
                >
                  Clear Filters
                </button>
              )}
            </div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Customer</th>
                  <th>Owner</th>
                  <th>Status</th>
                  <th>Progress</th>
                  <th>Start Date</th>
                  <th>Due Date</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProjects.map((proj) => (
                  <tr key={proj.id}>
                    <td>
                      <button
                        type="button"
                        onClick={() => handleViewProject(proj)}
                        style={{
                          background: 'none',
                          border: 'none',
                          textAlign: 'left',
                          cursor: 'pointer',
                          padding: 0,
                        }}
                      >
                        <div className="cell-primary" style={{ color: 'var(--blue)' }}>
                          {proj.projectName}
                        </div>
                        <div className="cell-sub">PRJ-{String(proj.id).padStart(3, '0')}</div>
                      </button>
                    </td>
                    <td>{proj.customerName}</td>
                    <td>{proj.owner}</td>
                    <td>
                      <StatusBadge status={proj.status} />
                    </td>
                    <td>
                      <ProgressBar value={proj.progress} status={proj.status} />
                    </td>
                    <td className="cell-mono">{proj.startDate || '—'}</td>
                    <td className="cell-mono">{proj.dueDate || '—'}</td>
                    <td>
                      <div className="row-actions">
                        <button
                          type="button"
                          className="btn-icon"
                          title="View Details"
                          onClick={() => handleViewProject(proj)}
                        >
                          <Eye size={16} />
                        </button>
                        {isInternal && (
                          <>
                            <button
                              type="button"
                              className="btn-icon"
                              title="Edit Project"
                              onClick={() => openEdit(proj)}
                            >
                              <Pencil size={15} />
                            </button>
                            <button
                              type="button"
                              className="btn-icon danger"
                              title="Delete Project"
                              onClick={() => setDeleteTarget(proj)}
                            >
                              <Trash2 size={15} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <ProjectModal
        open={modalOpen}
        mode={modalMode}
        initialData={editingProject}
        saving={saving}
        onClose={() => {
          setModalOpen(false);
          setEditingProject(null);
        }}
        onSave={handleSave}
      />

      <ProjectDetailDrawer
        project={selectedProject}
        isInternal={isInternal}
        onClose={() => setSelectedProject(null)}
        onEdit={openEdit}
        onDelete={(proj) => {
          setSelectedProject(null);
          setDeleteTarget(proj);
        }}
      />

      {deleteTarget && (
        <div className="overlay" onClick={() => setDeleteTarget(null)}>
          <div className="modal modal-sm" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div className="kpi-icon red" style={{ width: 34, height: 34 }}>
                  <AlertTriangle size={18} />
                </div>
                <h2 className="modal-title">Delete Project</h2>
              </div>
            </div>
            <div className="modal-body">
              <p style={{ color: 'var(--text-secondary)', fontSize: 13.5 }}>
                Are you sure you want to permanently delete{' '}
                <strong style={{ color: 'var(--text)' }}>{deleteTarget.projectName}</strong> from
                MySQL? This action cannot be undone.
              </p>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleConfirmDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Delete Project'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
