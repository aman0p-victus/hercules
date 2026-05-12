import { locations } from '../data/locations';
import { voiceDestinationAliases } from '../data/routeAliases';
import { normalizeRouteId } from './routing';

export function cleanVoiceText(t) {
  return String(t || '')
    .toLowerCase()
    .replace(/parul|campus|please|can you|could you|would you|show me|take me|navigate me|guide me|route me|go to|to the|to a|to an|where is|where are|find|nearest|nearby/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function resolveVoiceDestination(text) {
  const original = String(text || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  const cleaned = cleanVoiceText(original);

  if (locations.some(l => l.id === cleaned)) return cleaned;

  const all = [];
  voiceDestinationAliases.forEach(item => item.phrases.forEach(phrase => all.push({ id:item.id, phrase })));
  all.sort((a,b) => b.phrase.length - a.phrase.length);
  for (const item of all) {
    const safe = item.phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (new RegExp(`(^|\\s)${safe}(\\s|$)`).test(original)) return item.id;
    if (cleaned === item.phrase) return item.id;
  }

  const exactName = locations.find(l => l.name.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim() === cleaned);
  return exactName ? exactName.id : null;
}

let muteRouteSpeechUntil = 0;

export function speak(text, options = {}) {
  const { force = false, noRestart = false, onEnd } = options;
  if (!force && Date.now() < muteRouteSpeechUntil) return;
  if (!('speechSynthesis' in window)) return;

  window.speechSynthesis.cancel();
  window.__voiceSpeaking = true;

  const u = new SpeechSynthesisUtterance(text);
  u.rate = 0.88;
  u.pitch = 1.02;
  u.lang = 'en-IN';
  u.onend = () => {
    window.__voiceSpeaking = false;
    if (onEnd) onEnd();
  };
  u.onerror = () => {
    window.__voiceSpeaking = false;
    if (onEnd) onEnd();
  };
  window.speechSynthesis.speak(u);
}

export function cancelSpeech() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    setTimeout(() => window.speechSynthesis.cancel(), 80);
    setTimeout(() => window.speechSynthesis.cancel(), 250);
  }
  window.__voiceSpeaking = false;
}

export function setMuteUntil(ms) {
  muteRouteSpeechUntil = Date.now() + ms;
}

export function createRecognition(onResult, onError, onEnd) {
  if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
    return null;
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SR();
  recognition.continuous = true;
  recognition.interimResults = false;
  recognition.lang = 'en-IN';
  recognition.onresult = onResult;
  recognition.onerror = onError;
  recognition.onend = onEnd;
  return recognition;
}

export function parseVoiceCommand(original) {
  const text = cleanVoiceText(original);

  if (/\b(stop|cancel|end|off|quiet)\b/.test(original) && /\b(voice|navigation|route|guidance|speaking)\b/.test(original) || original.trim() === 'stop') {
    return { type: 'stop' };
  }

  if (/\b(help|sos|emergency|accident|injury|injured|security)\b/.test(original)) {
    return { type: 'sos' };
  }

  if (/\b(lost|found|lost and found|missing item|lost item)\b/.test(original)) {
    return { type: 'lostfound' };
  }

  if (/\b(crowd|crowded|busy|density)\b/.test(original)) {
    return { type: 'crowd' };
  }

  if (/\b(night|safe route|dark|well lit|lit path)\b/.test(original)) {
    return { type: 'night' };
  }

  if (/\b(evacuation|evacuate|exit|fire exit)\b/.test(original)) {
    return { type: 'evacuation' };
  }

  if (/\b(battery|low battery|power saving|battery saver)\b/.test(original)) {
    return { type: 'battery' };
  }

  if (/\b(nearest help|help nearby|volunteer|student coordinator|coordinator|security desk)\b/.test(original)) {
    return { type: 'nearesthelp' };
  }

  if (/\b(wheelchair priority|priority route|best wheelchair route)\b/.test(original)) {
    return { type: 'wheelchair-priority' };
  }

  if (/\b(fast medical|medical shortcut|nearest medical|health centre|health center)\b/.test(original)) {
    return { type: 'medical-fast' };
  }

  if (/\b(construction|detour|blocked|closed path|warning)\b/.test(original)) {
    return { type: 'construction' };
  }

  if (/\b(slow pace|elderly|senior|slow route|easy route|flat route)\b/.test(original)) {
    return { type: 'slow' };
  }

  if (/\b(book|call|request|get|need)\b/.test(original) && /\b(buggy|cart|shuttle|pickup)\b/.test(original)) {
    return { type: 'buggy' };
  }

  const routeId = resolveVoiceDestination(original) || normalizeRouteId(text);
  if (routeId) {
    return { type: 'route', id: routeId };
  }

  return { type: 'unknown' };
}
