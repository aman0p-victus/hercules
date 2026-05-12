import { locations } from '../data/locations';
import { routeProfiles } from '../data/routeProfiles';
import { routeAliases } from '../data/routeAliases';

const userPoint = { id:'you', name:'My Location', lat:15.14425, lng:73.96135 };

export function normalizeRouteId(value) {
  const raw = String(value || '').toLowerCase().trim().replace(/[^a-z0-9\s_]/g, ' ').replace(/\s+/g, ' ');
  if (!raw) return 'entrance';

  if (locations.some(l => l.id === raw)) return raw;
  if (routeAliases[raw]) return routeAliases[raw];

  const keys = Object.keys(routeAliases).sort((a,b) => b.length - a.length);
  for (const key of keys) {
    const pattern = new RegExp(`(^|\\s)${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(\\s|$)`);
    if (pattern.test(raw)) return routeAliases[key];
  }

  const exactName = locations.find(l => l.name.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim() === raw);
  return exactName ? exactName.id : null;
}

export function getLoc(id) {
  if (id === 'you') return userPoint;
  const cleanId = normalizeRouteId(id) || id;
  return locations.find(l => l.id === cleanId) || null;
}

export function routeWaypoints(from, to, slow = false) {
  const fountain = getLoc('fountain');
  const parking = getLoc('parking_elderly');

  if (!from || !to) return [];
  if (from.id === to.id) return [[from.lat, from.lng]];
  if (to.id === 'parking_elderly') return [[from.lat,from.lng], [to.lat,to.lng]];
  if (to.id === 'buggy_stop') return [[from.lat,from.lng], [to.lat,to.lng]];

  if (['admission','hostel'].includes(to.id)) {
    return slow ? [[from.lat,from.lng], [parking.lat,parking.lng], [to.lat,to.lng]] : [[from.lat,from.lng], [to.lat,to.lng]];
  }
  if (['cafeteria','bank','medical','acad_a','acad_b','library'].includes(to.id)) {
    return slow ? [[from.lat,from.lng], [parking.lat,parking.lng], [fountain.lat,fountain.lng], [to.lat,to.lng]] : [[from.lat,from.lng], [fountain.lat,fountain.lng], [to.lat,to.lng]];
  }
  return [[from.lat,from.lng], [fountain.lat,fountain.lng], [to.lat,to.lng]];
}

export function getRouteColor(routeMode, destinationId) {
  switch (routeMode) {
    case 'slow': return '#ffab40';
    case 'night': return '#32f58d';
    case 'evacuation': return '#ff4d6d';
    case 'medical-fast': return '#ff5252';
    case 'wheelchair-priority': return '#32f58d';
    default:
      if (destinationId === 'medical') return '#ff5252';
      return '#22d3ee';
  }
}

export function getRouteProfile(toId, from, to, mapInstance) {
  if (routeProfiles[toId]) return routeProfiles[toId];
  const distance = mapInstance
    ? Math.max(40, Math.round(mapInstance.distance([from.lat, from.lng], [to.lat, to.lng])))
    : 200;
  return {
    distance,
    time: '3 min',
    slowTime: '5 min',
    note: `you will arrive at ${to.name}`,
    steps: [`Start from ${from.name}`, `Follow the marked accessible campus path`, `Arrive at ${to.name}`]
  };
}

export function getRouteBadge(routeMode, toType) {
  if (routeMode === 'night') return 'Night safe';
  if (routeMode === 'evacuation') return 'Evacuation';
  if (routeMode === 'medical-fast') return 'Medical fast';
  if (routeMode === 'wheelchair-priority') return 'Wheelchair priority';
  if (toType === 'buggy') return 'Buggy pickup';
  if (toType === 'parking') return 'Reserved parking';
  if (toType === 'water') return 'Water outlet';
  if (toType === 'wc') return 'Restroom';
  if (toType === 'ramp') return 'Ramp';
  if (toType === 'elevator') return 'Elevator';
  return 'Accessible';
}

export { userPoint };
