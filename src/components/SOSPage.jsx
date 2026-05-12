import React from 'react';
import { useApp } from '../context/AppContext';

export default function SOSPage() {
  const { activePage, showToast, switchPage } = useApp();

  if (activePage !== 'sos') return <div className="page sos-tab" id="page-sos"></div>;

  return (
    <div className="page active sos-tab" id="page-sos">
      <div className="sos-page">
        <div className="sos-banner">
          <h2>🆘 Emergency Help</h2>
          <p>Press the button to instantly alert campus security. Volunteers and medical support available on campus.</p>
        </div>
        <a className="sos-btn" href="tel:18001231104">
          <div className="sos-ring"></div>
          <span className="si">🆘</span>
          <span>CALL HELP</span>
          <span style={{ fontSize:'10px', opacity:.8 }}>1800-890-9090</span>
        </a>
        <div className="sos-grid">
          <a className="sos-opt" href="tel:18001231104"><span className="oi">🔒</span><span className="ot">Security</span><span className="os">Campus desk</span></a>
          <a className="sos-opt" href="tel:18001231104"><span className="oi">🏥</span><span className="ot">Medical</span><span className="os">Health centre</span></a>
          <div className="sos-opt" onClick={() => { switchPage('voice'); showToast('🎙️ Voice SOS activated'); }}><span className="oi">🎙️</span><span className="ot">Voice SOS</span><span className="os">Speak to alert</span></div>
          <a className="sos-opt" href="https://wa.me/918886800391?text=I+need+accessibility+help+at+Parul+University+Goa" target="_blank" rel="noopener noreferrer"><span className="oi">💬</span><span className="ot">WhatsApp</span><span className="os">Message help</span></a>
        </div>
        <div className="vol-section">
          <div className="sec-label">Online Volunteers</div>
          <div className="vol-card" onClick={() => showToast('📨 Alert sent to Priya!')}><div className="vol-av" style={{ background:'rgba(0,212,232,.15)', color:'var(--cyan)' }}>P</div><div className="vol-info"><div className="vol-name">Priya Naik</div><div className="vol-detail">Near Library · Student Volunteer</div></div><div className="vol-status"><div className="sdot"></div><span style={{ color:'var(--green)' }}>Online</span></div></div>
          <div className="vol-card" onClick={() => showToast('📨 Alert sent to Rahul!')}><div className="vol-av" style={{ background:'rgba(0,230,118,.15)', color:'var(--green)' }}>R</div><div className="vol-info"><div className="vol-name">Rahul Dessai</div><div className="vol-detail">Academic Block · Student Volunteer</div></div><div className="vol-status"><div className="sdot"></div><span style={{ color:'var(--green)' }}>Online</span></div></div>
          <div className="vol-card" onClick={() => showToast('📨 Alert queued for Meera — busy')}><div className="vol-av" style={{ background:'rgba(255,171,64,.15)', color:'var(--amber)' }}>M</div><div className="vol-info"><div className="vol-name">Meera Fernandes</div><div className="vol-detail">Cafeteria area · Student Volunteer</div></div><div className="vol-status"><div className="sdot busy"></div><span style={{ color:'var(--amber)' }}>Busy · 5min</span></div></div>
          <div className="vol-card" onClick={() => showToast('📨 Alert sent to Prof. Kamat!')}><div className="vol-av" style={{ background:'rgba(187,134,252,.15)', color:'var(--purple)' }}>K</div><div className="vol-info"><div className="vol-name">Prof. R. Kamat</div><div className="vol-detail">Staff Coordinator · Admin Block</div></div><div className="vol-status"><div className="sdot"></div><span style={{ color:'var(--green)' }}>Online</span></div></div>
        </div>
      </div>
    </div>
  );
}
