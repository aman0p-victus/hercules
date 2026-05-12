import { createFileRoute } from "@tanstack/react-router";
import { useState, useCallback, useRef, type CSSProperties } from "react";

// ============================================================
// GRAPH DATA — nodes & weighted edges
// ============================================================
type NodeDef = {
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  type: keyof typeof TYPE_COLORS;
  accessible: boolean;
  virtual?: boolean;
  cx?: number;
  cy?: number;
};

const NODES: Record<string, NodeDef> = {
  // ── TOP CORRIDOR ROOMS ──────────────────────────────────
  restroom_nw:    { label: "Restroom (NW)",    x: 62,  y: 58,  w: 82, h: 56, type: "facility",  accessible: true },
  classroom_101:  { label: "Classroom 101",    x: 154, y: 58,  w: 82, h: 56, type: "classroom", accessible: true },
  classroom_102:  { label: "Classroom 102",    x: 246, y: 58,  w: 82, h: 56, type: "classroom", accessible: true },
  classroom_103:  { label: "Classroom 103",    x: 338, y: 58,  w: 82, h: 56, type: "classroom", accessible: true },
  classroom_104:  { label: "Classroom 104",    x: 430, y: 58,  w: 82, h: 56, type: "classroom", accessible: true },
  seminar_hall:   { label: "Seminar Hall",     x: 522, y: 58,  w: 82, h: 56, type: "common",    accessible: true },
  classroom_105:  { label: "Classroom 105",    x: 614, y: 58,  w: 82, h: 56, type: "classroom", accessible: true },
  classroom_106:  { label: "Classroom 106",    x: 706, y: 58,  w: 82, h: 56, type: "classroom", accessible: true },
  classroom_107:  { label: "Classroom 107",    x: 798, y: 58,  w: 82, h: 56, type: "classroom", accessible: true },
  classroom_108:  { label: "Classroom 108",    x: 890, y: 58,  w: 82, h: 56, type: "classroom", accessible: true },
  restroom_ne:    { label: "Restroom (NE)",    x: 982, y: 58,  w: 82, h: 56, type: "facility",  accessible: true },

  corridor_top:   { label: "Top Corridor",     x: 522, y: 146, w: 0,  h: 0,  type: "corridor",  accessible: true, virtual: true },

  // ── LEFT WING ROOMS ──────────────────────────────────────
  computer_lab1:  { label: "Computer Lab 1",   x: 62,  y: 188, w: 82, h: 56, type: "lab",       accessible: true },
  electronics_lab:{ label: "Electronics Lab",  x: 62,  y: 254, w: 82, h: 56, type: "lab",       accessible: true },
  classroom_109:  { label: "Classroom 109",    x: 62,  y: 320, w: 82, h: 56, type: "classroom", accessible: true },
  classroom_110:  { label: "Classroom 110",    x: 62,  y: 386, w: 82, h: 56, type: "classroom", accessible: true },
  store_room:     { label: "Store Room",       x: 62,  y: 452, w: 82, h: 56, type: "service",   accessible: false },

  corridor_left:  { label: "Left Corridor",    x: 176, y: 320, w: 0,  h: 0,  type: "corridor",  accessible: true, virtual: true },

  // ── INNER LEFT BLOCK ─────────────────────────────────────
  staircase_left: { label: "Staircase (Left)", x: 254, y: 188, w: 70, h: 56, type: "staircase", accessible: false },
  lift_left:      { label: "Lift (Left)",      x: 254, y: 254, w: 70, h: 56, type: "lift",      accessible: true },
  faculty_room:   { label: "Faculty Room",     x: 236, y: 320, w: 88, h: 56, type: "office",    accessible: true },
  deans_office:   { label: "Dean's Office",    x: 236, y: 386, w: 88, h: 56, type: "office",    accessible: true },
  admin_office:   { label: "Admin Office",     x: 236, y: 452, w: 88, h: 56, type: "office",    accessible: true },

  // ── CENTRAL BLOCK ────────────────────────────────────────
  library:        { label: "Library",          x: 394, y: 188, w: 128, h: 56, type: "common",   accessible: true },
  study_lounge:   { label: "Study Lounge",     x: 394, y: 254, w: 128, h: 56, type: "common",   accessible: true },
  courtyard:      { label: "Courtyard",        x: 394, y: 320, w: 128, h: 188, type: "common",  accessible: true },

  // ── INNER RIGHT BLOCK ────────────────────────────────────
  staircase_right:{ label: "Staircase (Right)",x: 596, y: 188, w: 70, h: 56, type: "staircase", accessible: false },
  lift_right:     { label: "Lift (Right)",     x: 596, y: 254, w: 70, h: 56, type: "lift",      accessible: true },
  meeting_room:   { label: "Meeting Room",     x: 596, y: 320, w: 88, h: 56, type: "common",    accessible: true },
  conference_room:{ label: "Conference Room",  x: 596, y: 386, w: 88, h: 56, type: "common",    accessible: true },
  exam_cell:      { label: "Exam Cell",        x: 596, y: 452, w: 88, h: 56, type: "office",    accessible: true },

  corridor_right: { label: "Right Corridor",   x: 744, y: 320, w: 0,  h: 0,  type: "corridor",  accessible: true, virtual: true },

  // ── RIGHT WING ROOMS ─────────────────────────────────────
  computer_lab2:  { label: "Computer Lab 2",   x: 836, y: 188, w: 82, h: 56, type: "lab",       accessible: true },
  physics_lab:    { label: "Physics Lab",      x: 836, y: 254, w: 82, h: 56, type: "lab",       accessible: true },
  chemistry_lab:  { label: "Chemistry Lab",    x: 836, y: 320, w: 82, h: 56, type: "lab",       accessible: true },
  classroom_111:  { label: "Classroom 111",    x: 836, y: 386, w: 82, h: 56, type: "classroom", accessible: true },
  classroom_112:  { label: "Classroom 112",    x: 836, y: 452, w: 82, h: 56, type: "classroom", accessible: true },

  corridor_bottom:{ label: "Bottom Corridor",  x: 522, y: 562, w: 0,  h: 0,  type: "corridor",  accessible: true, virtual: true },

  // ── BOTTOM ROOMS (shifted below the bottom corridor) ─────
  restroom_sw:    { label: "Restroom (SW)",    x: 62,  y: 590, w: 82, h: 50, type: "facility",  accessible: true },
  medical_room:   { label: "Medical Room",     x: 154, y: 590, w: 82, h: 50, type: "facility",  accessible: true },
  security_room:  { label: "Security Room",    x: 246, y: 590, w: 82, h: 50, type: "service",   accessible: true },
  principals_off: { label: "Principal's Office", x: 338, y: 590, w: 82, h: 50, type: "office",  accessible: true },
  admission_off:  { label: "Admission Office", x: 522, y: 590, w: 82, h: 50, type: "office",    accessible: true },
  staff_room:     { label: "Staff Room",       x: 614, y: 590, w: 82, h: 50, type: "office",    accessible: true },
  pantry:         { label: "Pantry",           x: 782, y: 590, w: 82, h: 50, type: "facility",  accessible: true },
  restroom_se:    { label: "Restroom (SE)",    x: 982, y: 590, w: 82, h: 50, type: "facility",  accessible: true },

  // ── ENTRANCE ─────────────────────────────────────────────
  entrance:       { label: "Entrance",         x: 430, y: 658, w: 128, h: 36, type: "common",   accessible: true },
};

