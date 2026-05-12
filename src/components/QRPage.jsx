import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function QRPage() {
  const { activePage, showToast } = useApp();
  const [qrLoc, setQrLoc] = useState('Main Entrance · PUG-001');

  const selectQR = (name, id) => { setQrLoc(`${name} · ${id}`); showToast(`📍 QR set: ${name}`); };

  if (activePage !== 'qr') return <div className="page" id="page-qr"></div>;

  return (
    <div className="page active" id="page-qr">
      <div className="qr-page">
        <div className="qr-hero">
          <div className="qr-box">
            <svg viewBox="0 0 122 122" xmlns="http://www.w3.org/2000/svg" width="122" height="122">
              <rect width="122" height="122" fill="white"/>
              <rect x="7" y="7" width="35" height="35" rx="3" fill="#000"/><rect x="12" y="12" width="25" height="25" rx="2" fill="white"/><rect x="17" y="17" width="15" height="15" rx="1" fill="#000"/>
              <rect x="80" y="7" width="35" height="35" rx="3" fill="#000"/><rect x="85" y="12" width="25" height="25" rx="2" fill="white"/><rect x="90" y="17" width="15" height="15" rx="1" fill="#000"/>
              <rect x="7" y="80" width="35" height="35" rx="3" fill="#000"/><rect x="12" y="85" width="25" height="25" rx="2" fill="white"/><rect x="17" y="90" width="15" height="15" rx="1" fill="#000"/>
              <rect x="50" y="7" width="5" height="5" fill="#000"/><rect x="58" y="7" width="5" height="5" fill="#000"/><rect x="50" y="14" width="5" height="5" fill="#000"/>
              <rect x="65" y="7" width="5" height="5" fill="#000"/><rect x="65" y="14" width="5" height="5" fill="#000"/><rect x="58" y="21" width="5" height="5" fill="#000"/>
              <rect x="50" y="50" width="5" height="5" fill="#000"/><rect x="58" y="50" width="5" height="5" fill="#000"/><rect x="65" y="50" width="5" height="5" fill="#000"/>
              <rect x="72" y="50" width="5" height="5" fill="#000"/><rect x="50" y="58" width="5" height="5" fill="#000"/><rect x="65" y="58" width="5" height="5" fill="#000"/>
              <rect x="80" y="50" width="5" height="5" fill="#000"/><rect x="94" y="50" width="5" height="5" fill="#000"/>
            </svg>
          </div>
          <div className="qr-loc">{qrLoc}</div>
          <div className="qr-sub">Scan at any campus QR point to get your location + route</div>
          <button className="qr-scan-btn" onClick={() => showToast('📷 Camera — point at any campus QR code')}>Scan QR Code</button>
        </div>
        <div className="qr-list">
          <div className="sec-label">All QR Locations</div>
          {[
            ['🏛️','Main Entrance','Ramp: left side · 2 water outlets','PUG-001'],
            ['🎓','Academic Block A','Ramp: main entrance · Elevator · Water outlet','PUG-002'],
            ['🎓','Academic Block B','Ramp: east entrance','PUG-003'],
            ['📚','Library','Ramp: widest (140cm) · Garden rest area · Water','PUG-004'],
            ['🍽️','Cafeteria','Ramp: south side · Accessible parking nearby','PUG-005'],
            ['🏠','Hostel Block','Ramp: west (steep) · Elevator inside · Garden benches','PUG-006'],
            ['⚽','Sports Complex','Accessible west entrance · Lawn benches','PUG-007'],
            ['🏥','Medical Centre','24hr emergency · Defibrillator · Wheelchair access east','PUG-008'],
          ].map(([icon, name, detail, id]) => (
            <div className="qr-item" key={id} onClick={() => selectQR(name, id)}>
              <span className="qr-item-icon">{icon}</span>
              <div style={{ flex:1 }}><div className="qr-item-name">{name}</div><div style={{ fontSize:'10px', color:'var(--text3)' }}>{detail}</div></div>
              <span className="qr-item-id">{id}</span>
            </div>
          ))}
          <div className="qr-item" onClick={() => selectQR('Construction Zone A','PUG-CON-01')} style={{ borderColor:'rgba(255,171,64,.25)', background:'rgba(255,171,64,.05)' }}>
            <span className="qr-item-icon">⚠️</span>
            <div style={{ flex:1 }}><div className="qr-item-name" style={{ color:'var(--amber)' }}>Construction Zone A</div><div style={{ fontSize:'10px', color:'var(--text3)' }}>⚠ Detour via west path — adds 3 min</div></div>
            <span className="qr-item-id">PUG-CON-01</span>
          </div>
        </div>
      </div>
    </div>
  );
}
