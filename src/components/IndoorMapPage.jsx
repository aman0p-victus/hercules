import React, { useState, useCallback, useRef } from 'react';

const NODES = {
  restroom_nw:{label:"Restroom (NW)",x:62,y:58,w:82,h:56,type:"facility",accessible:true},
  classroom_101:{label:"Classroom 101",x:154,y:58,w:82,h:56,type:"classroom",accessible:true},
  classroom_102:{label:"Classroom 102",x:246,y:58,w:82,h:56,type:"classroom",accessible:true},
  classroom_103:{label:"Classroom 103",x:338,y:58,w:82,h:56,type:"classroom",accessible:true},
  classroom_104:{label:"Classroom 104",x:430,y:58,w:82,h:56,type:"classroom",accessible:true},
  seminar_hall:{label:"Seminar Hall",x:522,y:58,w:82,h:56,type:"common",accessible:true},
  classroom_105:{label:"Classroom 105",x:614,y:58,w:82,h:56,type:"classroom",accessible:true},
  classroom_106:{label:"Classroom 106",x:706,y:58,w:82,h:56,type:"classroom",accessible:true},
  classroom_107:{label:"Classroom 107",x:798,y:58,w:82,h:56,type:"classroom",accessible:true},
  classroom_108:{label:"Classroom 108",x:890,y:58,w:82,h:56,type:"classroom",accessible:true},
  restroom_ne:{label:"Restroom (NE)",x:982,y:58,w:82,h:56,type:"facility",accessible:true},
  corridor_top:{label:"Top Corridor",x:522,y:146,w:0,h:0,type:"corridor",accessible:true,virtual:true},
  computer_lab1:{label:"Computer Lab 1",x:62,y:188,w:82,h:56,type:"lab",accessible:true},
  electronics_lab:{label:"Electronics Lab",x:62,y:254,w:82,h:56,type:"lab",accessible:true},
  classroom_109:{label:"Classroom 109",x:62,y:320,w:82,h:56,type:"classroom",accessible:true},
  classroom_110:{label:"Classroom 110",x:62,y:386,w:82,h:56,type:"classroom",accessible:true},
  store_room:{label:"Store Room",x:62,y:452,w:82,h:56,type:"service",accessible:false},
  corridor_left:{label:"Left Corridor",x:176,y:320,w:0,h:0,type:"corridor",accessible:true,virtual:true},
  staircase_left:{label:"Staircase (Left)",x:254,y:188,w:70,h:56,type:"staircase",accessible:false},
  lift_left:{label:"Lift (Left)",x:254,y:254,w:70,h:56,type:"lift",accessible:true},
  faculty_room:{label:"Faculty Room",x:236,y:320,w:88,h:56,type:"office",accessible:true},
  deans_office:{label:"Dean's Office",x:236,y:386,w:88,h:56,type:"office",accessible:true},
  admin_office:{label:"Admin Office",x:236,y:452,w:88,h:56,type:"office",accessible:true},
  library:{label:"Library",x:394,y:188,w:128,h:56,type:"common",accessible:true},
  study_lounge:{label:"Study Lounge",x:394,y:254,w:128,h:56,type:"common",accessible:true},
  courtyard:{label:"Courtyard",x:394,y:320,w:128,h:188,type:"common",accessible:true},
  staircase_right:{label:"Staircase (Right)",x:596,y:188,w:70,h:56,type:"staircase",accessible:false},
  lift_right:{label:"Lift (Right)",x:596,y:254,w:70,h:56,type:"lift",accessible:true},
  meeting_room:{label:"Meeting Room",x:596,y:320,w:88,h:56,type:"common",accessible:true},
  conference_room:{label:"Conference Room",x:596,y:386,w:88,h:56,type:"common",accessible:true},
  exam_cell:{label:"Exam Cell",x:596,y:452,w:88,h:56,type:"office",accessible:true},
  corridor_right:{label:"Right Corridor",x:744,y:320,w:0,h:0,type:"corridor",accessible:true,virtual:true},
  computer_lab2:{label:"Computer Lab 2",x:836,y:188,w:82,h:56,type:"lab",accessible:true},
  physics_lab:{label:"Physics Lab",x:836,y:254,w:82,h:56,type:"lab",accessible:true},
  chemistry_lab:{label:"Chemistry Lab",x:836,y:320,w:82,h:56,type:"lab",accessible:true},
  classroom_111:{label:"Classroom 111",x:836,y:386,w:82,h:56,type:"classroom",accessible:true},
  classroom_112:{label:"Classroom 112",x:836,y:452,w:82,h:56,type:"classroom",accessible:true},
  corridor_bottom:{label:"Bottom Corridor",x:522,y:562,w:0,h:0,type:"corridor",accessible:true,virtual:true},
  restroom_sw:{label:"Restroom (SW)",x:62,y:590,w:82,h:50,type:"facility",accessible:true},
  medical_room:{label:"Medical Room",x:154,y:590,w:82,h:50,type:"facility",accessible:true},
  security_room:{label:"Security Room",x:246,y:590,w:82,h:50,type:"service",accessible:true},
  principals_off:{label:"Principal's Office",x:338,y:590,w:82,h:50,type:"office",accessible:true},
  admission_off:{label:"Admission Office",x:522,y:590,w:82,h:50,type:"office",accessible:true},
  staff_room:{label:"Staff Room",x:614,y:590,w:82,h:50,type:"office",accessible:true},
  pantry:{label:"Pantry",x:782,y:590,w:82,h:50,type:"facility",accessible:true},
  restroom_se:{label:"Restroom (SE)",x:982,y:590,w:82,h:50,type:"facility",accessible:true},
  entrance:{label:"Entrance",x:430,y:658,w:128,h:36,type:"common",accessible:true},
};
Object.keys(NODES).forEach(id => { const n = NODES[id]; n.cx = n.x + (n.w||0)/2; n.cy = n.y + (n.h||0)/2; });

