import React, { createContext, useContext, useState, useCallback, useRef } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [activePage, setActivePage] = useState('map');
  const [fontScale, setFontScale] = useState(1);
  const [showFsBar, setShowFsBar] = useState(false);
  const [showAlerts, setShowAlerts] = useState(false);
  const [modalData, setModalData] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const [routeMode, setRouteMode] = useState('wheelchair');
  const [slowed, setSlowed] = useState(false);
  const [nightSafe, setNightSafe] = useState(false);
  const [batterySaver, setBatterySaver] = useState(false);
  const [voiceOn, setVoiceOn] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState('library');
  const [mapFocusMode, setMapFocusMode] = useState(false);
  const [showRouteBar, setShowRouteBar] = useState(false);
  const [routeInfo, setRouteInfo] = useState(null);
  const [fromSelect, setFromSelect] = useState('you');
  const toastTimer = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMessage(''), 2800);
  }, []);

  const openModal = useCallback((icon, title, body, type = '') => {
    setModalData({ icon, title, body, type });
  }, []);

  const closeModal = useCallback(() => {
    setModalData(null);
  }, []);

  const switchPage = useCallback((page) => {
    setActivePage(page);
  }, []);

  const toggleAlerts = useCallback(() => {
    setShowAlerts(prev => !prev);
  }, []);

  const toggleFsBar = useCallback(() => {
    setShowFsBar(prev => !prev);
  }, []);

  const toggleMapFocus = useCallback(() => {
    setMapFocusMode(prev => !prev);
  }, []);

  const value = {
    activePage, switchPage,
    fontScale, setFontScale,
    showFsBar, toggleFsBar, setShowFsBar,
    showAlerts, toggleAlerts, setShowAlerts,
    modalData, openModal, closeModal,
    toastMessage, showToast,
    routeMode, setRouteMode,
    slowed, setSlowed,
    nightSafe, setNightSafe,
    batterySaver, setBatterySaver,
    voiceOn, setVoiceOn,
    selectedDestination, setSelectedDestination,
    mapFocusMode, toggleMapFocus, setMapFocusMode,
    showRouteBar, setShowRouteBar,
    routeInfo, setRouteInfo,
    fromSelect, setFromSelect,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
