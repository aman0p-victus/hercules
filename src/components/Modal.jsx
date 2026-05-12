import React from 'react';
import { useApp } from '../context/AppContext';

export default function Modal() {
  const { modalData, closeModal, switchPage, selectedDestination, showToast } = useApp();
  const isOpen = !!modalData;

  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) closeModal();
  };

  const routeToModal = () => {
    closeModal();
    switchPage('map');
    showToast('♿ Navigating to route…');
  };

  const renderTags = () => {
    if (!modalData) return null;
    const { type } = modalData;
    const tags = [];
    if (type === 'ramp') tags.push(<span key="ramp" className="modal-tag" style={{ background:'rgba(0,230,118,.1)', color:'var(--green)', border:'1px solid rgba(0,230,118,.25)' }}>♿ Ramp</span>);
    if (type === 'elevator') tags.push(<span key="elev" className="modal-tag" style={{ background:'rgba(187,134,252,.1)', color:'var(--purple)', border:'1px solid rgba(187,134,252,.25)' }}>🛗 Elevator</span>);
    if (type === 'water') tags.push(<span key="water" className="modal-tag" style={{ background:'rgba(96,165,250,.1)', color:'#60a5fa', border:'1px solid rgba(96,165,250,.25)' }}>💧 Accessible height</span>);
    if (type === 'rest') tags.push(<span key="rest" className="modal-tag" style={{ background:'rgba(255,171,64,.1)', color:'var(--amber)', border:'1px solid rgba(255,171,64,.25)' }}>🌿 Rest Area</span>);
    if (type === 'medical') tags.push(<span key="med" className="modal-tag" style={{ background:'rgba(255,82,82,.1)', color:'var(--red)', border:'1px solid rgba(255,82,82,.25)' }}>🏥 Emergency</span>);
    if (type === 'wc') tags.push(<span key="wc" className="modal-tag" style={{ background:'rgba(244,143,177,.1)', color:'var(--pink)', border:'1px solid rgba(244,143,177,.25)' }}>🚻 Accessible WC</span>);
    return tags;
  };

  return (
    <div className={`modal-bg ${isOpen ? 'open' : ''}`} id="modalBg" onClick={handleBackdrop}>
      <div className="modal">
        <div className="modal-handle"></div>
        <div className="modal-icon" id="modalIcon">{modalData?.icon}</div>
        <div className="modal-title" id="modalTitle">{modalData?.title}</div>
        <div className="modal-tags" id="modalTags">{renderTags()}</div>
        <div className="modal-body" id="modalBody">{modalData?.body}</div>
        <div className="modal-actions">
          <button className="m-btn" onClick={closeModal}>Close</button>
          <button className="m-btn primary" onClick={routeToModal}>♿ Get Route</button>
        </div>
      </div>
    </div>
  );
}