// Compute center of each node
Object.keys(NODES).forEach(id => {
  const n = NODES[id];
  n.cx = n.x + (n.w || 0) / 2;
  n.cy = n.y + (n.h || 0) / 2;
});

// Corridor centerlines (used for orthogonal route rendering)
const CORRIDORS = { topY: 146, bottomY: 528, leftX: 176, rightX: 744 };

// ──────────────────────────────────────────────────────────
// ADJACENCY (undirected weighted graph)
// ──────────────────────────────────────────────────────────
type Edge = [string, string, number, boolean?];
const RAW_EDGES: Edge[] = [
  // Top rooms → top corridor
  ["restroom_nw",    "corridor_top",    6],
  ["classroom_101",  "corridor_top",    5],
  ["classroom_102",  "corridor_top",    5],
  ["classroom_103",  "corridor_top",    5],
  ["classroom_104",  "corridor_top",    4],
  ["seminar_hall",   "corridor_top",    4],
  ["classroom_105",  "corridor_top",    4],
  ["classroom_106",  "corridor_top",    5],
  ["classroom_107",  "corridor_top",    5],
  ["classroom_108",  "corridor_top",    5],
  ["restroom_ne",    "corridor_top",    6],

  ["corridor_top",   "corridor_left",   8],
  ["corridor_top",   "corridor_right",  8],
  ["corridor_top",   "staircase_left",  5],
  ["corridor_top",   "staircase_right", 5],
  ["corridor_top",   "library",         3],

  ["corridor_left",  "computer_lab1",   4],
  ["corridor_left",  "electronics_lab", 4],
  ["corridor_left",  "classroom_109",   4],
  ["corridor_left",  "classroom_110",   4],
  ["corridor_left",  "store_room",      4],
  ["corridor_left",  "restroom_sw",     5],

  ["corridor_left",  "faculty_room",    4],
  ["corridor_left",  "deans_office",    4],
  ["corridor_left",  "admin_office",    4],
  ["corridor_left",  "lift_left",       3],
  ["corridor_left",  "staircase_left",  3, true],

  ["staircase_left", "lift_left",       2, true],
  ["staircase_left", "faculty_room",    3, true],

  ["lift_left",      "faculty_room",    2],
  ["lift_left",      "deans_office",    3],

  ["faculty_room",   "library",         5],
  ["deans_office",   "study_lounge",    5],
  ["admin_office",   "courtyard",       5],
  ["admin_office",   "corridor_bottom", 4],

  ["library",        "study_lounge",    3],
  ["study_lounge",   "courtyard",       3],

  ["library",        "staircase_right", 5],
  ["study_lounge",   "meeting_room",    5],
  ["courtyard",      "conference_room", 5],
  ["courtyard",      "exam_cell",       5],

  ["staircase_right","lift_right",      2, true],
  ["staircase_right","meeting_room",    3, true],

  ["lift_right",     "meeting_room",    2],
  ["lift_right",     "conference_room", 3],

  ["corridor_right", "meeting_room",    4],
  ["corridor_right", "conference_room", 4],
  ["corridor_right", "exam_cell",       4],
  ["corridor_right", "lift_right",      3],
  ["corridor_right", "staircase_right", 3, true],

  ["corridor_right", "computer_lab2",   4],
  ["corridor_right", "physics_lab",     4],
  ["corridor_right", "chemistry_lab",   4],
  ["corridor_right", "classroom_111",   4],
  ["corridor_right", "classroom_112",   4],
  ["corridor_right", "restroom_se",     5],

  ["corridor_right", "corridor_top",    8],

  ["corridor_bottom","restroom_sw",     5],
  ["corridor_bottom","medical_room",    4],
  ["corridor_bottom","security_room",   4],
  ["corridor_bottom","principals_off",  4],
  ["corridor_bottom","admission_off",   3],
  ["corridor_bottom","staff_room",      4],
  ["corridor_bottom","pantry",          5],
  ["corridor_bottom","restroom_se",     6],
  ["corridor_bottom","entrance",        3],

  ["corridor_bottom","corridor_left",   8],
  ["corridor_bottom","corridor_right",  8],

  ["corridor_bottom","exam_cell",       4],
  ["corridor_bottom","admin_office",    4],
];

