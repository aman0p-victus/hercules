import React from 'react';
import { useApp } from '../context/AppContext';

export default function FontSizeBar() {
  const { showFsBar, fontScale, setFontScale, showToast } = useApp();

  const setFs = (scale) => {
    setFontScale(scale);
    document.documentElement.style.fontSize = (scale * 100) + '%';
    document.documentElement.style.setProperty('--phone-font-scale', String(scale));
    showToast('🔤 Text size set to ' + Math.round(scale * 100) + '%');
    try { localStorage.setItem('accessCampusFontScale', String(scale)); } catch(e) {}
  };

  if (!showFsBar) return null;

  return (
    <div className="fs-bar" id="fsBar">
      <span className="fs-label">Text Size</span>
      <button className={`fs-btn ${fontScale === 1 ? 'active' : ''}`} onClick={() => setFs(1)}>A</button>
      <button className={`fs-btn ${fontScale === 1.15 ? 'active' : ''}`} onClick={() => setFs(1.15)} style={{ fontSize: '13px' }}>A+</button>
      <button className={`fs-btn ${fontScale === 1.3 ? 'active' : ''}`} onClick={() => setFs(1.3)} style={{ fontSize: '15px' }}>A++</button>
      <button className={`fs-btn ${fontScale === 1.5 ? 'active' : ''}`} onClick={() => setFs(1.5)} style={{ fontSize: '17px' }}>A+++</button>
      <span style={{ marginLeft: 'auto', fontSize: '10px', color: 'var(--text3)' }}>For low vision</span>
    </div>
  );
}