const CORRIDORS = { topY:146, bottomY:528, leftX:176, rightX:744 };
const TYPE_COLORS = {
  classroom:{fill:"#d4edda",stroke:"#5a9e6f",text:"#2d6a4f"},
  lab:{fill:"#e0d4f5",stroke:"#7b5ea7",text:"#4a2c82"},
  office:{fill:"#fff3cd",stroke:"#c9a227",text:"#7d5a00"},
  facility:{fill:"#f8d7da",stroke:"#c0616e",text:"#7d2535"},
  common:{fill:"#cce5ff",stroke:"#4a90d9",text:"#1a4f8a"},
  service:{fill:"#e2e3e5",stroke:"#888b8d",text:"#3a3d40"},
  staircase:{fill:"#ffe4b5",stroke:"#b8860b",text:"#7d5a00"},
  lift:{fill:"#d0f0c0",stroke:"#4c9e4c",text:"#1f5c1f"},
  corridor:{fill:"transparent",stroke:"none",text:"#666"},
};
const RAW_EDGES = [
  ["restroom_nw","corridor_top",6],["classroom_101","corridor_top",5],["classroom_102","corridor_top",5],["classroom_103","corridor_top",5],["classroom_104","corridor_top",4],["seminar_hall","corridor_top",4],["classroom_105","corridor_top",4],["classroom_106","corridor_top",5],["classroom_107","corridor_top",5],["classroom_108","corridor_top",5],["restroom_ne","corridor_top",6],
  ["corridor_top","corridor_left",8],["corridor_top","corridor_right",8],["corridor_top","staircase_left",5],["corridor_top","staircase_right",5],["corridor_top","library",3],
  ["corridor_left","computer_lab1",4],["corridor_left","electronics_lab",4],["corridor_left","classroom_109",4],["corridor_left","classroom_110",4],["corridor_left","store_room",4],["corridor_left","restroom_sw",5],
  ["corridor_left","faculty_room",4],["corridor_left","deans_office",4],["corridor_left","admin_office",4],["corridor_left","lift_left",3],["corridor_left","staircase_left",3,true],
  ["staircase_left","lift_left",2,true],["staircase_left","faculty_room",3,true],
  ["lift_left","faculty_room",2],["lift_left","deans_office",3],
  ["faculty_room","library",5],["deans_office","study_lounge",5],["admin_office","courtyard",5],["admin_office","corridor_bottom",4],
  ["library","study_lounge",3],["study_lounge","courtyard",3],
  ["library","staircase_right",5],["study_lounge","meeting_room",5],["courtyard","conference_room",5],["courtyard","exam_cell",5],
  ["staircase_right","lift_right",2,true],["staircase_right","meeting_room",3,true],
  ["lift_right","meeting_room",2],["lift_right","conference_room",3],
  ["corridor_right","meeting_room",4],["corridor_right","conference_room",4],["corridor_right","exam_cell",4],["corridor_right","lift_right",3],["corridor_right","staircase_right",3,true],
  ["corridor_right","computer_lab2",4],["corridor_right","physics_lab",4],["corridor_right","chemistry_lab",4],["corridor_right","classroom_111",4],["corridor_right","classroom_112",4],["corridor_right","restroom_se",5],
  ["corridor_right","corridor_top",8],
  ["corridor_bottom","restroom_sw",5],["corridor_bottom","medical_room",4],["corridor_bottom","security_room",4],["corridor_bottom","principals_off",4],["corridor_bottom","admission_off",3],["corridor_bottom","staff_room",4],["corridor_bottom","pantry",5],["corridor_bottom","restroom_se",6],["corridor_bottom","entrance",3],
  ["corridor_bottom","corridor_left",8],["corridor_bottom","corridor_right",8],["corridor_bottom","exam_cell",4],["corridor_bottom","admin_office",4],
];

