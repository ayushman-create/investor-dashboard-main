import { useEffect } from "react";
import { createPortal } from "react-dom";
import "./Toast.css";

export default function Toast({ message, subtitle, type = "success", onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const toastContent = (
    <div className="em-toast" role="alert" aria-live="assertive">
      <div className="em-toast-icon">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 18.3333C14.6024 18.3333 18.3333 14.6024 18.3333 10C18.3333 5.39763 14.6024 1.66667 10 1.66667C5.39763 1.66667 1.66667 5.39763 1.66667 10C1.66667 14.6024 5.39763 18.3333 10 18.3333Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M7.5 10L9.16667 11.6667L12.5 8.33333" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div className="em-toast-content">
        <p className="em-toast-message">{message}</p>
        {subtitle && <p className="em-toast-subtitle">{subtitle}</p>}
      </div>
    </div>
  );

  return createPortal(toastContent, document.body);
}

