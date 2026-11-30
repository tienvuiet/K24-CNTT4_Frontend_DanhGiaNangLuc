import { createContext, useEffect, useState } from 'react';

export const ToastContext = createContext(() => {});

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <ToastContext.Provider value={(message) => setToast({ message })}>
      {children}
      <div className="toast-region" role="status" aria-live="polite">
        {toast && <p className="toast" data-testid="toast">{toast.message}</p>}
      </div>
    </ToastContext.Provider>
  );
}
