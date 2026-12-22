import React, { useMemo, useState } from 'react';
import {
  Bell,
  CheckCheck,
  AlertTriangle,
  Info,
  CheckCircle2,
  RefreshCw,
  Database,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Notifications() {
  const {
    notifications,
    unreadCount,
    notifError,
    fetchNotifications,
    markNotificationRead,
  } = useApp();

  const [tab, setTab] = useState('all'); // 'all' | 'unread' | 'read'

  const filtered = useMemo(() => {
    if (tab === 'unread') return notifications.filter((n) => !n.read);
    if (tab === 'read') return notifications.filter((n) => n.read);
    return notifications;
  }, [notifications, tab]);

  const handleMarkAllRead = async () => {
    const unread = notifications.filter((n) => !n.read);
    for (const item of unread) {
      await markNotificationRead(item.id);
    }
  };

  const renderIcon = (type) => {
    const t = (type || '').toLowerCase();
    if (t === 'warning' || t === 'alert' || t === 'risk') {
      return (
        <div className="kpi-icon amber" style={{ width: 34, height: 34 }}>
          <AlertTriangle size={17} />
        </div>
      );
    }
    if (t === 'error' || t === 'critical') {
      return (
        <div className="kpi-icon red" style={{ width: 34, height: 34 }}>
          <AlertTriangle size={17} />
        </div>
      );
    }
    if (t === 'success') {
      return (
        <div className="kpi-icon green" style={{ width: 34, height: 34 }}>
          <CheckCircle2 size={17} />
        </div>
      );
    }
    return (
      <div className="kpi-icon blue" style={{ width: 34, height: 34 }}>
        <Info size={17} />
      </div>
    );
  };

  const formatTime = (value) => {
    if (!value) return 'Just now';
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return String(value);
    return d.toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-title-group">
          <span className="page-eyebrow">Alerts & Activity Feed</span>
          <h1 className="page-title">Notifications</h1>
          <p className="page-subtitle">
            Stay up to date with project milestones, supply alerts, and quality approvals backed by MySQL.
          </p>
        </div>

        <div className="page-actions">
          <button type="button" className="btn btn-secondary" onClick={fetchNotifications}>
            <RefreshCw size={15} /> Refresh
          </button>
          {unreadCount > 0 && (
            <button type="button" className="btn btn-primary" onClick={handleMarkAllRead}>
              <CheckCheck size={16} /> Mark All Read ({unreadCount})
            </button>
          )}
        </div>
      </div>

      {notifError && (
        <div className="api-banner warning">
          <div className="api-banner-left">
            <Database size={18} />
            <span>
              <strong>Backend unavailable:</strong> {notifError}
            </span>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={fetchNotifications}>
            Retry
          </button>
        </div>
      )}

      <div className="card">
        <div className="toolbar">
          <div className="chip-group">
            <button
              type="button"
              className={`filter-chip ${tab === 'all' ? 'active' : ''}`}
              onClick={() => setTab('all')}
            >
              All ({notifications.length})
            </button>
            <button
              type="button"
              className={`filter-chip ${tab === 'unread' ? 'active' : ''}`}
              onClick={() => setTab('unread')}
            >
              Unread ({unreadCount})
            </button>
            <button
              type="button"
              className={`filter-chip ${tab === 'read' ? 'active' : ''}`}
              onClick={() => setTab('read')}
            >
              Read ({notifications.length - unreadCount})
            </button>
          </div>
          <span style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
            Synced via <span className="code-inline">GET /api/notifications</span>
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <Bell size={22} />
            </div>
            <div className="empty-title">No notifications to display</div>
            <div className="empty-desc">
              {notifError
                ? 'Connect the Spring Boot backend and MySQL to load notifications.'
                : 'You are all caught up in this category.'}
            </div>
          </div>
        ) : (
          <div>
            {filtered.map((item) => (
              <div key={item.id} className={`notif-item ${item.read ? '' : 'unread'}`}>
                <span className={`notif-unread-dot ${item.read ? 'read' : ''}`} />
                {renderIcon(item.type)}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span className="activity-title">{item.title}</span>
                    <span className={`badge ${item.read ? 'badge-slate' : 'badge-blue'}`}>
                      {item.read ? 'Read' : 'Unread'}
                    </span>
                    {item.type && (
                      <span className="badge badge-teal">{item.type}</span>
                    )}
                  </div>
                  <p className="activity-desc" style={{ marginTop: 4 }}>
                    {item.message}
                  </p>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 6 }}>
                    {formatTime(item.createdAt)}
                  </div>
                </div>
                {!item.read && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => markNotificationRead(item.id)}
                  >
                    Mark Read
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