type Graph = Record<string, { node: string; w: number }[]>;

function buildGraph(wheelchairMode: boolean): Graph {
  const graph: Graph = {};
  Object.keys(NODES).forEach(id => { graph[id] = []; });
  RAW_EDGES.forEach(([a, b, w, stairsOnly]) => {
    if (wheelchairMode && stairsOnly) return;
    graph[a].push({ node: b, w });
    graph[b].push({ node: a, w });
  });
  return graph;
}

function dijkstra(graph: Graph, start: string, end: string) {
  const dist: Record<string, number> = {};
  const prev: Record<string, string | null> = {};
  const visited = new Set<string>();
  const queue: { node: string; d: number }[] = [];

  Object.keys(graph).forEach(n => { dist[n] = Infinity; prev[n] = null; });
  dist[start] = 0;
  queue.push({ node: start, d: 0 });

  while (queue.length) {
    queue.sort((a, b) => a.d - b.d);
    const { node: u } = queue.shift()!;
    if (visited.has(u)) continue;
    visited.add(u);
    if (u === end) break;
    (graph[u] || []).forEach(({ node: v, w }) => {
      if (visited.has(v)) return;
      const alt = dist[u] + w;
      if (alt < dist[v]) {
        dist[v] = alt;
        prev[v] = u;
        queue.push({ node: v, d: alt });
      }
    });
  }

  if (dist[end] === Infinity) return null;
  const path: string[] = [];
  let cur: string | null = end;
  while (cur) { path.unshift(cur); cur = prev[cur]; }
  return { path, distance: dist[end] };
}