function buildGraph(wc) {
  const g = {}; Object.keys(NODES).forEach(id => { g[id] = []; });
  RAW_EDGES.forEach(([a,b,w,stairs]) => { if (wc && stairs) return; g[a].push({node:b,w}); g[b].push({node:a,w}); });
  return g;
}
function dijkstra(g, s, e) {
  const dist={}, prev={}, vis=new Set(), q=[];
  Object.keys(g).forEach(n => { dist[n]=Infinity; prev[n]=null; });
  dist[s]=0; q.push({node:s,d:0});
  while(q.length) { q.sort((a,b)=>a.d-b.d); const {node:u}=q.shift(); if(vis.has(u)) continue; vis.add(u); if(u===e) break; (g[u]||[]).forEach(({node:v,w})=>{ if(vis.has(v)) return; const alt=dist[u]+w; if(alt<dist[v]){dist[v]=alt;prev[v]=u;q.push({node:v,d:alt});} }); }
  if(dist[e]===Infinity) return null;
  const path=[]; let cur=e; while(cur){path.unshift(cur);cur=prev[cur];} return {path,distance:dist[e]};
}
function getAnchor(id) {
  const n=NODES[id];
  if(id==="corridor_top") return {x:n.cx,y:CORRIDORS.topY};
  if(id==="corridor_bottom") return {x:n.cx,y:CORRIDORS.bottomY};
  if(id==="corridor_left") return {x:CORRIDORS.leftX,y:n.cy};
  if(id==="corridor_right") return {x:CORRIDORS.rightX,y:n.cy};
  if(n.y<120) return {x:n.cx,y:CORRIDORS.topY};
  if(n.y>=560) return {x:n.cx,y:CORRIDORS.bottomY};
  if(n.x+n.w<=150) return {x:CORRIDORS.leftX,y:n.cy};
  if(n.x>=770) return {x:CORRIDORS.rightX,y:n.cy};
  if(n.x<390) return {x:CORRIDORS.leftX,y:n.cy};
  if(n.x>=590) return {x:CORRIDORS.rightX,y:n.cy};
  return {x:n.cx,y:CORRIDORS.topY};
}
function buildRoutePoints(path) {
  const raw=[]; path.forEach((id,i)=>{ const n=NODES[id]; const a=getAnchor(id); if(n.virtual){raw.push(a);}else{const c={x:n.cx,y:n.cy}; if(i===0) raw.push(c,a); else if(i===path.length-1) raw.push(a,c); else raw.push(a,c,a);} });
  const onC=p=>p.x===CORRIDORS.leftX||p.x===CORRIDORS.rightX||p.y===CORRIDORS.topY||p.y===CORRIDORS.bottomY;
  const out=[]; for(const p of raw){const last=out[out.length-1]; if(last&&last.x===p.x&&last.y===p.y) continue; if(last&&last.x!==p.x&&last.y!==p.y){const c1={x:last.x,y:p.y};const c2={x:p.x,y:last.y};out.push(onC(c1)?c1:onC(c2)?c2:c2);} out.push(p);} return out;
}

