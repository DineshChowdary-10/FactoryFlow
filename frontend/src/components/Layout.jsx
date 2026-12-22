import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  Factory,
  ShieldCheck,
  Truck,
  Headphones,
  FileText,
  BarChart3,
  Bell,
  Settings,
  Search,
  Menu,
  X,
  Building2,
  UserCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const INTERNAL_NAV = [
  {
    section: 'Overview',
    items: [
      { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
      { to: '/projects', label: 'Projects', icon: FolderKanban },
    ],
  },
  {
    section: 'Operations',
    items: [
      { to: '/production', label: 'Production', icon: Factory },
      { to: '/quality', label: 'Quality', icon: ShieldCheck },
      { to: '/supply-chain', label: 'Supply Chain', icon: Truck },
      { to: '/after-sales', label: 'After-Sales', icon: Headphones },
    ],
  },
  {
    section: 'Intelligence',
    items: [
      { to: '/documents', label: 'Documents', icon: FileText },
      { to: '/analytics', label: 'Analytics', icon: BarChart3 },
    ],
  },
  {
    section: 'System',
    items: [
      { to: '/notifications', label: 'Notifications', icon: Bell, badge: true },
      { to: '/settings', label: 'Settings', icon: Settings },
    ],
  },
];

const CUSTOMER_NAV = [
  {
    section: 'Customer Portal',
    items: [
      { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
      { to: '/projects', label: 'Projects & Milestones', icon: FolderKanban },
      { to: '/supply-chain', label: 'Shipments', icon: Truck },
      { to: '/quality', label: 'Quality Reports', icon: ShieldCheck },
      { to: '/after-sales', label: 'Service & Support', icon: Headphones },
      { to: '/documents', label: 'Documents', icon: FileText },
    ],
  },
  {
    section: 'Account',
    items: [
      { to: '/notifications', label: 'Notifications', icon: Bell, badge: true },
      { to: '/settings', label: 'Settings', icon: Settings },
    ],
  },
];

function FactoryLogo() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 20V10L9 13V10L15 13V6L21 9V20H3Z" fill="#FFFFFF" fillOpacity="0.95" />
      <rect x="6" y="16" width="3" height="4" rx="0.6" fill="#2563EB" />
      <rect x="11" y="16" width="3" height="4" rx="0.6" fill="#2563EB" />
      <rect x="16" y="14" width="3" height="6" rx="0.6" fill="#0F766E" />
    </svg>
  );
}

export default function Layout() {
  const { role, setRole, globalSearch, setGlobalSearch, unreadCount } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const isInternal = role === 'internal';
  const navGroups = isInternal ? INTERNAL_NAV : CUSTOMER_NAV;

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter' && globalSearch.trim()) {
      navigate('/projects');
    }
  };

  return (
    <div className="app-shell">
      <div
        className={`sidebar-backdrop ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-mark">
            <FactoryLogo />
          </div>
          <div className="brand-text">
            <span className="brand-name">FACTORYFLOW</span>
            <span className="brand-tagline">Manufacturing Platform</span>
          </div>
          <button
            type="button"
            className="menu-toggle"
            style={{ marginLeft: 'auto', color: '#fff', borderColor: 'rgba(255,255,255,0.2)' }}
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation"
          >
            <X size={16} />
          </button>
        </div>

        <nav className="sidebar-scroll" aria-label="Main navigation">
          {navGroups.map((group) => (
            <div key={group.section}>
              <div className="nav-section-label">{group.section}</div>
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <Icon size={18} strokeWidth={1.9} />
                    <span>{item.label}</span>
                    {item.badge && unreadCount > 0 && (
                      <span className="nav-badge">{unreadCount}</span>
                    )}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-role-card">
            <div
              className="sidebar-avatar"
              style={{ background: isInternal ? '#2563EB' : '#0F766E' }}
            >
              {isInternal ? 'EV' : 'AR'}
            </div>
            <div className="sidebar-user-meta">
              <div className="sidebar-user-name">
                {isInternal ? 'Elena Vance' : 'Apex Robotics'}
              </div>
              <div className="sidebar-user-role">
                {isInternal ? 'Plant Operations Lead' : 'External Customer Portal'}
              </div>
            </div>
          </div>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="menu-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={18} />
            </button>

            <div className="topbar-search">
              <Search size={16} />
              <input
                type="text"
                placeholder="Search projects, customers, owners..."
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                onKeyDown={handleSearchKeyDown}
              />
            </div>
          </div>

          <div className="topbar-right">
            <div className="role-switcher" role="group" aria-label="Switch user role">
              <button
                type="button"
                className={`role-btn ${isInternal ? 'active' : ''}`}
                onClick={() => setRole('internal')}
                title="Internal User View"
              >
                <Building2 size={14} />
                <span>Internal User</span>
              </button>
              <button
                type="button"
                className={`role-btn ${!isInternal ? 'active customer' : ''}`}
                onClick={() => setRole('customer')}
                title="Customer User View"
              >
                <UserCheck size={14} />
                <span>Customer User</span>
              </button>
            </div>

            <button
              type="button"
              className="icon-btn"
              onClick={() => navigate('/notifications')}
              aria-label={`Notifications (${unreadCount} unread)`}
              title="Notifications"
            >
              <Bell size={18} />
              {unreadCount > 0 && <span className="notif-dot" />}
            </button>

            <div className="profile-chip">
              <div className={`profile-avatar ${isInternal ? '' : 'customer'}`}>
                {isInternal ? 'EV' : 'AR'}
              </div>
              <div className="profile-info">
                <span className="profile-name">
                  {isInternal ? 'Elena Vance' : 'Apex Robotics'}
                </span>
                <span className="profile-sub">
                  {isInternal ? 'Internal Admin' : 'Customer Account'}
                </span>
              </div>
            </div>
          </div>
        </header>

        <main className="content-wrapper">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
