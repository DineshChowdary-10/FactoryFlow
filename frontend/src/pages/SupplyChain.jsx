import React from 'react';
import { Truck, PackageCheck, AlertTriangle, Clock } from 'lucide-react';
import { shipments, suppliers } from '../data/mockData';
import { StatusBadge, ProgressBar } from '../components/StatusBadge';
import { useApp } from '../context/AppContext';

export default function SupplyChain() {
  const { role } = useApp();
  const isInternal = role === 'internal';

  const kpis = [
    { label: 'Active Shipments', value: '18', trend: '5 arriving today', cls: 'up', icon: Truck, tone: 'blue' },
    { label: 'Supplier OTD', value: '96.2%', trend: '+1.8% vs Q3', cls: 'up', icon: PackageCheck, tone: 'green' },
    { label: 'Delayed Loads', value: '1', trend: 'NordMetal billet', cls: 'down', icon: AlertTriangle, tone: 'red' },
    { label: 'Avg Lead Time', value: '6.2d', trend: '-0.8d improved', cls: 'up', icon: Clock, tone: 'teal' },
  ];

  return (
    <div>
      <div className="page-header">
        <div className="page-title-group">
          <span className={`page-eyebrow ${isInternal ? '' : 'teal'}`}>
            {isInternal ? 'Procurement & Logistics' : 'Order Logistics & Shipments'}
          </span>
          <h1 className="page-title">{isInternal ? 'Supply Chain' : 'Shipments'}</h1>
          <p className="page-subtitle">
            Monitor inbound components, outbound dispatches, carrier ETAs, and supplier reliability.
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
                <span>Global network</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header">
          <div>
            <h2 className="card-title">Live Shipment Tracker</h2>
            <p className="card-subtitle">Current material and finished-goods movements</p>
          </div>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Shipment ID</th>
                <th>Supplier / Origin</th>
                <th>Material</th>
                <th>Quantity</th>
                <th>Carrier</th>
                <th>ETA</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {shipments.map((s) => (
                <tr key={s.id}>
                  <td className="cell-primary">{s.id}</td>
                  <td>{s.supplier}</td>
                  <td>{s.material}</td>
                  <td className="cell-mono">{s.qty}</td>
                  <td>{s.carrier}</td>
                  <td className="cell-mono">{s.eta}</td>
                  <td><StatusBadge status={s.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isInternal && (
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Supplier Scorecard</h2>
              <p className="card-subtitle">On-time delivery rate and average lead time</p>
            </div>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Supplier Name</th>
                  <th>Category</th>
                  <th>On-Time Delivery</th>
                  <th>Lead Time</th>
                  <th>Quality Rating</th>
                </tr>
              </thead>
              <tbody>
                {suppliers.map((sup) => (
                  <tr key={sup.name}>
                    <td className="cell-primary">{sup.name}</td>
                    <td>{sup.category}</td>
                    <td>
                      <ProgressBar value={Math.round(sup.otd)} status={sup.otd >= 95 ? 'Completed' : sup.otd >= 90 ? 'On Track' : 'At Risk'} />
                    </td>
                    <td className="cell-mono">{sup.leadDays} days</td>
                    <td><span className="badge badge-slate">{sup.rating} / 5.0</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
