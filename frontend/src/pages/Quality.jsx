import React from 'react';
import { ShieldCheck, AlertOctagon, CheckCircle2, ClipboardCheck } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { qualityDefectsData, qualityTrendData, qualityInspections } from '../data/mockData';
import { StatusBadge } from '../components/StatusBadge';
import { useApp } from '../context/AppContext';

export default function Quality() {
  const { role } = useApp();
  const isInternal = role === 'internal';

  const kpis = [
    { label: 'First Pass Yield', value: '99.1%', trend: '+0.6% QoQ', cls: 'up', icon: ShieldCheck, tone: 'teal' },
    { label: 'Defect Rate (PPM)', value: '142', trend: '-24 PPM', cls: 'up', icon: AlertOctagon, tone: 'red' },
    { label: 'Inspections Passed', value: '394', trend: '96.1% pass', cls: 'up', icon: CheckCircle2, tone: 'green' },
    { label: 'Open CAPA Items', value: '3', trend: '1 high priority', cls: 'warn', icon: ClipboardCheck, tone: 'amber' },
  ];

  return (
    <div>
      <div className="page-header">
        <div className="page-title-group">
          <span className={`page-eyebrow ${isInternal ? '' : 'teal'}`}>
            {isInternal ? 'Quality Assurance & QMS' : 'Customer Quality Reports'}
          </span>
          <h1 className="page-title">Quality Control</h1>
          <p className="page-subtitle">
            Track First Pass Yield, defect categories, batch inspections, and ISO compliance records.
          </p>
        </div>
        <span className="badge badge-teal">ISO 9001:2015</span>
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
                <span>Rolling 30 days</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">First Pass Yield Trend</h2>
              <p className="card-subtitle">Weekly quality rate vs. 98.0% target threshold</p>
            </div>
          </div>
          <div className="card-body">
            <div className="chart-container-sm">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={qualityTrendData} margin={{ top: 8, right: 16, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="week" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[96.5, 100]} tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #E2E8F0' }} />
                  <Line type="monotone" dataKey="fpy" name="FPY (%)" stroke="#0F766E" strokeWidth={2.5} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="target" name="Target (%)" stroke="#94A3B8" strokeDasharray="4 4" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Defects by Category</h2>
              <p className="card-subtitle">Recorded non-conformances in current cycle</p>
            </div>
          </div>
          <div className="card-body">
            <div className="chart-container-sm">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={qualityDefectsData} layout="vertical" margin={{ top: 8, right: 20, left: 20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
                  <XAxis type="number" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis type="category" dataKey="category" tick={{ fill: '#172033', fontSize: 12 }} axisLine={false} tickLine={false} width={86} />
                  <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #E2E8F0' }} />
                  <Bar dataKey="count" name="Findings" fill="#2563EB" radius={[0, 6, 6, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Recent Batch Inspections</h2>
            <p className="card-subtitle">Final QA & First Article Inspection log</p>
          </div>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Inspection ID</th>
                <th>Batch</th>
                <th>Product</th>
                <th>Inspector</th>
                <th>Pass / Sample</th>
                <th>Date</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              {qualityInspections.map((row) => (
                <tr key={row.id}>
                  <td className="cell-primary">{row.id}</td>
                  <td className="cell-mono">{row.batch}</td>
                  <td>{row.product}</td>
                  <td>{row.inspector}</td>
                  <td className="cell-mono">{row.passed} / {row.sampleSize}</td>
                  <td className="cell-mono">{row.date}</td>
                  <td><StatusBadge status={row.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
