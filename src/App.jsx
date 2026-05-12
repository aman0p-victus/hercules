import React, { useState, useEffect } from 'react';
import { AppProvider } from './context/AppContext';
import SplashScreen from './components/SplashScreen';
import TopBar from './components/TopBar';
import FontSizeBar from './components/FontSizeBar';
import TabBar from './components/TabBar';
import MapPage from './components/MapPage';
import FacilitiesPage from './components/FacilitiesPage';
import ElderlyPage from './components/ElderlyPage';
import VoicePage from './components/VoicePage';
import SOSPage from './components/SOSPage';
import QRPage from './components/QRPage';
import SettingsPage from './components/SettingsPage';
import AlertPanel from './components/AlertPanel';
import Modal from './components/Modal';
import Toast from './components/Toast';

function AppContent() {
  const [showSplash, setShowSplash] = useState(true);
  const [splashHiding, setSplashHiding] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setSplashHiding(true), 2600);
    const timer2 = setTimeout(() => setShowSplash(false), 3300);
    // Restore font scale from localStorage
    const saved = localStorage.getItem('accessCampusFontScale') || '1';
    document.documentElement.style.setProperty('--phone-font-scale', saved);
    document.documentElement.style.fontSize = (parseFloat(saved) * 100) + '%';
    return () => { clearTimeout(timer1); clearTimeout(timer2); };
  }, []);

  return (
    <>
      {showSplash && (
        <div id="splash" className={splashHiding ? 'hide' : ''}>
          <div className="splash-ring">
            <div className="splash-logo-inner">♿</div>
          </div>
          <div className="splash-wordmark">Access<span>Campus</span></div>
          <div className="splash-tagline">Navigate Without Barriers</div>
          <div className="splash-univ">Parul University, Goa</div>
          <div className="splash-progress"><div className="splash-fill"></div></div>
        </div>
      )}
      <div id="app" className={showSplash ? '' : 'visible'}>
        <TopBar />
        <FontSizeBar />
        <TabBar />
        <MapPage />
        <FacilitiesPage />
        <ElderlyPage />
        <VoicePage />
        <SOSPage />
        <QRPage />
        <SettingsPage />
      </div>
      <AlertPanel />
      <Modal />
      <Toast />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
