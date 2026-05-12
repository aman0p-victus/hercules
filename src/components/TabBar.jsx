import React from 'react';
import { useApp } from '../context/AppContext';

const tabs = [
  { id: 'map', icon: '🗺️', label: 'Map' },
  { id: 'facilities', icon: '🏢', label: 'Facilities' },
  { id: 'elderly', icon: '🧓', label: 'Elderly' },
  { id: 'voice', icon: '🎙️', label: 'Voice' },
  { id: 'sos', icon: '🆘', label: 'SOS', isSos: true },
  { id: 'qr', icon: '📷', label: 'QR' },
  { id: 'settings', icon: '⚙️', label: 'Settings' },
];

export default function TabBar() {
  const { activePage, switchPage } = useApp();

  return (
    <div className="tabs">
      {tabs.map(tab => (
        <div
          key={tab.id}
          className={`tab ${tab.isSos ? 'sos-tab' : ''} ${activePage === tab.id ? 'active' : ''}`}
          data-page={tab.id}
          onClick={() => switchPage(tab.id)}
        >
          <span className="ti">{tab.icon}</span>
          {tab.label}
          {tab.isSos && <div className="tab-badge"></div>}
        </div>
      ))}
    </div>
  );
}
