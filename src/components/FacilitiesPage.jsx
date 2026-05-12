import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function FacilitiesPage() {
  const { activePage, openModal, showToast, switchPage } = useApp();
  const [activeFilter, setActiveFilter] = useState('all');

  const filterFac = (type) => { setActiveFilter(type); };

  const facilities = [
    { type:'ramp', dataType:'ramp', icon:'🏗️', name:'Academic Block A — Ramp', detail:'7° grade · 120cm wide · Covered · Tactile strips', tags:[{t:'♿ Accessible'},{t:'Ramp',c:'green'}], dist:'38m', dir:'↑ North', modal:['♿','Academic Block A Ramp','Main entrance ramp. Grade 7°, width 120cm. Handrails both sides, non-slip surface, yellow tactile guide strips at edges. Covered overhead.','ramp'] },
    { type:'elevator', dataType:'elevator', icon:'🛗', name:'Elevator — Academic Block A', detail:'G to F3 · Braille · Wide doors · Emergency phone', tags:[{t:'♿ Accessible'},{t:'Operational',c:'green'}], dist:'45m', dir:'↑ NW', modal:['🛗','Academic Block Elevator','Ground to Floor 3. Braille buttons, audio announcement, 90cm wide doors. Emergency phone inside.','elevator'] },
    { type:'water', dataType:'water', icon:'💧', name:'Water Outlet — Academic Corridor', detail:'Height 85cm · Motion sensor · Adjacent bench', tags:[{t:'💧 Water'},{t:'Functional',c:'green'}], dist:'50m', dir:'→ East', modal:['💧','Water Outlet — Academic Corridor','Accessible height 85cm. Motion sensor tap. Cool drinking water. Adjacent seating bench.','water'] },
    { type:'wc', dataType:'wc', icon:'🚻', name:'Restroom — Academic Block', detail:'GF · Grab bars · Tactile guide · Emergency cord', tags:[{t:'♿ Accessible'}], dist:'60m', dir:'↑ N', modal:['🚻','Accessible Restroom — Academic Block','Ground floor. Emergency pull cord, grab bars, spacious 180×180cm stall. Tactile floor guide from corridor.','wc'] },
    { type:'rest', dataType:'rest', icon:'🌿', name:'Central Quad Rest Area', detail:'4 benches · Shade · Water 5m · Cooling fan', tags:[{t:'Rest',c:'amber'},{t:'💧 Water nearby'}], dist:'80m', dir:'→ E', modal:['🌿','Central Quad Rest Area','4 shaded benches with backrests and armrests. Water outlet 5m away. Accessible path from all directions.','rest'] },
    { type:'ramp', dataType:'ramp', icon:'🏗️', name:'Library — Ramp', detail:'7° grade · 140cm wide · Widest on campus', tags:[{t:'♿ Accessible'},{t:'Ramp',c:'green'}], dist:'90m', dir:'↑ NE', modal:['♿','Library Ramp','Main library entrance ramp. Grade 7°, covered. Handrails both sides. Width 140cm — widest on campus.','ramp'] },
    { type:'medical', dataType:'medical', icon:'🏥', name:'Medical Centre', detail:'8am–8pm · 24hr emergency · Defibrillator · Nurse on duty', tags:[{t:'Emergency',c:'red'},{t:'Open',c:'green'}], dist:'140m', dir:'→ SE', modal:['🏥','Medical Centre','8am–8pm daily, 24hr emergency. Wheelchair accessible entrance east side. Defibrillator. Nurse on duty. Tel: 18001231104.','medical'] },
    { type:'ramp', dataType:'ramp', icon:'🏗️', name:'Cafeteria — Ramp (South)', detail:'6° grade · Near accessible parking', tags:[{t:'♿ Accessible'},{t:'Ramp',c:'green'}], dist:'160m', dir:'↓ SE', modal:['♿','Cafeteria Ramp','South entrance ramp. Grade 6°, handrails, non-slip surface. Near accessible parking bay.','ramp'] },
    { type:'ramp', dataType:'ramp', icon:'🏗️', name:'Hostel Block — Ramp (West)', detail:'8° grade · Steepest — handrail recommended · Elevator nearby', tags:[{t:'♿ Accessible'},{t:'Steep',c:'amber'}], dist:'210m', dir:'↑ NE', modal:['♿','Hostel Block Ramp','West entrance ramp. Grade 8° (steepest on campus). Elevator 10m inside as alternative.','ramp'] },
  ];

  const tagClass = (c) => c ? `ni-tag ${c}` : 'ni-tag';

  if (activePage !== 'facilities') return <div className="page" id="page-facilities"></div>;

  return (
    <div className="page active" id="page-facilities">
      <div className="scroller">
        <div>
          <div className="sec-label">Filter</div>
          <div className="cat-scroll">
            {['all','ramp','elevator','wc','water','rest','medical'].map(f => (
              <div key={f} className={`cat-chip ${activeFilter===f?'active':''}`} onClick={() => filterFac(f)}>
                {f==='all'?'All':f==='ramp'?'♿ Ramps':f==='elevator'?'🛗 Elevators':f==='wc'?'🚻 Restrooms':f==='water'?'💧 Water':f==='rest'?'🌿 Rest':'🏥 Medical'}
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="sec-label">Quick Stats</div>
          <div className="fac-grid">
            <div className="fac-card" style={{'--c':'var(--green)'}} onClick={() => openModal('♿','Ramps on Campus','6 accessible ramps — Main Entrance, Academic Block A, Academic Block B, Library, Cafeteria, Hostel Block. All have handrails and non-slip surfaces.','ramp')}><div className="fc-icon">🏗️</div><div className="fc-name">Ramps</div><div className="fc-count">6 locations</div><div className="fc-status"><div className="sdot"></div>All clear</div></div>
            <div className="fac-card" style={{'--c':'var(--purple)'}} onClick={() => openModal('🛗','Elevators','2 elevators — Academic Block A (G to F3) and Hostel Block (G to F4). Both fully operational.','elevator')}><div className="fc-icon">🛗</div><div className="fc-name">Elevators</div><div className="fc-count">2 operational</div><div className="fc-status"><div className="sdot"></div>All operational</div></div>
            <div className="fac-card" style={{'--c':'#60a5fa'}} onClick={() => openModal('💧','Water Outlets','8 accessible water outlets around campus. All at wheelchair-accessible height (85cm).','water')}><div className="fc-icon">💧</div><div className="fc-name">Water Outlets</div><div className="fc-count">8 stations</div><div className="fc-status"><div className="sdot"></div>All functional</div></div>
            <div className="fac-card" style={{'--c':'var(--amber)'}} onClick={() => openModal('🌿','Rest Areas','5 dedicated rest areas — 19 benches total. All wheelchair accessible.','rest')}><div className="fc-icon">🌿</div><div className="fc-name">Rest Areas</div><div className="fc-count">5 areas · 19 benches</div><div className="fc-status"><div className="sdot"></div>Available</div></div>
            <div className="fac-card" style={{'--c':'var(--pink)'}} onClick={() => openModal('🚻','Accessible Restrooms','5 accessible restrooms. Grab bars, spacious stalls, emergency pull cords.','wc')}><div className="fc-icon">🚻</div><div className="fc-name">Restrooms</div><div className="fc-count">5 accessible</div><div className="fc-status"><div className="sdot busy"></div>Cafeteria busy</div></div>
            <div className="fac-card" style={{'--c':'var(--red)'}} onClick={() => openModal('🏥','Medical Centre','On-campus health centre — open 8am–8pm daily, 24hr emergency. Tel: 18001231104.','medical')}><div className="fc-icon">🏥</div><div className="fc-name">Medical</div><div className="fc-count">8am–8pm · 24hr ER</div><div className="fc-status"><div className="sdot"></div>Open now</div></div>
          </div>
        </div>
        <div>
          <div className="sec-label">Smart Real-Life Accessibility</div>
          <div className="ai-panel">
            <div className="ai-panel-title">🤖 Access AI Control Centre <span className="live-indicator">Live</span></div>
            <div className="ai-panel-sub">Hackathon-ready assistive features for real campus use: crowd density, lost &amp; found, medical shortcut, battery saver, wheelchair-priority routing and accessibility labels.</div>
            <div className="ai-actions">
              <button className="ai-action" onClick={() => openModal('👥','Live Crowd Density','Current campus density: Canteen is high, Fountain Court is medium, Library is low, Medical Centre is low.','info')}>👥 Live Crowd Density</button>
              <button className="ai-action" onClick={() => openModal('🎒','Lost & Found Assistance','Report or search a lost item with last-seen location, QR zone, time, and item type.','info')}>🎒 Lost &amp; Found Assist</button>
              <button className="ai-action" onClick={() => { switchPage('map'); showToast('♿ Wheelchair priority routing ON'); }}>♿ Wheelchair Priority</button>
              <button className="ai-action" onClick={() => { switchPage('map'); showToast('🏥 Fast medical shortcut activated'); }}>🏥 Fast Medical Route</button>
              <button className="ai-action" onClick={() => { document.body.classList.toggle('battery-mode'); showToast('🔋 Battery saver toggled'); }}>🔋 Battery Saver</button>
              <button className="ai-action" onClick={() => openModal('🏷️','Accessibility Labels','Every campus point uses practical labels: ramp grade, path width, tactile strips, shade, seating, water distance, elevator status.','info')}>🏷️ Accessibility Labels</button>
            </div>
          </div>
        </div>
        <div>
          <div className="sec-label">Nearby You — Sorted by Distance</div>
          <div className="nearby-list">
            {facilities.filter(f => activeFilter === 'all' || f.dataType === activeFilter).map((f,i) => (
              <div className="ni" key={i} data-type={f.dataType} onClick={() => openModal(...f.modal)}>
                <div className="ni-ico">{f.icon}</div>
                <div className="ni-info">
                  <div className="ni-name">{f.name}</div>
                  <div className="ni-detail">{f.detail}</div>
                  <div className="ni-tags">{f.tags.map((tag,j) => <span key={j} className={tagClass(tag.c)}>{tag.t}</span>)}</div>
                </div>
                <div className="ni-right"><div className="ni-dist">{f.dist}</div><div className="ni-dir">{f.dir}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
