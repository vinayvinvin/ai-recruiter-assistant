import React, { useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import './Toast.css';

const ICONS = {
  error:   '✕',
  warning: '⚠',
  success: '✓',
  info:    'ℹ',
};

function ToastItem({ toast, onRemove }) {
  useEffect(() => {
    const t = setTimeout(() => onRemove(toast.id), toast.duration || 5000);
    return () => clearTimeout(t);
  }, [toast.id, toast.duration, onRemove]);

  return (
    <div className={`toast-item toast-${toast.type} animate-slideInRight`} role="alert">
      <span className="toast-icon">{ICONS[toast.type] || 'ℹ'}</span>
      <div className="toast-body">
        {toast.title && <div className="toast-title">{toast.title}</div>}
        <div className="toast-message">{toast.message}</div>
      </div>
      <button className="toast-close" onClick={() => onRemove(toast.id)} aria-label="Dismiss notification">×</button>
    </div>
  );
}

export default function Toast() {
  const { toasts, removeToast } = useAppContext();
  if (!toasts || toasts.length === 0) return null;
  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map(t => (
        <ToastItem key={t.id} toast={t} onRemove={removeToast} />
      ))}
    </div>
  );
}