const LEGEND = [{type:"classroom",label:"Classrooms"},{type:"lab",label:"Labs"},{type:"office",label:"Offices"},{type:"facility",label:"Facilities"},{type:"common",label:"Common Areas"},{type:"service",label:"Services"},{type:"staircase",label:"Staircase"},{type:"lift",label:"Lift"}];

export default function IndoorMapPage({ onSwitchToCampus }) {
  const [from,setFrom]=useState(""); const [to,setTo]=useState(""); const [result,setResult]=useState(null);
  const [wheelchair,setWheelchair]=useState(false); const [hovered,setHovered]=useState(null);
  const [error,setError]=useState(""); const [pickMode,setPickMode]=useState("start");
  const selectableNodes = Object.entries(NODES).filter(([,n])=>!n.virtual).sort((a,b)=>a[1].label.localeCompare(b[1].label));

  const navigate = useCallback(()=>{ setError(""); if(!from||!to){setError("Please select both start and destination.");return;} if(from===to){setError("Start and destination are the same.");return;} const g=buildGraph(wheelchair); const res=dijkstra(g,from,to); if(!res){setError(wheelchair?"No wheelchair-accessible route found.":"No route found.");setResult(null);}else{setResult(res);} },[from,to,wheelchair]);
  const clear=()=>{setResult(null);setError("");}; const reset=()=>{setFrom("");setTo("");setResult(null);setError("");setHovered(null);setPickMode("start");};
  const handleRoomClick=(id)=>{setError("");setResult(null); if(pickMode==="start"){setFrom(id);if(id===to)setTo("");setPickMode("end");}else{if(id===from){setError("Destination must differ from start.");return;}setTo(id);setPickMode("start");}};

  const routePoints = result ? buildRoutePoints(result.path) : [];
  const routePolyline = routePoints.map(p=>`${p.x},${p.y}`).join(" ");
  const pathSet = new Set(result ? result.path : []);
  const distance = result ? result.distance * 2.5 : 0;
  const time = result ? Math.ceil(distance / 80) : 0;

  return (
    <div className="indoor-map-container">
      <div className="indoor-sidebar">
        <div style={{padding:"18px 16px"}}>
          <div className="indoor-switch-row">
            <h3 className="indoor-section-title">🏢 Indoor Navigation</h3>
            <button className="indoor-switch-btn" onClick={onSwitchToCampus}>🗺️ Campus Map</button>
          </div>
          <div className="indoor-subtitle">Academic Block · Ground Floor</div>

          <label className="indoor-label">Starting Location</label>
          <select value={from} onChange={e=>{setFrom(e.target.value);setResult(null);}} className="indoor-select start-sel">
            <option value="">— Select start —</option>
            {selectableNodes.map(([id,n])=><option key={id} value={id}>{n.label}</option>)}
          </select>

          <label className="indoor-label" style={{marginTop:10}}>Destination</label>
          <select value={to} onChange={e=>{setTo(e.target.value);setResult(null);}} className="indoor-select dest-sel">
            <option value="">— Select destination —</option>
            {selectableNodes.map(([id,n])=><option key={id} value={id}>{n.label}</option>)}
          </select>

          <div className={`indoor-pick-hint ${pickMode}`}>Click map to set <b>{pickMode==="start"?"starting location":"destination"}</b></div>

          <div className="indoor-wc-row">
            <input type="checkbox" id="wc-indoor" checked={wheelchair} onChange={e=>{setWheelchair(e.target.checked);setResult(null);}} />
            <label htmlFor="wc-indoor">♿ Wheelchair Accessible Route</label>
          </div>

          <div className="indoor-btn-group">
            <button className="indoor-btn primary" onClick={navigate}>▶ Navigate</button>
            <div style={{display:"flex",gap:8}}>
              <button className="indoor-btn secondary" onClick={clear}>✕ Clear</button>
              <button className="indoor-btn secondary" onClick={reset}>⟳ Reset</button>
            </div>
          </div>

          {error && <div className="indoor-error">⚠ {error}</div>}
        </div>

        {result && (
          <div className="indoor-route-details">
            <h3 className="indoor-section-title">Route Details</h3>
            <div className="indoor-stats-row">
              <div className="indoor-stat blue"><div className="indoor-stat-val">{Math.round(distance)}m</div><div className="indoor-stat-label">Distance</div></div>
              <div className="indoor-stat green"><div className="indoor-stat-val">{time} min</div><div className="indoor-stat-label">Est. Time</div></div>
              <div className="indoor-stat amber"><div className="indoor-stat-val">{result.path.filter(id=>!NODES[id].virtual).length}</div><div className="indoor-stat-label">Stops</div></div>
            </div>
            <div className="indoor-steps-title">Route Steps:</div>
            <div className="indoor-steps-list">
              {result.path.filter(id=>!NODES[id].virtual).map((id,i,arr)=>(
                <div className="indoor-step" key={id}>
                  <div className={`indoor-step-dot ${i===0?'start':i===arr.length-1?'end':''}`}>{i+1}</div>
                  <div><span style={{fontWeight:i===0||i===arr.length-1?700:400}}>{NODES[id].label}</span>{i===0&&<span className="indoor-tag blue">START</span>}{i===arr.length-1&&<span className="indoor-tag red">DEST</span>}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="indoor-legend">
          <h3 className="indoor-section-title">Legend</h3>
          <div className="indoor-legend-grid">
            {LEGEND.map(({type,label})=>(<div key={type} className="indoor-legend-item"><div className="indoor-legend-dot" style={{background:TYPE_COLORS[type].fill,borderColor:TYPE_COLORS[type].stroke}}/><span>{label}</span></div>))}
            <div className="indoor-legend-item"><div style={{width:12,height:4,background:"#f97316",borderRadius:2}}/><span>Route</span></div>
          </div>
        </div>
      </div>

      <div className="indoor-canvas">
        <svg viewBox="0 0 1100 720" className="indoor-svg">
          <rect width="1100" height="720" fill="#f5f5f0" rx="10"/>
          <rect x="44" y="44" width="1012" height="660" rx="8" fill="#e8e4dc" stroke="#9a9080" strokeWidth="3"/>
          <rect x="44" y="120" width="1012" height="52" fill="#ddd8cc"/>
          <rect x="44" y="502" width="1012" height="52" fill="#ddd8cc"/>
          <rect x="150" y="120" width="52" height="434" fill="#ddd8cc"/>
          <rect x="718" y="120" width="52" height="434" fill="#ddd8cc"/>
          {[{x:522,y:152,txt:"CORRIDOR",r:0},{x:522,y:534,txt:"CORRIDOR",r:0},{x:176,y:320,txt:"CORRIDOR",r:-90},{x:744,y:320,txt:"CORRIDOR",r:-90}].map((c,i)=>(
            <text key={i} x={c.x} y={c.y} textAnchor="middle" transform={c.r?`rotate(${c.r},${c.x},${c.y})`:""} fontSize="11" fill="#888" fontWeight={600} letterSpacing="2">{c.txt}</text>
          ))}
          {[410,440,470,500].map((tx,i)=>(<g key={i} transform={`translate(${tx},470)`}><circle cx="0" cy="0" r="9" fill="#66bb6a" opacity="0.7"/><line x1="0" y1="5" x2="0" y2="13" stroke="#5d4037" strokeWidth="2"/></g>))}

          {Object.entries(NODES).map(([id,node])=>{
            if(node.virtual) return null;
            const col=TYPE_COLORS[node.type]||TYPE_COLORS.service;
            const isRoute=pathSet.has(id); const isStart=!!result&&result.path[0]===id; const isDest=!!result&&result.path[result.path.length-1]===id;
            const isHov=hovered===id; const isSel=from===id||to===id;
            const fillC=isRoute?(isStart?"#bfdbfe":isDest?"#fecaca":"#fde8cc"):isHov?"#fffde7":isSel?"#e0f2fe":col.fill;
            const strokeC=isStart?"#2563a8":isDest?"#e74c3c":isRoute?"#f97316":isHov?"#f59e0b":isSel?"#0ea5e9":col.stroke;
            const sw=isStart||isDest?2.5:isRoute?2:isSel||isHov?2:1.5;
            const words=node.label.split(" "); const mid=Math.ceil(words.length/2); const l1=words.slice(0,mid).join(" "); const l2=words.slice(mid).join(" ");
            return (
              <g key={id} style={{cursor:"pointer"}} onClick={()=>handleRoomClick(id)} onMouseEnter={()=>setHovered(id)} onMouseLeave={()=>setHovered(null)}>
                <rect x={node.x} y={node.y} width={node.w} height={node.h} rx="5" ry="5" fill={fillC} stroke={strokeC} strokeWidth={sw} style={{transition:"all 0.2s"}} filter={isHov?"url(#shadow)":"none"}/>
                <text x={node.cx} y={l2?node.cy-5:node.cy+4} textAnchor="middle" fontSize="9" fontWeight={600} fill={col.text} style={{pointerEvents:"none",userSelect:"none"}}>{l1}</text>
                {l2&&<text x={node.cx} y={node.cy+8} textAnchor="middle" fontSize="9" fontWeight={600} fill={col.text} style={{pointerEvents:"none",userSelect:"none"}}>{l2}</text>}
                {node.accessible===false&&<text x={node.x+node.w-4} y={node.y+10} textAnchor="end" fontSize="8" fill="#c0392b">⚠</text>}
                {isStart&&<circle cx={node.cx} cy={node.y+8} r="6" fill="#2563a8"/>}
                {isDest&&<circle cx={node.cx} cy={node.y+8} r="6" fill="#e74c3c"/>}
                {isHov&&<g style={{pointerEvents:"none"}}><rect x={node.cx-50} y={node.y-22} width="100" height="18" rx="4" fill="#1a3a5c" opacity="0.92"/><text x={node.cx} y={node.y-9} textAnchor="middle" fontSize="9" fill="#fff">{node.label} {!node.accessible?"⚠ Stairs":""}</text></g>}
              </g>
            );
          })}

          {result&&routePolyline&&<><polyline points={routePolyline} fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/><polyline points={routePolyline} fill="none" stroke="#f97316" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="10 4" opacity="0.95" style={{animation:"indoor-dash 1.5s linear infinite"}}/></>}
          {result&&(()=>{const s=NODES[result.path[0]];const e=NODES[result.path[result.path.length-1]];return <><g transform={`translate(${s.cx},${s.cy-20})`}><circle r="10" fill="#2563a8" stroke="#fff" strokeWidth="2"/><text y="4" textAnchor="middle" fontSize="10" fill="#fff" fontWeight={700}>S</text></g><g transform={`translate(${e.cx},${e.cy-20})`}><circle r="10" fill="#e74c3c" stroke="#fff" strokeWidth="2"/><text y="4" textAnchor="middle" fontSize="10" fill="#fff" fontWeight={700}>D</text></g></>;})()}

          <defs><filter id="shadow" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#0004"/></filter></defs>
          <g transform="translate(80,90)"><circle r="22" fill="#fff" stroke="#aaa" strokeWidth="1.5" opacity="0.9"/><text y="-8" textAnchor="middle" fontSize="9" fontWeight={700} fill="#1a3a5c">N</text><text y="14" textAnchor="middle" fontSize="8" fill="#888">S</text><text x="-13" y="4" textAnchor="middle" fontSize="8" fill="#888">W</text><text x="13" y="4" textAnchor="middle" fontSize="8" fill="#888">E</text><polygon points="0,-16 3,0 0,6 -3,0" fill="#1a3a5c"/><polygon points="0,16 3,0 0,-6 -3,0" fill="#ccc"/></g>
          {!from&&!result&&<g style={{pointerEvents:"none"}}><rect x="320" y="690" width="460" height="22" rx="11" fill="#1a3a5c" opacity="0.85"/><text x="550" y="705" textAnchor="middle" fontSize="11" fill="#fff">💡 Click any room to set the starting location, then click your destination</text></g>}
        </svg>
      </div>
    </div>
  );
}
