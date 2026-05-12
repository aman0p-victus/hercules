import React from 'react';
import { useApp } from '../context/AppContext';

export default function TopBar() {
  const { toggleFsBar, toggleAlerts, switchPage } = useApp();

  return (
    <div className="topbar">
      <div className="brand">
        <div className="brand-logo">♿</div>
        <div>
          <div className="brand-name">Access<span>Campus</span></div>
          <div className="brand-sub">Parul University Goa</div>
        </div>
      </div>
      <div className="topbar-right">
        <div className="pill-btn" onClick={toggleFsBar}>🔤 Text</div>
        <div className="pill-btn" onClick={toggleAlerts}>
          🔔 <span id="alertCount" style={{ color: 'var(--red)', fontWeight: 700 }}>5</span>
        </div>
        <div className="pill-btn danger" onClick={() => switchPage('sos')}>🆘 SOS</div>
      </div>
    </div>
  );
}
