import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { TrendingUp, Award, DollarSign, Layers } from 'lucide-react';
import { analyticsMonthlyData, plantComparisonData, defectPieData } from '../data/mockData';

const PIE_COLORS = ['#16A34A', '#D97706', '#DC2626'];

export default function Analytics() {
  const kpis = [
    { label: 'Plant OEE Index', value: '93.0%', trend: '+9 pts since Jul', cls: 'up', icon: TrendingUp, tone: 'blue' },
    { label: 'On-Time Delivery', value: '97.0%', trend: 'Record quarter', cls: 'up', icon: Award, tone: 'teal' },
    { label: 'Unit Cost Index', value: '92.0', trend: '-10% variance', cls: 'up', icon: DollarSign, tone: 'green' },
    { label: 'Capacity Utilization', value: '92.0%', trend: 'Optimal band', cls: 'up', icon: Layers, tone: 'navy' },
  ];

  return (
    <div>
      <div className="page-header">
        <div className="page-title-group">
          <span className="page-eyebrow">Executive Intelligence</span>
          <h1 className="page-title">Analytics</h1>
          <p className="page-subtitle">
            Cross-plant manufacturing KPIs, efficiency trends, delivery benchmarks, and yield mix.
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
                <span>H2 2026</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid-charts">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">OEE, Utilization & On-Time Delivery</h2>
              <p className="card-subtitle">6-month operational efficiency trajectory</p>
            </div>
          </div>
          <div className="card-body">
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analyticsMonthlyData} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[75, 100]} tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #E2E8F0' }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Area type="monotone" dataKey="otd" name="On-Time Delivery %" stroke="#0F766E" fill="#0F766E" fillOpacity={0.12} strokeWidth={2} />
                  <Area type="monotone" dataKey="oee" name="OEE %" stroke="#2563EB" fill="#2563EB" fillOpacity={0.14} strokeWidth={2.5} />
                  <Area type="monotone" dataKey="utilization" name="Utilization %" stroke="#14213D" fill="#14213D" fillOpacity={0.08} strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Production Yield Mix</h2>
              <p className="card-subtitle">Share of zero-defect pass vs. rework & scrap</p>
            </div>
          </div>
          <div className="card-body">
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={defectPieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={62}
                    outerRadius={96}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {defectPieData.map((entry, idx) => (
                      <Cell key={entry.name} fill={PIE_COLORS[idx]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => `${v}%`} contentStyle={{ borderRadius: 10, border: '1px solid #E2E8F0' }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Global Plant Comparison</h2>
            <p className="card-subtitle">Efficiency, quality, and delivery benchmarks by facility</p>
          </div>
        </div>
        <div className="card-body">
          <div className="chart-container-sm">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={plantComparisonData} margin={{ top: 8, right: 16, left: -12, bottom: 0 }} barGap={6}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="plant" tick={{ fill: '#172033', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis domain={[80, 100]} tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #E2E8F0' }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="efficiency" name="Efficiency %" fill="#14213D" radius={[5, 5, 0, 0]} maxBarSize={26} />
                <Bar dataKey="quality" name="Quality %" fill="#0F766E" radius={[5, 5, 0, 0]} maxBarSize={26} />
                <Bar dataKey="delivery" name="On-Time Delivery %" fill="#2563EB" radius={[5, 5, 0, 0]} maxBarSize={26} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
