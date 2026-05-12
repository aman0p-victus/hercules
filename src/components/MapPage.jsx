import React, { useEffect, useRef, useCallback, useState } from 'react';
import L from 'leaflet';
import { useApp } from '../context/AppContext';
import { locations, markerColors, CENTER } from '../data/locations';
import { getLoc, routeWaypoints, getRouteColor, getRouteProfile, getRouteBadge, normalizeRouteId } from '../utils/routing';
import { speak } from '../utils/voice';
import IndoorMapPage from './IndoorMapPage';

export default function MapPage() {
  const ctx = useApp();
  const [mapMode, setMapMode] = useState('campus'); // 'campus' or 'indoor'
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const routeLineRef = useRef(null);
  const initDone = useRef(false);

  const routeToLocation = useCallback((destinationId = 'entrance') => {
    const nid = normalizeRouteId(destinationId);
    const to = getLoc(nid);
    if (!to) { ctx.showToast('⚠️ Place not found.'); return; }
    ctx.setSelectedDestination(to.id);
    const from = getLoc(ctx.fromSelect) || getLoc('you');
    if (!mapInstance.current) return;
    if (routeLineRef.current) mapInstance.current.removeLayer(routeLineRef.current);
    const profile = getRouteProfile(to.id, from, to, mapInstance.current);
    const pts = routeWaypoints(from, to, ctx.slowed || ctx.routeMode === 'slow');
    const color = getRouteColor(ctx.routeMode, to.id);
    routeLineRef.current = L.polyline(pts, { color, weight:6, opacity:.9, dashArray:'12,7', lineCap:'round' }).addTo(mapInstance.current);
    mapInstance.current.fitBounds(routeLineRef.current.getBounds(), { padding:[70,70] });
    const meta = ctx.slowed || ctx.routeMode === 'slow' ? profile.slowTime : profile.time;
    const badge = getRouteBadge(ctx.routeMode, to.type);
    ctx.setRouteInfo({ title:`${from.name} → ${to.name}`, toName:to.name, badge, time:`${profile.distance}m · ${meta}`, steps:profile.steps, note:profile.note });
    ctx.setShowRouteBar(true);
    ctx.showToast(`♿ Route to ${to.name} drawn`);
    speak(`Route to ${to.name}. Distance ${profile.distance} metres, estimated ${meta}. ${profile.steps.join('. ')}. ${profile.note}.`);
  }, [ctx]);

  useEffect(() => {
    if (ctx.activePage !== 'map' || initDone.current) {
      if (mapInstance.current && ctx.activePage === 'map') setTimeout(() => mapInstance.current.invalidateSize(), 120);
      return;
    }
    if (!mapRef.current) return;
    const map = L.map(mapRef.current, { zoomControl:true, attributionControl:false }).setView(CENTER, 17);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom:19 }).addTo(map);
    mapInstance.current = map;
    initDone.current = true;
    const youIcon = L.divIcon({ className:'', html:'<div class="you-dot"></div>', iconSize:[14,14], iconAnchor:[7,7] });
    L.marker([15.14425, 73.96135], { icon:youIcon }).addTo(map).bindPopup('<b style="color:#00d4e8">📍 You are here</b><br><small style="color:#64748b">Parul University Goa</small>').openPopup();
    locations.forEach(loc => {
      const color = markerColors[loc.type] || '#00d4e8';
      let html;
      if (loc.type === 'construction') html = `<div class="warn-marker" title="${loc.name}">${loc.icon}</div>`;
      else if (loc.type === 'ramp') html = `<div class="m-base" style="border-color:${color}" title="${loc.name}"><div class="ramp-badge">♿</div>${loc.icon}</div>`;
      else html = `<div class="m-base" style="border-color:${color}" title="${loc.name}">${loc.icon}</div>`;
      const icon = L.divIcon({ className:'', html, iconSize:[36,36], iconAnchor:[18,18] });
      const marker = L.marker([loc.lat, loc.lng], { icon }).addTo(map);
      let rn = loc.hasRamp ? '<br><span style="color:#00e676;font-size:11px;font-weight:600">♿ Ramp available</span>' : '';
      let wn = loc.type === 'construction' ? '<br><span style="color:#ffab40;font-size:11px;font-weight:600">⚠ Use alternate route</span>' : '';
      marker.bindPopup(`<b style="font-size:14px">${loc.icon} ${loc.name}</b><br><span style="font-size:12px;color:#94a3b8">${loc.desc}</span>${rn}${wn}<br><br><a href="#" onclick="event.preventDefault();window.__routeTo&&window.__routeTo('${loc.id}')" style="color:#00d4e8;font-weight:700;font-size:12px">♿ Get Accessible Route →</a>`);
    });
  }, [ctx.activePage]);

  useEffect(() => { window.__routeTo = routeToLocation; return () => { delete window.__routeTo; }; }, [routeToLocation]);
  useEffect(() => { if (mapInstance.current) setTimeout(() => mapInstance.current.invalidateSize(), 250); }, [ctx.mapFocusMode]);

  const requestBuggy = () => { ctx.showToast('🛺 Buggy request sent · ETA 4 min'); speak('Buggy request sent. Estimated arrival is 4 minutes.'); routeToLocation('buggy_stop'); };

  if (ctx.activePage === 'map' && mapMode === 'indoor') {
    return (
      <div className={`page map-page indoor-mode ${ctx.activePage === 'map' ? 'active' : ''}`} id="page-map" style={{position:'relative'}}>
        <div className="map-mode-switch">
          <button className={`map-mode-btn ${mapMode==='campus'?'active':''}`} onClick={()=>setMapMode('campus')}>🗺️ Campus Map</button>
          <button className={`map-mode-btn ${mapMode==='indoor'?'active':''}`} onClick={()=>setMapMode('indoor')}>🏢 Indoor Map</button>
        </div>
        <IndoorMapPage onSwitchToCampus={() => setMapMode('campus')} />
      </div>
    );
  }

  return (
    <div className={`page map-page ${ctx.activePage === 'map' ? 'active' : ''} ${ctx.mapFocusMode ? 'map-focus-mode' : ''}`} id="page-map">
      <div className="map-mode-switch">
        <button className={`map-mode-btn ${mapMode==='campus'?'active':''}`} onClick={()=>setMapMode('campus')}>🗺️ Campus Map</button>
        <button className={`map-mode-btn ${mapMode==='indoor'?'active':''}`} onClick={()=>setMapMode('indoor')}>🏢 Indoor Map</button>
      </div>
      <div className="const-strip">⚠ CONSTRUCTION ZONE ACTIVE</div>
      <button className="map-focus-floating" onClick={ctx.toggleMapFocus}>{ctx.mapFocusMode ? '☰ Show Controls' : '🗺️ Full Map'}</button>
      <div id="map" ref={mapRef} style={{ flex:1 }}></div>
      <div className="map-overlay">
        <div className="campus-hero-card">
          <div className="campus-hero-title">Parul Campus Access Dashboard</div>
          <div className="campus-hero-sub">Live campus navigation for Parul University Goa: Entrance, Admission Cell, Hostel, Fountain, Academic Block, Canteen and Bank.</div>
          <div className="campus-mini-stats"><span className="campus-mini-stat">♿ 6 ramps</span><span className="campus-mini-stat">🛺 Buggy help</span><span className="campus-mini-stat">🅿️ Reserved parking</span><span className="campus-mini-stat">🎙️ Voice routes</span></div>
          <button className="campus-action-btn teal" style={{ marginTop:'12px' }} onClick={() => setMapMode('indoor')}>🏢 Indoor Navigation</button>
        </div>
        <div className="route-select-row">
          <select className="route-select" value={ctx.fromSelect} onChange={e => ctx.setFromSelect(e.target.value)}>
            <option value="you">📍 My Location</option><option value="entrance">Main Entrance</option><option value="admission">Admission Cell</option><option value="hostel">Hostel Block</option><option value="fountain">Fountain Court</option><option value="acad_a">Academic Block A</option><option value="cafeteria">Canteen</option><option value="bank">Bank</option><option value="library">Library</option>
          </select>
          <select className="route-select" value={ctx.selectedDestination} onChange={e => { ctx.setSelectedDestination(e.target.value); routeToLocation(e.target.value); }}>
            <option value="fountain">To: Fountain Court</option><option value="admission">To: Admission Cell</option><option value="hostel">To: Hostel Block</option><option value="acad_a">To: Academic Block A</option><option value="acad_b">To: Academic Block B</option><option value="cafeteria">To: Canteen</option><option value="bank">To: Bank</option><option value="library">To: Library</option><option value="medical">To: Medical Centre</option><option value="parking_elderly">To: Reserved Parking</option><option value="buggy_stop">To: Buggy Stop</option>
          </select>
        </div>
        <div className="feature-strip">
          <div className="feature-tile" onClick={requestBuggy}><div className="ft-ico">🛺</div><div className="ft-title">Book Buggy</div><div className="ft-sub">elderly support</div></div>
          <div className="feature-tile" onClick={() => routeToLocation('parking_elderly')}><div className="ft-ico">🅿️</div><div className="ft-title">Reserved Parking</div><div className="ft-sub">near entrance</div></div>
          <div className="feature-tile" onClick={() => routeToLocation('medical')}><div className="ft-ico">🏥</div><div className="ft-title">Medical Route</div><div className="ft-sub">fast accessible</div></div>
        </div>
        <div className="search-row">
          <input className="s-input" placeholder="Search buildings, ramps, elevators…" />
          <button className="s-btn" onClick={() => routeToLocation(ctx.selectedDestination)}>♿ Route</button>
        </div>
        <div className="map-pills">
          {['♿ Wheelchair','🏗️ Ramps','🛗 Elevators','💧 Water','🌿 Rest Areas'].map((t,i) => <div key={i} className={`map-pill ${i===0?'active':''}`} onClick={e => e.currentTarget.classList.toggle('active')}>{t}</div>)}
          <div className="map-pill warn" onClick={e => e.currentTarget.classList.toggle('active')}>⚠️ Construction</div>
          {['🏥 Medical','🛺 Buggy','🅿️ Parking'].map((t,i) => <div key={i+6} className="map-pill" onClick={e => e.currentTarget.classList.toggle('active')}>{t}</div>)}
        </div>
        <div className="campus-focus" aria-label="Campus accessibility summary"><div className="campus-chip"><b>6</b><span>Ramp routes</span></div><div className="campus-chip"><b>8</b><span>Water points</span></div><div className="campus-chip"><b>24/7</b><span>Campus SOS</span></div></div>
        <div className="smart-addons" aria-label="Smart hackathon features">
          <div className="smart-card danger" onClick={() => { ctx.showToast('⚠️ Smart hazard alerts opened'); }}><div className="smart-ico">⚠️</div><div className="smart-title">Smart Hazard Alerts</div><div className="smart-sub">blocked paths, wet floors, crowd warnings</div></div>
          <div className="smart-card" onClick={() => ctx.openModal('🤖','Nearest Help AI','Nearest available support: Student Volunteer Aditi — 55m near Fountain Court, Security Desk — 95m near Main Entrance, Medical Centre — 140m.','help')}><div className="smart-ico">🤖</div><div className="smart-title">Nearest Help AI</div><div className="smart-sub">find volunteer, security or medical help</div></div>
          <div className="smart-card safe" onClick={() => { document.body.classList.toggle('night-safe'); ctx.setRouteMode(p => p==='night'?'wheelchair':'night'); ctx.showToast('🌙 Night safe-route toggled'); }}><div className="smart-ico">🌙</div><div className="smart-title">Night Safe Route</div><div className="smart-sub">lit paths + security desk priority</div></div>
          <div className="smart-card danger" onClick={() => { ctx.setRouteMode('evacuation'); routeToLocation('entrance'); ctx.showToast('🚨 Evacuation route activated'); }}><div className="smart-ico">🚨</div><div className="smart-title">Evacuation Mode</div><div className="smart-sub">fast accessible exit route</div></div>
        </div>
      </div>
      <div className="map-legend"><div className="legend-box"><div className="legend-title">Legend</div><div className="legend-item"><div className="legend-dot" style={{ background:'var(--cyan)' }}></div>Buildings</div><div className="legend-item"><div className="legend-dot" style={{ background:'var(--green)' }}></div>Ramps / Accessible</div><div className="legend-item"><div className="legend-dot" style={{ background:'var(--purple)' }}></div>Elevators</div><div className="legend-item"><div className="legend-dot" style={{ background:'#60a5fa' }}></div>Water Outlets</div><div className="legend-item"><div className="legend-dot" style={{ background:'var(--amber)' }}></div>Rest Areas</div><div className="legend-item"><div className="legend-dot" style={{ background:'var(--red)' }}></div>Medical / SOS</div><div className="legend-item"><div className="legend-dot" style={{ background:'#f59e0b' }}></div>Buggy / Parking</div><div className="legend-item"><div className="legend-dot" style={{ background:'var(--amber)', borderRadius:'3px' }}></div>⚠ Construction</div></div></div>
      {ctx.showRouteBar && ctx.routeInfo && (
        <div className="route-bar show"><div className="rb-head"><div className="rb-title">{ctx.routeInfo.title.split(' → ')[0]} → <span className="route-destination">{ctx.routeInfo.toName}</span></div><div className="rb-meta"><div className="rb-badge">{ctx.routeInfo.badge}</div><div className="rb-time">{ctx.routeInfo.time}</div><div className="rb-close" onClick={() => ctx.setShowRouteBar(false)}>✕</div></div></div><div className="rb-steps">{ctx.routeInfo.steps.map((s,i) => <div className="rb-step" key={i}>{s}</div>)}<div className="rb-step">✅ {ctx.routeInfo.note}</div></div></div>
      )}
    </div>
  );
}
