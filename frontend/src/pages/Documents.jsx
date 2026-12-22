import React, { useMemo, useState } from 'react';
import { FileText, Search, Download } from 'lucide-react';
import { documentsList } from '../data/mockData';
import { StatusBadge } from '../components/StatusBadge';
import { useApp } from '../context/AppContext';

export default function Documents() {
  const { showToast } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', 'Engineering', 'Compliance', 'SOP', 'Quality', 'Logistics'];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return documentsList.filter((d) => {
      const matchCat = category === 'All' || d.category === category;
      const matchQ =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.project.toLowerCase().includes(q) ||
        d.owner.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [search, category]);

  return (
    <div>
      <div className="page-header">
        <div className="page-title-group">
          <span className="page-eyebrow">Controlled Repository</span>
          <h1 className="page-title">Documents</h1>
          <p className="page-subtitle">
            Engineering drawings, ISO audit dossiers, SOP revisions, and inspection reports.
          </p>
        </div>
        <span className="badge badge-blue">Demonstration Module</span>
      </div>

      <div className="card">
        <div className="toolbar">
          <div className="toolbar-left">
            <div className="search-input-wrap">
              <Search size={15} />
              <input
                type="text"
                placeholder="Search document name or project..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="chip-group">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-chip ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Document</th>
                <th>Category</th>
                <th>Project</th>
                <th>Owner</th>
                <th>Size</th>
                <th>Updated</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((doc) => (
                <tr key={doc.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div
                        className="kpi-icon blue"
                        style={{ width: 32, height: 32, borderRadius: 8 }}
                      >
                        <FileText size={16} />
                      </div>
                      <div>
                        <div className="cell-primary">{doc.name}</div>
                        <div className="cell-sub">{doc.id}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="badge badge-slate">{doc.category}</span></td>
                  <td>{doc.project}</td>
                  <td>{doc.owner}</td>
                  <td className="cell-mono">{doc.size}</td>
                  <td className="cell-mono">{doc.updated}</td>
                  <td><StatusBadge status={doc.status} /></td>
                  <td>
                    <div className="row-actions">
                      <button
                        type="button"
                        className="btn-icon"
                        title="Download demo file info"
                        onClick={() => showToast(`Prepared "${doc.name}" (demo repository)`, 'info')}
                      >
                        <Download size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