// ──────────────────────────────────────────────────────────
// CORRIDOR-AWARE ROUTE RENDERING
// For each node we compute an "anchor" point on the nearest
// corridor centerline. Between consecutive anchors that differ
// in both axes, we insert an L-corner so the polyline runs
// strictly along corridor lines.
// ──────────────────────────────────────────────────────────
function getAnchor(id: string): { x: number; y: number } {
  const n = NODES[id];
  if (id === "corridor_top")    return { x: n.cx!, y: CORRIDORS.topY };
  if (id === "corridor_bottom") return { x: n.cx!, y: CORRIDORS.bottomY };
  if (id === "corridor_left")   return { x: CORRIDORS.leftX, y: n.cy! };
  if (id === "corridor_right")  return { x: CORRIDORS.rightX, y: n.cy! };

  // Top row rooms
  if (n.y < 120) return { x: n.cx!, y: CORRIDORS.topY };
  // Bottom row rooms / entrance
  if (n.y >= 560) return { x: n.cx!, y: CORRIDORS.bottomY };
  // Outer left wing
  if (n.x + n.w <= 150) return { x: CORRIDORS.leftX, y: n.cy! };
  // Outer right wing
  if (n.x >= 770) return { x: CORRIDORS.rightX, y: n.cy! };
  // Inner left block (offices/lifts/stairs)
  if (n.x < 390) return { x: CORRIDORS.leftX, y: n.cy! };
  // Inner right block
  if (n.x >= 590) return { x: CORRIDORS.rightX, y: n.cy! };
  // Central block — exit via top corridor
  return { x: n.cx!, y: CORRIDORS.topY };
}

function buildRoutePoints(path: string[]): { x: number; y: number }[] {
  const raw: { x: number; y: number }[] = [];
  path.forEach((id, i) => {
    const n = NODES[id];
    const a = getAnchor(id);
    if (n.virtual) {
      raw.push(a);
    } else {
      const c = { x: n.cx!, y: n.cy! };
      if (i === 0) raw.push(c, a);
      else if (i === path.length - 1) raw.push(a, c);
      else raw.push(a, c, a);
    }
  });

  const onCorridor = (p: { x: number; y: number }) =>
    p.x === CORRIDORS.leftX || p.x === CORRIDORS.rightX ||
    p.y === CORRIDORS.topY || p.y === CORRIDORS.bottomY;

  const out: { x: number; y: number }[] = [];
  for (const p of raw) {
    const last = out[out.length - 1];
    if (last && last.x === p.x && last.y === p.y) continue;
    if (last && last.x !== p.x && last.y !== p.y) {
      const c1 = { x: last.x, y: p.y };
      const c2 = { x: p.x, y: last.y };
      out.push(onCorridor(c1) ? c1 : onCorridor(c2) ? c2 : c2);
    }
    out.push(p);
  }
  return out;
}

// ──────────────────────────────────────────────────────────
// COLOUR MAP
// ──────────────────────────────────────────────────────────
const TYPE_COLORS = {
  classroom: { fill: "#d4edda", stroke: "#5a9e6f", text: "#2d6a4f" },
  lab:       { fill: "#e0d4f5", stroke: "#7b5ea7", text: "#4a2c82" },
  office:    { fill: "#fff3cd", stroke: "#c9a227", text: "#7d5a00" },
  facility:  { fill: "#f8d7da", stroke: "#c0616e", text: "#7d2535" },
  common:    { fill: "#cce5ff", stroke: "#4a90d9", text: "#1a4f8a" },
  service:   { fill: "#e2e3e5", stroke: "#888b8d", text: "#3a3d40" },
  staircase: { fill: "#ffe4b5", stroke: "#b8860b", text: "#7d5a00" },
  lift:      { fill: "#d0f0c0", stroke: "#4c9e4c", text: "#1f5c1f" },
  corridor:  { fill: "transparent", stroke: "none",   text: "#666" },
} as const;

export const Route = createFileRoute("/")({
  component: CampusNav,
});

