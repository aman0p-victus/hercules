import React from 'react';
import { useApp } from '../context/AppContext';
import { speak } from '../utils/voice';

export default function ElderlyPage() {
  const { activePage, openModal, showToast, switchPage, setRouteMode, setSlowed } = useApp();

  const requestBuggy = (pickup = 'your current location') => {
    showToast('🛺 Buggy request sent · ETA 4 min');
    speak(`Buggy request sent from ${pickup}. Estimated arrival is 4 minutes.`);
    switchPage('map');
  };

  if (activePage !== 'elderly') return <div className="page" id="page-elderly"></div>;

  return (
    <div className="page active" id="page-elderly">
      <div className="elderly-page">
        <div className="elderly-hero">
          <h2>🧓 Elderly-Friendly Guide</h2>
          <p>Curated slow-pace routes, rest stops, water outlets, and support contacts for seniors and those needing extra care on campus.</p>
        </div>
        <div className="elderly-content">
          <div className="sec-label">Campus at a Glance</div>
          <div className="eld-stat-row">
            <div className="eld-stat" onClick={() => showToast('19 benches across 5 rest areas')}><div className="esi">🌿</div><div className="esn">19</div><div className="esl">Benches</div></div>
            <div className="eld-stat" onClick={() => showToast('8 water outlets — all at accessible height')}><div className="esi">💧</div><div className="esn">8</div><div className="esl">Water Pts</div></div>
            <div className="eld-stat" onClick={() => showToast('6 ramps — gentlest grade is 6°')}><div className="esi">♿</div><div className="esn">6</div><div className="esl">Ramps</div></div>
          </div>

          <div className="sec-label">Real-Life Support</div>
          <div className="buggy-panel">
            <div className="eld-name">🛺 Elderly &amp; Mobility Buggy Service</div>
            <div className="eld-desc">For seniors, injured students, wheelchair users, and visitors who cannot walk long distances.</div>
            <div className="buggy-grid">
              <div className="buggy-card" onClick={() => requestBuggy('Main Entrance')}><div className="buggy-title">🛺 Nearest buggy</div><div className="buggy-sub">ETA 4 min · Driver Ramesh · Seat + wheelchair space</div></div>
              <div className="buggy-card" onClick={() => switchPage('map')}><div className="buggy-title">📍 Buggy stop</div><div className="buggy-sub">120m from you · Near Central Quad</div></div>
            </div>
            <button className="campus-action-btn" onClick={() => requestBuggy()}>Request Buggy Pickup</button>
          </div>
          <div className="parking-panel">
            <div className="eld-name">🅿️ Reserved Accessible Parking</div>
            <div className="eld-desc">4 reserved bays near the Main Entrance and 2 near Medical Centre. Wider parking slots, flat path access, security desk nearby.</div>
            <button className="campus-action-btn teal" onClick={() => switchPage('map')}>Navigate to Reserved Parking</button>
          </div>

          <div className="sec-label">Rest Stops</div>
          <div className="eld-list">
            <div className="eld-item" onClick={() => openModal('🌿','Central Quad Rest Area','4 shaded benches with backrests and armrests. Water outlet 5m away. Covered on 2 sides.','rest')}><div className="eld-ico">🌿</div><div className="eld-info"><div className="eld-name">Central Quad</div><div className="eld-desc">4 benches, shade, water outlet 5m, cooling fan. Most accessible rest stop on campus.</div><div className="eld-chips"><span className="eld-chip">Shade</span><span className="eld-chip">Water</span><span className="eld-chip">Level path</span></div></div><div className="eld-dist">80m</div></div>
            <div className="eld-item" onClick={() => openModal('📚','Library Garden','2 benches in shaded garden. Water fountain nearby. Quiet area.','rest')}><div className="eld-ico">📚</div><div className="eld-info"><div className="eld-name">Library Garden</div><div className="eld-desc">2 benches, shaded garden, water fountain. Quiet and cool — ideal rest spot.</div><div className="eld-chips"><span className="eld-chip">Quiet</span><span className="eld-chip">Shade</span><span className="eld-chip">Water</span></div></div><div className="eld-dist">95m</div></div>
            <div className="eld-item" onClick={() => openModal('🏛️','Academic Corridor Seating','3 benches inside air-conditioned corridor. Next to water outlet.','rest')}><div className="eld-ico">🏛️</div><div className="eld-info"><div className="eld-name">Academic Corridor Seating</div><div className="eld-desc">3 benches, AC corridor, adjacent water outlet. Good midpoint rest stop.</div><div className="eld-chips"><span className="eld-chip">Air-conditioned</span><span className="eld-chip">Water</span></div></div><div className="eld-dist">55m</div></div>
            <div className="eld-item" onClick={() => openModal('⚽','Sports Lawn Benches','6 benches overlooking sports ground. Breezy and shaded by trees.','rest')}><div className="eld-ico">⚽</div><div className="eld-info"><div className="eld-name">Sports Lawn Benches</div><div className="eld-desc">6 benches, breezy, shaded trees. Great for open air rest. Water 10m away.</div><div className="eld-chips"><span className="eld-chip">Breezy</span><span className="eld-chip">Trees</span><span className="eld-chip">6 seats</span></div></div><div className="eld-dist">200m</div></div>
            <div className="eld-item" onClick={() => openModal('🏠','Hostel Garden Benches','4 benches in garden area outside hostel. Water fountain nearby.','rest')}><div className="eld-ico">🏠</div><div className="eld-info"><div className="eld-name">Hostel Garden</div><div className="eld-desc">4 benches, garden setting. Peaceful and accessible. Water fountain 8m.</div><div className="eld-chips"><span className="eld-chip">Garden</span><span className="eld-chip">Water</span></div></div><div className="eld-dist">220m</div></div>
          </div>

          <div className="sec-label">Water Outlets</div>
          <div className="eld-list">
            <div className="eld-item" onClick={() => openModal('💧','Water Outlet — Academic Corridor','Height 85cm. Motion sensor tap. Adjacent bench.','water')}><div className="eld-ico">💧</div><div className="eld-info"><div className="eld-name">Academic Corridor</div><div className="eld-desc">Height 85cm, motion sensor, filtered water, adjacent seating bench.</div><div className="eld-chips"><span className="eld-chip">85cm height</span><span className="eld-chip">Motion sensor</span><span className="eld-chip">Bench nearby</span></div></div><div className="eld-dist">50m</div></div>
            <div className="eld-item" onClick={() => openModal('💧','Water Outlet — Central Quad','Height 90cm. Shaded area. Part of rest zone.','water')}><div className="eld-ico">💧</div><div className="eld-info"><div className="eld-name">Central Quad</div><div className="eld-desc">Height 90cm. Shaded, part of main rest zone. 4 benches adjacent.</div><div className="eld-chips"><span className="eld-chip">Shaded</span><span className="eld-chip">Rest area</span></div></div><div className="eld-dist">85m</div></div>
            <div className="eld-item" onClick={() => openModal('💧','Water Outlet — Library Entrance','Height 80cm, push-button lever.','water')}><div className="eld-ico">💧</div><div className="eld-info"><div className="eld-name">Library Entrance</div><div className="eld-desc">Height 80cm, push-lever grip. Next to library ramp entrance.</div><div className="eld-chips"><span className="eld-chip">Easy grip</span><span className="eld-chip">Near ramp</span></div></div><div className="eld-dist">92m</div></div>
          </div>

          <div className="sec-label">Gentle Routes for Seniors</div>
          <div className="eld-list">
            <div className="eld-item" onClick={() => { setRouteMode('slow'); setSlowed(true); switchPage('map'); showToast('🐢 Slow-pace route drawn!'); }}><div className="eld-ico">🐢</div><div className="eld-info"><div className="eld-name">Entrance → Library (Gentle)</div><div className="eld-desc">Longest but flattest route. Avoids steep ramps. 3 rest stops en route. ~8 min walk.</div><div className="eld-chips"><span className="eld-chip">Flat</span><span className="eld-chip">3 rest stops</span><span className="eld-chip">~8 min</span></div></div><div className="eld-dist">Go ›</div></div>
            <div className="eld-item" onClick={() => { switchPage('map'); showToast('🐢 Cafeteria route drawn!'); }}><div className="eld-ico">🍽️</div><div className="eld-info"><div className="eld-name">Entrance → Cafeteria (Gentle)</div><div className="eld-desc">Passes Central Quad rest area and 2 water outlets. Grade never exceeds 6°.</div><div className="eld-chips"><span className="eld-chip">Max 6° grade</span><span className="eld-chip">Rest stop</span></div></div><div className="eld-dist">Go ›</div></div>
          </div>

          <div className="sec-label">Emergency Help</div>
          <div className="eld-item" style={{ background:'rgba(255,82,82,.05)', borderColor:'rgba(255,82,82,.2)', cursor:'pointer' }} onClick={() => switchPage('sos')}>
            <div className="eld-ico">🆘</div>
            <div className="eld-info"><div className="eld-name" style={{ color:'var(--red)' }}>Emergency / I need help</div><div className="eld-desc">Tap to reach SOS page — alert security, call medical, or summon a volunteer instantly.</div></div>
            <div className="eld-dist" style={{ color:'var(--red)' }}>SOS ›</div>
          </div>
        </div>
      </div>
    </div>
  );
}
