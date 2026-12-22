import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FolderKanban,
  CheckCircle2,
  AlertTriangle,
  Gauge,
  ShieldCheck,
  Truck,
  ArrowRight,
  RefreshCw,
  Activity,
  Plus,
  Database,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { dashboardApi, projectsApi } from '../services/api';
import {
  projectPerformanceData,
  productionOutputData,
  recentActivities,
  upcomingMilestones,
} from '../data/mockData';
import { StatusBadge, ProgressBar } from '../components/StatusBadge';
import { useApp } from '../context/AppContext';

export default function Dashboard() {
  const { role } = useApp();
  const isInternal = role === 'internal';

  const [summary, setSummary] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const [dashData, projData] = await Promise.all([
        dashboardApi.getSummary(),
        projectsApi.getAll(),
      ]);
      setSummary(dashData);
      setProjects(Array.isArray(projData) ? projData : []);
      setApiError(null);
    } catch {
      setSummary(null);
      setProjects([]);
      setApiError(
        'Spring Boot API is unreachable at http://localhost:8080. Start MySQL and the backend to display live project metrics.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const activeProjects = summary?.activeProjects ?? '—';
  const completedProjects = summary?.completedProjects ?? '—';
  const atRiskProjects = summary?.atRiskProjects ?? '—';
  const productionEfficiency = summary ? `${summary.productionEfficiency}%` : '—';
  const qualityPerformance = summary ? `${summary.qualityPerformance}%` : '—';
  const onTimeDelivery = summary ? `${summary.onTimeDelivery}%` : '—';

  const recentProjects = projects.slice(0, 6);

  const kpis = isInternal
    ? [
        {
          label: 'Active Projects',
          value: activeProjects,
          trend: '+12% vs last mo',
          trendClass: 'up',
          icon: FolderKanban,
          tone: 'blue',
          meta: 'MySQL live count',
        },
        {
          label: 'Completed Projects',
          value: completedProjects,
          trend: 'Q4 deliveries',
          trendClass: 'up',
          icon: CheckCircle2,
          tone: 'green',
          meta: 'Closed & accepted',
        },
        {
          label: 'Projects At Risk',
          value: atRiskProjects,
          trend: apiError ? 'API offline' : atRiskProjects > 0 ? 'Needs attention' : 'All clear',
          trendClass: apiError ? 'warn' : atRiskProjects > 0 ? 'down' : 'up',
          icon: AlertTriangle,
          tone: 'red',
          meta: 'Schedule / material',
        },
        {
          label: 'Production Efficiency',
          value: productionEfficiency,
          trend: apiError ? 'API offline' : '+2.4% OEE',
          trendClass: apiError ? 'warn' : 'up',
          icon: Gauge,
          tone: 'navy',
          meta: 'Target: 92.0%',
        },
        {
          label: 'Quality Performance',
          value: qualityPerformance,
          trend: apiError ? 'API offline' : 'First Pass Yield',
          trendClass: apiError ? 'warn' : 'up',
          icon: ShieldCheck,
          tone: 'teal',
          meta: 'ISO 9001 compliant',
        },
        {
          label: 'On-Time Delivery',
          value: onTimeDelivery,
          trend: apiError ? 'API offline' : '+1.8% QoQ',
          trendClass: apiError ? 'warn' : 'up',
          icon: Truck,
          tone: 'amber',
          meta: 'Freight & dispatch',
        },
      ]
    : [
        {
          label: 'My Active Programs',
          value: activeProjects,
          trend: 'In manufacturing',
          trendClass: 'up',
          icon: FolderKanban,
          tone: 'teal',
          meta: 'Live order tracker',
        },
        {
          label: 'Delivered Programs',
          value: completedProjects,
          trend: 'Signed off',
          trendClass: 'up',
          icon: CheckCircle2,
          tone: 'green',
          meta: 'Accepted units',
        },
        {
          label: 'Milestones At Risk',
          value: atRiskProjects,
          trend: 'Flagged for review',
          trendClass: atRiskProjects > 0 ? 'warn' : 'up',
          icon: AlertTriangle,
          tone: 'amber',
          meta: 'Proactive updates',
        },
        {
          label: 'Quality Pass Rate',
          value: qualityPerformance,
          trend: apiError ? 'API offline' : 'Batch verified',
          trendClass: apiError ? 'warn' : 'up',
          icon: ShieldCheck,
          tone: 'blue',
          meta: 'FAI & final QA',
        },
        {
          label: 'On-Time Shipments',
          value: onTimeDelivery,
          trend: apiError ? 'API offline' : 'Carrier SLA met',
          trendClass: apiError ? 'warn' : 'up',
          icon: Truck,
          tone: 'green',
          meta: 'Global logistics',
        },
        {
          label: 'Service SLA Health',
          value: '99.2%',
          trend: '4.1h avg response',
          trendClass: 'up',
          icon: Activity,
          tone: 'navy',
          meta: 'After-sales support',
        },
      ];

  const activityToneStyle = (tone) => {
    const map = {
      green: { bg: '#F0FDF4', color: '#16A34A' },
      amber: { bg: '#FFFBEB', color: '#D97706' },
      blue: { bg: '#EFF6FF', color: '#2563EB' },
      teal: { bg: '#F0FDFA', color: '#0F766E' },
      navy: { bg: '#EEF1F6', color: '#14213D' },
    };
    return map[tone] || map.blue;
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-title-group">
          <span className={`page-eyebrow ${isInternal ? '' : 'teal'}`}>
            {isInternal ? 'Executive Operations Overview' : 'Customer Portal Overview'}
          </span>
          <h1 className="page-title">
            {isInternal ? 'Manufacturing Dashboard' : 'Welcome back, Apex Robotics'}
          </h1>
          <p className="page-subtitle">
            {isInternal
              ? 'Real-time visibility into active projects, line efficiency, quality, and deliveries.'
              : 'Track your manufacturing programs, upcoming milestones, quality reports, and shipments.'}
          </p>
        </div>

        <div className="page-actions">
          <button type="button" className="btn btn-secondary" onClick={loadData}>
            <RefreshCw size={15} /> Refresh
          </button>
          {isInternal && (
            <Link to="/projects?new=1" className="btn btn-primary">
              <Plus size={16} /> New Project
            </Link>
          )}
        </div>
      </div>

      {apiError && (
        <div className="api-banner warning">
          <div className="api-banner-left">
            <Database size={18} />
            <span>
              <strong>Backend not connected:</strong> {apiError}
            </span>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={loadData}>
            Retry
          </button>
        </div>
      )}

      <div className="kpi-grid">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="kpi-card">
              <div className="kpi-top">
                <div>
                  <div className="kpi-label">{kpi.label}</div>
                  <div className="kpi-value" style={{ marginTop: 8 }}>
                    {loading ? '…' : kpi.value}
                  </div>
                </div>
                <div className={`kpi-icon ${kpi.tone}`}>
                  <Icon size={20} strokeWidth={2} />
                </div>
              </div>
              <div className="kpi-footer">
                <span className={`kpi-trend ${kpi.trendClass}`}>{kpi.trend}</span>
                <span>{kpi.meta}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid-charts">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Project Performance</h2>
              <p className="card-subtitle">Planned vs. actual completion index (6-month trend)</p>
            </div>
            <span className="badge badge-blue">Demo Telemetry</span>
          </div>
          <div className="card-body">
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={projectPerformanceData} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                  <defs>
                    <linearGradient id="actualFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.22} />
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="plannedFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0F766E" stopOpacity={0.14} />
                      <stop offset="95%" stopColor="#0F766E" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[55, 100]} tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E2E8F0',
                      borderRadius: 10,
                      boxShadow: '0 8px 20px rgba(20,33,61,0.08)',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Area
                    type="monotone"
                    dataKey="planned"
                    name="Planned (%)"
                    stroke="#0F766E"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#plannedFill)"
                  />
                  <Area
                    type="monotone"
                    dataKey="actual"
                    name="Actual (%)"
                    stroke="#2563EB"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#actualFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Production Output by Line</h2>
              <p className="card-subtitle">Units produced vs. shift target across active lines</p>
            </div>
            <Link to="/production" className="btn btn-ghost btn-sm">
              Details <ArrowRight size={14} />
            </Link>
          </div>
          <div className="card-body">
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={productionOutputData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }} barGap={6}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="line" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E2E8F0',
                      borderRadius: 10,
                      boxShadow: '0 8px 20px rgba(20,33,61,0.08)',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="target" name="Target Units" fill="#CBD5E1" radius={[5, 5, 0, 0]} maxBarSize={24} />
                  <Bar dataKey="output" name="Actual Output" fill="#14213D" radius={[5, 5, 0, 0]} maxBarSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      <div className="grid-side">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Recent Activities</h2>
              <p className="card-subtitle">Latest plant, QA, and project updates</p>
            </div>
            <Link to="/notifications" className="btn btn-ghost btn-sm">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="card-body-flush">
            <div className="activity-list">
              {recentActivities.map((item) => {
                const st = activityToneStyle(item.tone);
                return (
                  <div key={item.id} className="activity-item">
                    <div className="activity-icon" style={{ background: st.bg, color: st.color }}>
                      <Activity size={16} />
                    </div>
                    <div className="activity-body">
                      <div className="activity-title">{item.title}</div>
                      <div className="activity-desc">{item.description}</div>
                    </div>
                    <span className="activity-time">{item.time}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Upcoming Milestones</h2>
              <p className="card-subtitle">Key customer and factory acceptance gates</p>
            </div>
            <Link to="/projects" className="btn btn-ghost btn-sm">
              Projects <ArrowRight size={14} />
            </Link>
          </div>
          <div className="card-body-flush">
            <div className="milestone-list">
              {upcomingMilestones.map((m) => (
                <div key={m.id} className="milestone-item">
                  <div className="milestone-date-box">
                    <span className="milestone-month">{m.month}</span>
                    <span className="milestone-day">{m.day}</span>
                  </div>
                  <div className="milestone-info">
                    <div className="milestone-title">{m.title}</div>
                    <div className="milestone-sub">
                      {m.project} • {m.owner}
                    </div>
                  </div>
                  <StatusBadge status={m.status} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Recent Projects</h2>
            <p className="card-subtitle">
              Live records retrieved from MySQL (<span className="code-inline">factoryflow_db</span>)
            </p>
          </div>
          <Link to="/projects" className="btn btn-secondary btn-sm">
            Manage All Projects <ArrowRight size={14} />
          </Link>
        </div>
        <div className="table-wrap">
          {loading ? (
            <div className="empty-state">
              <div className="spinner" />
              <span className="empty-desc">Loading projects from Spring Boot API...</span>
            </div>
          ) : recentProjects.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <FolderKanban size={22} />
              </div>
              <div className="empty-title">
                {apiError ? 'No live data available yet' : 'No projects found'}
              </div>
              <div className="empty-desc">
                {apiError
                  ? 'Start MySQL and the Spring Boot backend to view and manage persisted projects.'
                  : 'Create your first manufacturing project in the Projects module.'}
              </div>
              {isInternal && !apiError && (
                <Link to="/projects?new=1" className="btn btn-primary btn-sm" style={{ marginTop: 6 }}>
                  <Plus size={14} /> Add Project
                </Link>
              )}
            </div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Project Name</th>
                  <th>Customer</th>
                  <th>Owner</th>
                  <th>Status</th>
                  <th>Progress</th>
                  <th>Due Date</th>
                </tr>
              </thead>
              <tbody>
                {recentProjects.map((proj) => (
                  <tr key={proj.id}>
                    <td>
                      <div className="cell-primary">{proj.projectName}</div>
                      <div className="cell-sub">PRJ-{String(proj.id).padStart(3, '0')}</div>
                    </td>
                    <td>{proj.customerName}</td>
                    <td>{proj.owner}</td>
                    <td>
                      <StatusBadge status={proj.status} />
                    </td>
                    <td>
                      <ProgressBar value={proj.progress} status={proj.status} />
                    </td>
                    <td className="cell-mono">{proj.dueDate || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
