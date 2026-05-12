import React from 'react';
import { useApp } from '../context/AppContext';

export default function SettingsPage() {
  const { activePage, showToast, toggleFsBar } = useApp();

  const toggleHighContrast = (e) => {
    const toggle = e.currentTarget;
    toggle.classList.toggle('on');
    if (toggle.classList.contains('on')) {
      document.documentElement.style.setProperty('--text', '#ffffff');
      document.documentElement.style.setProperty('--text2', '#d0d8e4');
      document.documentElement.style.setProperty('--surface', '#0a0f14');
      showToast('👁️ High contrast enabled');
    } else {
      document.documentElement.style.removeProperty('--text');
      document.documentElement.style.removeProperty('--text2');
      document.documentElement.style.removeProperty('--surface');
      showToast('👁️ High contrast disabled');
    }
  };

  const safeNightMode = () => {
    document.body.classList.toggle('night-safe');
    showToast('🌙 Night safe-route mode toggled');
  };

  const batterySaverMode = () => {
    document.body.classList.toggle('battery-mode');
    showToast('🔋 Battery saver toggled');
  };

  if (activePage !== 'settings') return <div className="page" id="page-settings"></div>;

  return (
    <div className="page active" id="page-settings">
      <div className="settings-page">
        <div className="sec-label">Accessibility Profile</div>
        <div className="sg">
          <div className="si-row"><span className="si-ico">♿</span><div className="si-info"><div className="si-title">Wheelchair Mode</div><div className="si-sub">Avoid stairs, use ramps and elevators only</div></div><div className="toggle on" onClick={e => e.currentTarget.classList.toggle('on')}></div></div>
          <div className="si-row"><span className="si-ico">🐢</span><div className="si-info"><div className="si-title">Slow Pace / Elderly Mode</div><div className="si-sub">Shorter routes, more rest stops, gentler grades</div></div><div className="toggle" onClick={e => e.currentTarget.classList.toggle('on')}></div></div>
          <div className="si-row"><span className="si-ico">👁️</span><div className="si-info"><div className="si-title">Visual Aid Mode</div><div className="si-sub">Higher contrast, larger tap targets</div></div><div className="toggle" onClick={toggleHighContrast}></div></div>
          <div className="si-row"><span className="si-ico">🔤</span><div className="si-info"><div className="si-title">Large Text Mode</div><div className="si-sub">Increase font size throughout the app</div></div><div className="toggle" onClick={e => { toggleFsBar(); e.currentTarget.classList.toggle('on'); }}></div></div>
          <div className="si-row"><span className="si-ico">📳</span><div className="si-info"><div className="si-title">Haptic Feedback</div><div className="si-sub">Vibrate on turns and alerts</div></div><div className="toggle on" onClick={e => e.currentTarget.classList.toggle('on')}></div></div>
        </div>
        <div className="sec-label">Navigation</div>
        <div className="sg">
          <div className="si-row"><span className="si-ico">🔊</span><div className="si-info"><div className="si-title">Voice Guidance</div><div className="si-sub">Audio turn-by-turn directions (en-IN)</div></div><div className="toggle on" onClick={e => e.currentTarget.classList.toggle('on')}></div></div>
          <div className="si-row"><span className="si-ico">⚠️</span><div className="si-info"><div className="si-title">Construction Warnings</div><div className="si-sub">Alert when route passes construction zones</div></div><div className="toggle on" onClick={e => e.currentTarget.classList.toggle('on')}></div></div>
          <div className="si-row"><span className="si-ico">💧</span><div className="si-info"><div className="si-title">Water Outlet Reminders</div><div className="si-sub">Announce water outlets along route</div></div><div className="toggle on" onClick={e => e.currentTarget.classList.toggle('on')}></div></div>
          <div className="si-row"><span className="si-ico">🌿</span><div className="si-info"><div className="si-title">Rest Stop Suggestions</div><div className="si-sub">Suggest rest areas if journey &gt;10 min</div></div><div className="toggle on" onClick={e => e.currentTarget.classList.toggle('on')}></div></div>
        </div>
        <div className="sec-label">Alerts</div>
        <div className="sg">
          <div className="si-row"><span className="si-ico">🛗</span><div className="si-info"><div className="si-title">Elevator Out-of-Service Alerts</div><div className="si-sub">Notify immediately if an elevator goes offline</div></div><div className="toggle on" onClick={e => e.currentTarget.classList.toggle('on')}></div></div>
          <div className="si-row"><span className="si-ico">🆘</span><div className="si-info"><div className="si-title">SOS Confirmation</div><div className="si-sub">Confirm before sending emergency alert</div></div><div className="toggle on" onClick={e => e.currentTarget.classList.toggle('on')}></div></div>
        </div>
        <div className="sec-label">Smart Modes</div>
        <div className="sg">
          <div className="si-row" onClick={safeNightMode}><span className="si-ico">🌙</span><div className="si-info"><div className="si-title">Night Safe Route Mode</div><div className="si-sub">Prioritises lit paths, security desk and safer campus movement after evening.</div></div><div className="toggle"></div></div>
          <div className="si-row" onClick={batterySaverMode}><span className="si-ico">🔋</span><div className="si-info"><div className="si-title">Battery Saver Accessibility</div><div className="si-sub">Reduces motion and map brightness for longer emergency use.</div></div><div className="toggle"></div></div>
        </div>
        <div className="sec-label">About</div>
        <div className="sg">
          <div className="si-row"><span className="si-ico">🎓</span><div className="si-info"><div className="si-title">Parul University Goa</div><div className="si-sub">Near ONGC, Betul, Quepem — 403723</div></div></div>
          <div className="si-row"><span className="si-ico">📱</span><div className="si-info"><div className="si-title">AccessCampus v2.0</div><div className="si-sub">Built at Hackathon 2025 · Goa</div></div></div>
          <div className="si-row" onClick={() => showToast('🙌 Thank you for building for accessibility!')}><span className="si-ico">💙</span><div className="si-info"><div className="si-title">Built with purpose</div><div className="si-sub">Accessibility is not optional — it's fundamental.</div></div></div>
        </div>
      </div>
    </div>
  );
}