function CampusNav() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [result, setResult] = useState<{ path: string[]; distance: number } | null>(null);
  const [wheelchair, setWheelchair] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [pickMode, setPickMode] = useState<"start" | "end">("start");
  const svgRef = useRef<SVGSVGElement | null>(null);

  const selectableNodes = Object.entries(NODES)
    .filter(([, n]) => !n.virtual)
    .sort((a, b) => a[1].label.localeCompare(b[1].label));

  const navigate = useCallback(() => {
    setError("");
    if (!from || !to) { setError("Please select both a starting point and a destination."); return; }
    if (from === to)  { setError("Start and destination are the same location."); return; }
    const graph = buildGraph(wheelchair);
    const res = dijkstra(graph, from, to);
    if (!res) {
      setError(wheelchair
        ? "No wheelchair-accessible route found. Try disabling accessibility mode."
        : "No route found between these locations.");
      setResult(null);
    } else {
      setResult(res);
    }
  }, [from, to, wheelchair]);

  const clear = () => { setResult(null); setError(""); };
  const reset = () => { setFrom(""); setTo(""); setResult(null); setError(""); setHovered(null); setPickMode("start"); };

  const handleRoomClick = (id: string) => {
    setError("");
    setResult(null);
    if (pickMode === "start") {
      setFrom(id);
      if (id === to) setTo("");
      setPickMode("end");
    } else {
      if (id === from) { setError("Destination must differ from start."); return; }
      setTo(id);
      setPickMode("start");
    }
  };

  const routePoints = result ? buildRoutePoints(result.path) : [];
  const routePolyline = routePoints.map(p => `${p.x},${p.y}`).join(" ");

  const pathSet = new Set(result ? result.path : []);
  const distance = result ? result.distance * 2.5 : 0;
  const time = result ? Math.ceil(distance / 80) : 0;

  const LEGEND: { type: keyof typeof TYPE_COLORS; label: string }[] = [
    { type: "classroom", label: "Classrooms" },
    { type: "lab",       label: "Labs" },
    { type: "office",    label: "Offices" },
    { type: "facility",  label: "Facilities" },
    { type: "common",    label: "Common Areas" },
    { type: "service",   label: "Services" },
    { type: "staircase", label: "Staircase" },
    { type: "lift",      label: "Lift" },
  ];

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#f0f4f8", minHeight: "100vh", padding: 0 }}>
      <div style={{
        background: "linear-gradient(135deg, #1a3a5c 0%, #2563a8 100%)",
        color: "#fff", padding: "14px 24px",
        display: "flex", alignItems: "center", gap: 14,
        boxShadow: "0 2px 12px rgba(0,0,0,0.18)"
      }}>
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="8" fill="#ffffff22"/>
          <path d="M16 4C11.6 4 8 7.6 8 12c0 6 8 16 8 16s8-10 8-16c0-4.4-3.6-8-8-8zm0 11a3 3 0 110-6 3 3 0 010 6z" fill="#7ed3f7"/>
        </svg>
        <div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 0.5 }}>Smart Campus Navigator</div>
          <div style={{ fontSize: 12, opacity: 0.75 }}>Indoor Navigation System · Academic Block GF</div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 0, height: "calc(100vh - 60px)", overflow: "hidden" }}>
        {/* SIDEBAR */}
        <div style={{
          width: 300, flexShrink: 0, background: "#fff",
          borderRight: "1px solid #dde3ec",
          display: "flex", flexDirection: "column",
          overflowY: "auto"
        }}>
          <div style={{ padding: "18px 16px" }}>
            <h3 style={{ margin: "0 0 14px", color: "#1a3a5c", fontSize: 14, textTransform: "uppercase", letterSpacing: 1 }}>Navigation</h3>

            <label style={{ fontSize: 12, color: "#666", fontWeight: 600 }}>Starting Location</label>
            <select value={from} onChange={e => { setFrom(e.target.value); setResult(null); }} style={selStyle("#2563a8")}>
              <option value="">— Select start —</option>
              {selectableNodes.map(([id, n]) => (
                <option key={id} value={id}>{n.label}</option>
              ))}
            </select>

            <label style={{ fontSize: 12, color: "#666", fontWeight: 600, marginTop: 10, display: "block" }}>Destination</label>
            <select value={to} onChange={e => { setTo(e.target.value); setResult(null); }} style={selStyle("#e74c3c")}>
              <option value="">— Select destination —</option>
              {selectableNodes.map(([id, n]) => (
                <option key={id} value={id}>{n.label}</option>
              ))}
            </select>

            <div style={{
              marginTop: 10, padding: "8px 10px", borderRadius: 6,
              background: pickMode === "start" ? "#e8f4ff" : "#fdecec",
              border: `1px solid ${pickMode === "start" ? "#a8cdf0" : "#f5c6cb"}`,
              fontSize: 11, color: "#333"
            }}>
              Click the map to set <b>{pickMode === "start" ? "starting location" : "destination"}</b>.
            </div>

            <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 8 }}>
              <input type="checkbox" id="wc" checked={wheelchair}
                onChange={e => { setWheelchair(e.target.checked); setResult(null); }}
                style={{ width: 16, height: 16, cursor: "pointer" }} />
              <label htmlFor="wc" style={{ fontSize: 13, color: "#2d6a4f", fontWeight: 600, cursor: "pointer" }}>
                ♿ Wheelchair Accessible Route
              </label>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 14 }}>
              <button onClick={navigate} style={btnStyle("#2563a8", "#fff")}>▶ Navigate</button>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={clear} style={{ ...btnStyle("#6c757d", "#fff"), flex: 1 }}>✕ Clear Route</button>
                <button onClick={reset} style={{ ...btnStyle("#1a3a5c", "#fff"), flex: 1 }}>⟳ Reset Map</button>
              </div>
            </div>

            {error && (
              <div style={{ background: "#fdecea", border: "1px solid #f5c6cb", borderRadius: 6, padding: "8px 12px", marginTop: 10, color: "#c0392b", fontSize: 12 }}>
                ⚠ {error}
              </div>
            )}
          </div>

          {result && (
            <div style={{ borderTop: "1px solid #dde3ec", padding: "14px 16px" }}>
              <h3 style={{ margin: "0 0 10px", color: "#1a3a5c", fontSize: 13, textTransform: "uppercase", letterSpacing: 1 }}>Route Details</h3>
              <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                <div style={statCard("#e8f4ff", "#2563a8")}>
                  <div style={{ fontSize: 18, fontWeight: 700 }}>{Math.round(distance)}m</div>
                  <div style={{ fontSize: 10 }}>Distance</div>
                </div>
                <div style={statCard("#e8fff0", "#2d6a4f")}>
                  <div style={{ fontSize: 18, fontWeight: 700 }}>{time} min</div>
                  <div style={{ fontSize: 10 }}>Est. Time</div>
                </div>
                <div style={statCard("#fff8e8", "#c9a227")}>
                  <div style={{ fontSize: 18, fontWeight: 700 }}>{result.path.filter(id => !NODES[id].virtual).length}</div>
                  <div style={{ fontSize: 10 }}>Stops</div>
                </div>
              </div>

              <div style={{ fontSize: 12, color: "#444" }}>
                <div style={{ fontWeight: 600, marginBottom: 6, color: "#1a3a5c" }}>Route Steps:</div>
                <div style={{ maxHeight: 220, overflowY: "auto" }}>
                  {result.path.filter(id => !NODES[id].virtual).map((id, i, arr) => (
                    <div key={id} style={{
                      display: "flex", alignItems: "flex-start", gap: 6,
                      padding: "4px 0", borderBottom: i < arr.length - 1 ? "1px dashed #e0e4ea" : "none"
                    }}>
                      <div style={{
                        width: 20, height: 20, borderRadius: "50%", flexShrink: 0,
                        background: i === 0 ? "#2563a8" : i === arr.length - 1 ? "#e74c3c" : "#bbb",
                        color: "#fff", fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center",
                        fontWeight: 700
                      }}>{i + 1}</div>
                      <div style={{ paddingTop: 2 }}>
                        <span style={{ fontWeight: i === 0 || i === arr.length - 1 ? 700 : 400 }}>
                          {NODES[id].label}
                        </span>
                        {i === 0 && <span style={{ color: "#2563a8", marginLeft: 4, fontSize: 10 }}>START</span>}
                        {i === arr.length - 1 && <span style={{ color: "#e74c3c", marginLeft: 4, fontSize: 10 }}>DEST</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div style={{ borderTop: "1px solid #dde3ec", padding: "14px 16px", marginTop: "auto" }}>
            <h3 style={{ margin: "0 0 10px", color: "#1a3a5c", fontSize: 12, textTransform: "uppercase", letterSpacing: 1 }}>Legend</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4 }}>
              {LEGEND.map(({ type, label }) => (
                <div key={type} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11 }}>
                  <div style={{ width: 12, height: 12, borderRadius: 2, background: TYPE_COLORS[type].fill, border: `1.5px solid ${TYPE_COLORS[type].stroke}`, flexShrink: 0 }} />
                  <span style={{ color: "#444" }}>{label}</span>
                </div>
              ))}
              <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11 }}>
                <div style={{ width: 12, height: 4, background: "#f97316", borderRadius: 2 }} />
                <span style={{ color: "#444" }}>Route</span>
              </div>
            </div>
          </div>
        </div>

        {/* MAP CANVAS */}
        <div style={{ flex: 1, overflow: "auto", background: "#e8edf3", padding: 20 }}>
          <svg
            ref={svgRef}
            viewBox="0 0 1100 720"
            style={{ width: "100%", minWidth: 900, background: "#f5f5f0", borderRadius: 10, boxShadow: "0 4px 24px rgba(0,0,0,0.12)", display: "block" }}
          >
            <rect width="1100" height="720" fill="#f5f5f0" rx="10" />

            {/* Exterior wall */}
            <rect x="44" y="44" width="1012" height="660" rx="8"
              fill="#e8e4dc" stroke="#9a9080" strokeWidth="3" />

            {/* Corridor fills */}
            <rect x="44" y="120" width="1012" height="52" fill="#ddd8cc" />
            <rect x="44" y="502" width="1012" height="52" fill="#ddd8cc" />
            <rect x="150" y="120" width="52" height="434" fill="#ddd8cc" />
            <rect x="718" y="120" width="52" height="434" fill="#ddd8cc" />

            {[
              { x: 522, y: 152, txt: "CORRIDOR", rotate: 0 },
              { x: 522, y: 534, txt: "CORRIDOR", rotate: 0 },
              { x: 176, y: 320, txt: "CORRIDOR", rotate: -90 },
              { x: 744, y: 320, txt: "CORRIDOR", rotate: -90 },
            ].map((c, i) => (
              <text key={i} x={c.x} y={c.y} textAnchor="middle"
                transform={c.rotate ? `rotate(${c.rotate},${c.x},${c.y})` : ""}
                fontSize="11" fill="#888" fontWeight={600} letterSpacing="2">
                {c.txt}
              </text>
            ))}

            {/* Decorative trees inside courtyard */}
            {[410, 440, 470, 500].map((tx, i) => (
              <g key={i} transform={`translate(${tx},470)`}>
                <circle cx="0" cy="0" r="9" fill="#66bb6a" opacity="0.7" />
                <line x1="0" y1="5" x2="0" y2="13" stroke="#5d4037" strokeWidth="2" />
              </g>
            ))}

            {/* Entrance walkway label */}
            <rect x="394" y="704" width="128" height="0" />

            {/* ROOMS */}
            {Object.entries(NODES).map(([id, node]) => {
              if (node.virtual) return null;
              const col = TYPE_COLORS[node.type] || TYPE_COLORS.service;
              const isRoute   = pathSet.has(id);
              const isStart   = !!result && result.path[0] === id;
              const isDest    = !!result && result.path[result.path.length - 1] === id;
              const isHovered = hovered === id;
              const isSel     = from === id || to === id;

              const fillColor = isRoute ? (isStart ? "#bfdbfe" : isDest ? "#fecaca" : "#fde8cc")
                              : isHovered ? "#fffde7"
                              : isSel ? "#e0f2fe"
                              : col.fill;

              const strokeColor = isStart ? "#2563a8" : isDest ? "#e74c3c"
                                : isRoute ? "#f97316"
                                : isHovered ? "#f59e0b"
                                : isSel ? "#0ea5e9"
                                : col.stroke;

              const strokeWidth = isStart || isDest ? 2.5 : isRoute ? 2 : isSel || isHovered ? 2 : 1.5;

              const words = node.label.split(" ");
              const mid   = Math.ceil(words.length / 2);
              const line1 = words.slice(0, mid).join(" ");
              const line2 = words.slice(mid).join(" ");

              return (
                <g key={id}
                  style={{ cursor: "pointer" }}
                  onClick={() => handleRoomClick(id)}
                  onMouseEnter={() => setHovered(id)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <rect
                    x={node.x} y={node.y} width={node.w} height={node.h}
                    rx="5" ry="5"
                    fill={fillColor}
                    stroke={strokeColor}
                    strokeWidth={strokeWidth}
                    style={{ transition: "all 0.2s" }}
                    filter={isHovered ? "url(#shadow)" : "none"}
                  />
                  <text x={node.cx} y={line2 ? node.cy! - 5 : node.cy! + 4}
                    textAnchor="middle" fontSize="9" fontWeight={600}
                    fill={col.text} style={{ pointerEvents: "none", userSelect: "none" }}>
                    {line1}
                  </text>
                  {line2 && (
                    <text x={node.cx} y={node.cy! + 8}
                      textAnchor="middle" fontSize="9" fontWeight={600}
                      fill={col.text} style={{ pointerEvents: "none", userSelect: "none" }}>
                      {line2}
                    </text>
                  )}

                  {node.accessible === false && (
                    <text x={node.x + node.w - 4} y={node.y + 10}
                      textAnchor="end" fontSize="8" fill="#c0392b">⚠</text>
                  )}

                  {isStart && (
                    <circle cx={node.cx} cy={node.y + 8} r="6" fill="#2563a8" />
                  )}
                  {isDest && (
                    <circle cx={node.cx} cy={node.y + 8} r="6" fill="#e74c3c" />
                  )}

                  {isHovered && (
                    <g style={{ pointerEvents: "none" }}>
                      <rect x={node.cx! - 50} y={node.y - 22} width="100" height="18" rx="4" fill="#1a3a5c" opacity="0.92" />
                      <text x={node.cx} y={node.y - 9} textAnchor="middle" fontSize="9" fill="#fff">
                        {node.label} {!node.accessible ? "⚠ Stairs" : ""}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* ROUTE POLYLINE — corridor-following */}
            {result && routePolyline && (
              <>
                <polyline
                  points={routePolyline}
                  fill="none"
                  stroke="#fff"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.6"
                />
                <polyline
                  points={routePolyline}
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="10 4"
                  opacity="0.95"
                  style={{ animation: "dash 1.5s linear infinite" }}
                />
              </>
            )}

            {/* START / END PINS */}
            {result && (() => {
              const s = NODES[result.path[0]];
              const e = NODES[result.path[result.path.length - 1]];
              return (
                <>
                  <g transform={`translate(${s.cx},${s.cy! - 20})`}>
                    <circle cx="0" cy="0" r="10" fill="#2563a8" stroke="#fff" strokeWidth="2" />
                    <text x="0" y="4" textAnchor="middle" fontSize="10" fill="#fff" fontWeight={700}>S</text>
                  </g>
                  <g transform={`translate(${e.cx},${e.cy! - 20})`}>
                    <circle cx="0" cy="0" r="10" fill="#e74c3c" stroke="#fff" strokeWidth="2" />
                    <text x="0" y="4" textAnchor="middle" fontSize="10" fill="#fff" fontWeight={700}>D</text>
                  </g>
                </>
              );
            })()}

            <defs>
              <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#0004" />
              </filter>
            </defs>

            {/* Compass */}
            <g transform="translate(80,90)">
              <circle cx="0" cy="0" r="22" fill="#fff" stroke="#aaa" strokeWidth="1.5" opacity="0.9" />
              <text x="0" y="-8" textAnchor="middle" fontSize="9" fontWeight={700} fill="#1a3a5c">N</text>
              <text x="0" y="14" textAnchor="middle" fontSize="8" fill="#888">S</text>
              <text x="-13" y="4" textAnchor="middle" fontSize="8" fill="#888">W</text>
              <text x="13" y="4" textAnchor="middle" fontSize="8" fill="#888">E</text>
              <polygon points="0,-16 3,0 0,6 -3,0" fill="#1a3a5c" />
              <polygon points="0,16 3,0 0,-6 -3,0" fill="#ccc" />
            </g>

            {!from && !result && (
              <g style={{ pointerEvents: "none" }}>
                <rect x="320" y="690" width="460" height="22" rx="11" fill="#1a3a5c" opacity="0.85" />
                <text x="550" y="705" textAnchor="middle" fontSize="11" fill="#fff">
                  💡 Click any room to set the starting location, then click your destination
                </text>
              </g>
            )}
          </svg>

          <style>{`
            @keyframes dash { to { stroke-dashoffset: -28; } }
          `}</style>
        </div>
      </div>
    </div>
  );
}

function selStyle(accent: string): CSSProperties {
  return {
    display: "block", width: "100%", marginTop: 4, padding: "7px 10px",
    borderRadius: 6, border: `1.5px solid ${accent}`, background: "#fff",
    fontSize: 13, color: "#333", outline: "none", cursor: "pointer",
    appearance: "auto",
  };
}
function btnStyle(bg: string, fg: string): CSSProperties {
  return {
    background: bg, color: fg, border: "none", borderRadius: 7,
    padding: "9px 0", fontSize: 13, fontWeight: 700, cursor: "pointer",
    width: "100%", letterSpacing: 0.4,
    boxShadow: "0 2px 6px rgba(0,0,0,0.12)",
    transition: "opacity 0.15s",
  };
}
function statCard(bg: string, color: string): CSSProperties {
  return {
    flex: 1, background: bg, borderRadius: 8,
    padding: "8px 6px", textAlign: "center",
    color, fontWeight: 600, fontSize: 11,
  };
}
