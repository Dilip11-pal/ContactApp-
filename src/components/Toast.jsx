import React, { useEffect } from "react";
import { Icon } from "./icons";

function ToastItem({ id, type, message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, 3500);

    return () => clearTimeout(timer);
  }, [id, onClose]);

  const getIconName = () => {
    switch (type) {
      case "success":
        return "check";
      case "danger":
        return "x";
      case "warning":
        return "info"; // Could use a custom info/warning icon
      case "info":
      default:
        return "info";
    }
  };

  return (
    <div className={`toast ${type}`}>
      <Icon name={getIconName()} size={18} />
      <span className="toast-message">{message}</span>
      <button className="toast-close-btn" onClick={() => onClose(id)}>
        <Icon name="x" size={14} />
      </button>
    </div>
  );
}

export default function Toast({ toasts, removeToast }) {
  if (toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          id={toast.id}
          type={toast.type}
          message={toast.message}
          onClose={removeToast}
        />
      ))}
    </div>
  );
}
