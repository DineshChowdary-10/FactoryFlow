import React from 'react';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ToastContainer() {
  const { toasts } = useApp();
  if (!toasts.length) return null;

  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast ${toast.type}`}>
          {toast.type === 'success' && <CheckCircle2 size={18} color="#4ADE80" />}
          {toast.type === 'error' && <AlertCircle size={18} color="#F87171" />}
          {toast.type === 'info' && <Info size={18} color="#60A5FA" />}
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
