import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { notificationsApi } from '../services/api';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [role, setRole] = useState('internal'); // 'internal' | 'customer'
  const [globalSearch, setGlobalSearch] = useState('');
  const [notifications, setNotifications] = useState([]);
  const [notifError, setNotifError] = useState(null);
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const fetchNotifications = useCallback(async () => {
    try {
      const data = await notificationsApi.getAll();
      setNotifications(Array.isArray(data) ? data : []);
      setNotifError(null);
    } catch {
      setNotifError('Unable to reach backend notification service (http://localhost:8080).');
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const markNotificationRead = useCallback(
    async (id) => {
      try {
        const updated = await notificationsApi.markAsRead(id);
        setNotifications((prev) =>
          prev.map((n) => (n.id === id ? { ...n, ...updated, read: true } : n))
        );
        showToast('Notification marked as read', 'info');
      } catch {
        showToast('Failed to update notification in MySQL', 'error');
      }
    },
    [showToast]
  );

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        globalSearch,
        setGlobalSearch,
        notifications,
        unreadCount,
        notifError,
        fetchNotifications,
        markNotificationRead,
        toasts,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
