import React, { useState } from 'react';
import { Database, CheckCircle2, XCircle, RefreshCw, Building2, UserCheck } from 'lucide-react';
import { dashboardApi } from '../services/api';
import { useApp } from '../context/AppContext';

export default function Settings() {
  const { role, setRole, showToast } = useApp();
  const [testing, setTesting] = useState(false);
  const [connStatus, setConnStatus] = useState(null); // null | 'ok' | 'fail'

  const [prefs, setPrefs] = useState({
    riskAlerts: true,
    shipmentUpdates: true,
    qaSignoff: true,
    weeklyDigest: false,
  });

  const togglePref = (key) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
    showToast('Preference updated locally', 'info');
  };

  const testConnection = async () => {
    setTesting(true);
    try {
      await dashboardApi.getSummary();
      setConnStatus('ok');
      showToast('Connected to Spring Boot API & MySQL successfully', 'success');
    } catch {
      setConnStatus('fail');
      showToast('Could not reach http://localhost:8080/api/dashboard', 'error');
    } finally {
      setTesting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-title-group">
          <span className="page-eyebrow">Platform Configuration</span>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">
            Manage role views, notification preferences, and verify your Spring Boot + MySQL connection.
          </p>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Active Workspace Role</h2>
              <p className="card-subtitle">Switch between internal manufacturing and customer views</p>
            </div>
          </div>
          <div className="card-body">
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`btn ${role === 'internal' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => {
                  setRole('internal');
                  showToast('Switched to Internal User view', 'info');
                }}
              >
                <Building2 size={16} /> Internal User
              </button>
              <button
                type="button"
                className={`btn ${role === 'customer' ? 'btn-teal' : 'btn-secondary'}`}
                onClick={() => {
                  setRole('customer');
                  showToast('Switched to Customer User view', 'info');
                }}
              >
                <UserCheck size={16} /> Customer User
              </button>
            </div>
            <p style={{ marginTop: 14, fontSize: 13, color: 'var(--text-secondary)' }}>
              {role === 'internal'
                ? 'Internal User mode enables full CRUD project management, production lines, supplier scorecards, and executive analytics.'
                : 'Customer User mode displays a tailored portal focused on project milestones, shipments, quality reports, and service support.'}
            </p>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Backend & MySQL Diagnostics</h2>
              <p className="card-subtitle">Verify REST API connectivity to factoryflow_db</p>
            </div>
            <Database size={18} color="#2563EB" />
          </div>
          <div className="card-body">
            <div className="detail-kv-grid" style={{ marginTop: 0, marginBottom: 16 }}>
              <div className="detail-kv">
                <div className="detail-k">API Endpoint</div>
                <div className="detail-v" style={{ fontSize: 13 }}>http://localhost:8080/api</div>
              </div>
              <div className="detail-kv">
                <div className="detail-k">Database Schema</div>
                <div className="detail-v" style={{ fontSize: 13 }}>factoryflow_db (MySQL)</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary btn-sm" onClick={testConnection} disabled={testing}>
                <RefreshCw size={14} /> {testing ? 'Checking...' : 'Test Connection'}
              </button>

              {connStatus === 'ok' && (
                <span className="badge badge-green">
                  <CheckCircle2 size={14} /> Connected
                </span>
              )}
              {connStatus === 'fail' && (
                <span className="badge badge-red">
                  <XCircle size={14} /> Unreachable
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Alert Preferences</h2>
            <p className="card-subtitle">Control which operational events highlight in your workspace</p>
          </div>
        </div>
        <div className="card-body">
          {[
            { key: 'riskAlerts', title: 'Project At-Risk Alerts', desc: 'Notify when any active project slips behind milestone target.' },
            { key: 'shipmentUpdates', title: 'Supply Chain & Shipment Delays', desc: 'Highlight carrier delays affecting production material availability.' },
            { key: 'qaSignoff', title: 'Quality Inspection Approvals', desc: 'Alert when First Article Inspection or final QA batches finish.' },
            { key: 'weeklyDigest', title: 'Weekly Executive Digest', desc: 'Compile weekly OEE, yield, and delivery summaries.' },
          ].map((item) => (
            <div key={item.key} className="setting-row">
              <div>
                <div className="cell-primary">{item.title}</div>
                <div className="cell-sub">{item.desc}</div>
              </div>
              <button
                type="button"
                className={`toggle ${prefs[item.key] ? 'on' : ''}`}
                onClick={() => togglePref(item.key)}
                aria-pressed={prefs[item.key]}
                aria-label={item.title}
              >
                <span className="toggle-thumb" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
