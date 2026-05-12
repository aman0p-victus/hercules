import React from 'react';
import { useApp } from '../context/AppContext';

export default function AlertPanel() {
  const { showAlerts, toggleAlerts } = useApp();

  return (
    <div className={`alert-panel ${showAlerts ? 'open' : ''}`} id="alertPanel">
      <div className="alert-panel-head">
        <div className="alert-panel-title">🔔 Campus Alerts</div>
        <div className="alert-close" onClick={toggleAlerts}>✕</div>
      </div>
      <div className="alert-list">
        <div className="alert-item danger">
          <div className="alert-item-head">⚠️ Construction Zone Active</div>
          <div className="alert-item-body">East path between Academic Block B and Cafeteria is closed. Use west detour via Central Quad. Adds ~3 min.</div>
          <div className="alert-time">Today · 08:00 AM</div>
        </div>
        <div className="alert-item warn">
          <div className="alert-item-head">🛗 Elevator Maintenance</div>
          <div className="alert-item-body">Hostel Block elevator scheduled maintenance 2–4 PM today. Use staircase or Academic Block elevator as alternate.</div>
          <div className="alert-time">Today · 09:15 AM</div>
        </div>
        <div className="alert-item info">
          <div className="alert-item-head">💧 Water Outlet — Cafeteria</div>
          <div className="alert-item-body">Water outlet near cafeteria entrance temporarily out of service. Next nearest: Central Quad (80m).</div>
          <div className="alert-time">Today · 10:30 AM</div>
        </div>
        <div className="alert-item warn">
          <div className="alert-item-head">👥 Crowd Density High — Canteen</div>
          <div className="alert-item-body">Canteen area is crowded right now. Wheelchair users and elderly visitors should use the Library Garden rest route or visit after 15 minutes.</div>
          <div className="alert-time">Live · AI Crowd Monitor</div>
        </div>
        <div className="alert-item info">
          <div className="alert-item-head">🌙 Night Safe Route Ready</div>
          <div className="alert-item-body">After evening hours, routes prefer well-lit paths near security desk, medical centre, and main entrance.</div>
          <div className="alert-time">Auto mode · 06:30 PM onward</div>
        </div>
      </div>
    </div>
  );
}
