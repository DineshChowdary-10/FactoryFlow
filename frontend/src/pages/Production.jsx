import React from 'react';
import { Factory, Gauge, Clock, Wrench } from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { productionLines, hourlyOutputData } from '../data/mockData';
import { StatusBadge, ProgressBar } from '../components/StatusBadge';

export default function Production() {
  const kpis = [
    { label: 'Active Lines', value: '4 / 5', trend: 'Line E in PM', cls: 'warn', icon: Factory, tone: 'blue' },
    { label: 'Average OEE', value: '90.9%', trend: '+2.1% vs shift', cls: 'up', icon: Gauge, tone: 'teal' },
    { label: 'Units Today', value: '4,940', trend: '94% of target', cls: 'up', icon: Clock, tone: 'navy' },
    { label: 'Unplanned Downtime', value: '24 min', trend: '-18% vs avg', cls: 'up', icon: Wrench, tone: 'amber' },
  ];

  return (
    <div>
      <div className="page-header">
        <div className="page-title-group">
          <span className="page-eyebrow">Shop-Floor Operations</span>
          <h1 className="page-title">Production Lines</h1>
          <p className="page-subtitle">
            Monitor active work centers, shift output, OEE performance, and maintenance windows.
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
                <span>Live shift view</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header">
          <div>
            <h2 className="card-title">Hourly Throughput vs. Target</h2>
            <p className="card-subtitle">Combined output across active assembly lines</p>
          </div>
        </div>
        <div className="card-body">
          <div className="chart-container-sm">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={hourlyOutputData} margin={{ top: 8, right: 16, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="hour" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis domain={[160, 260]} tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: 10,
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="units" name="Actual Units" stroke="#2563EB" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="target" name="Hourly Target" stroke="#0F766E" strokeDasharray="5 5" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Work Center Status</h2>
            <p className="card-subtitle">Current shift execution and line efficiency</p>
          </div>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Line</th>
                <th>Product Family</th>
                <th>Shift</th>
                <th>Lead Operator</th>
                <th>Output / Target</th>
                <th>OEE</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {productionLines.map((line) => (
                <tr key={line.id}>
                  <td>
                    <div className="cell-primary">{line.name}</div>
                    <div className="cell-sub">{line.id}</div>
                  </td>
                  <td>{line.product}</td>
                  <td>{line.shift}</td>
                  <td>{line.operator}</td>
                  <td className="cell-mono">
                    {line.output.toLocaleString()} / {line.target.toLocaleString()}
                  </td>
                  <td>
                    <ProgressBar value={Math.round(line.oee)} status={line.oee >= 90 ? 'On Track' : line.oee >= 75 ? 'In Progress' : 'At Risk'} />
                  </td>
                  <td><StatusBadge status={line.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
