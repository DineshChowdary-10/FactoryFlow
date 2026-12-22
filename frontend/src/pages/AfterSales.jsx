import React, { useState } from 'react';
import { Headphones, Clock, Shield, CheckCircle2 } from 'lucide-react';
import { serviceTickets } from '../data/mockData';
import { StatusBadge } from '../components/StatusBadge';
import { useApp } from '../context/AppContext';

export default function AfterSales() {
  const { role } = useApp();
  const isInternal = role === 'internal';
  const [filter, setFilter] = useState('All');

  const rows = filter === 'All'
    ? serviceTickets
    : serviceTickets.filter((t) => t.status === filter);

  const kpis = [
    { label: 'Open Requests', value: '3', trend: '1 escalated', cls: 'warn', icon: Headphones, tone: 'blue' },
    { label: 'Avg Response (MTTR)', value: '4.1h', trend: '-1.2h vs SLA', cls: 'up', icon: Clock, tone: 'teal' },
    { label: 'Warranty Coverage', value: '99.4%', trend: 'Active policies', cls: 'up', icon: Shield, tone: 'navy' },
    { label: 'Resolved This Month', value: '27', trend: '96% CSAT', cls: 'up', icon: CheckCircle2, tone: 'green' },
  ];

  return (
    <div>
      <div className="page-header">
        <div className="page-title-group">
          <span className={`page-eyebrow ${isInternal ? '' : 'teal'}`}>
            {isInternal ? 'Warranty & Field Service' : 'Support & Warranty Center'}
          </span>
          <h1 className="page-title">{isInternal ? 'After-Sales' : 'Service & Support'}</h1>
          <p className="page-subtitle">
            Track warranty claims, spare-part dispatches, and post-delivery engineering support.
          </p>
        </div>
        <span className="badge badge-blue">Demonstration Module</span>
      </div>

      <div className="kpi-grid-4">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.label} className="kpi-card">
              <div className="kpi-top">
                <div>
                  <div className="kpi-label">{k.label}</div>
                  <div className="kpi-value" style={{ marginTop: 8 }}>{k.value}</div>
                </div>
                <div className={`kpi-icon ${k.tone}`}><Icon size={20} /></div>
              </div>
              <div className="kpi-footer">
                <span className={`kpi-trend ${k.cls}`}>{k.trend}</span>
                <span>Support SLA</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="card">
        <div className="toolbar">
          <div>
            <h2 className="card-title">Service Tickets</h2>
          </div>
          <div className="chip-group">
            {['All', 'Open', 'In Progress', 'Escalated', 'Resolved'].map((c) => (
              <button
                key={c}
                type="button"
                className={`filter-chip ${filter === c ? 'active' : ''}`}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Issue Summary</th>
                <th>Priority</th>
                <th>Assigned Team</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((t) => (
                <tr key={t.id}>
                  <td className="cell-primary">{t.id}</td>
                  <td>{t.customer}</td>
                  <td>{t.product}</td>
                  <td>{t.issue}</td>
                  <td><StatusBadge status={t.priority} /></td>
                  <td>{t.assigned}</td>
                  <td><StatusBadge status={t.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
