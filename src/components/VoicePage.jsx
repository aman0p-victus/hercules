import React, { useRef, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { speak, cancelSpeech, createRecognition, parseVoiceCommand, setMuteUntil } from '../utils/voice';
import { getLoc } from '../utils/routing';

export default function VoicePage() {
  const ctx = useApp();
  const recognitionRef = useRef(null);
  const lastCmd = useRef('');
  const lastAt = useRef(0);

  const stopVoice = useCallback(() => {
    ctx.setVoiceOn(false);
    try { if (recognitionRef.current) { recognitionRef.current.onend = null; recognitionRef.current.abort(); } } catch(e){}
    recognitionRef.current = null;
    cancelSpeech();
  }, [ctx]);

  const startRecognition = useCallback(() => {
    if (!ctx.voiceOn || window.__voiceSpeaking) return;
    const rec = createRecognition(
      (e) => {
        const last = e.results[e.results.length - 1];
        if (!last || !last.isFinal) return;
        const t = last[0].transcript.trim();
        const norm = t.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
        const now = Date.now();
        if (norm === lastCmd.current && now - lastAt.current < 1600) return;
        lastCmd.current = norm; lastAt.current = now;
        handleVoiceCommand(t);
      },
      () => {},
      () => { if (ctx.voiceOn && !window.__voiceSpeaking) setTimeout(() => startRecognition(), 350); }
    );
    if (!rec) return;
    recognitionRef.current = rec;
    try { rec.start(); } catch(e){}
  }, [ctx]);

  const handleVoiceCommand = useCallback((t) => {
    const original = t.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
    const cmd = parseVoiceCommand(original);

    switch(cmd.type) {
      case 'stop': stopVoice(); speak('Navigation stopped.', { force:true }); break;
      case 'sos': ctx.switchPage('sos'); speak('Emergency section opened.', { force:true }); break;
      case 'lostfound': ctx.openModal('🎒','Lost & Found','Report or search a lost item.','info'); break;
      case 'crowd': ctx.openModal('👥','Live Crowd Density','Canteen high, Fountain Court medium, Library low.','info'); break;
      case 'night': document.body.classList.toggle('night-safe'); ctx.showToast('🌙 Night safe-route toggled'); break;
      case 'evacuation': ctx.setRouteMode('evacuation'); ctx.switchPage('map'); ctx.showToast('🚨 Evacuation route'); break;
      case 'battery': document.body.classList.toggle('battery-mode'); ctx.showToast('🔋 Battery saver toggled'); break;
      case 'nearesthelp': ctx.openModal('🤖','Nearest Help AI','Student Volunteer Aditi — 55m, Security Desk — 95m, Medical Centre — 140m.','help'); break;
      case 'wheelchair-priority': ctx.setRouteMode('wheelchair-priority'); ctx.switchPage('map'); ctx.showToast('♿ Wheelchair priority ON'); break;
      case 'medical-fast': ctx.setRouteMode('medical-fast'); ctx.switchPage('map'); break;
      case 'construction': speak('Construction alert. East path is blocked. Use Fountain Court detour.', { force:true }); ctx.showToast('🚧 Construction active'); break;
      case 'slow': ctx.setRouteMode('slow'); ctx.setSlowed(true); ctx.showToast('🐢 Slow pace mode on'); break;
      case 'buggy': ctx.showToast('🛺 Buggy request sent · ETA 4 min'); ctx.switchPage('map'); break;
      case 'route':
        const loc = getLoc(cmd.id);
        if (loc) { ctx.switchPage('map'); ctx.showToast(`♿ Navigating to ${loc.name}`); }
        break;
      default: speak('I did not catch the exact place. Try: library, canteen, medical, parking, or buggy stop.', { force:true });
    }
  }, [ctx, stopVoice]);

  const toggleVoice = () => {
    if (ctx.voiceOn) { stopVoice(); speak('Voice guidance stopped.', { force:true }); return; }
    ctx.setVoiceOn(true);
    speak('Voice command activated', { force:true, onEnd: () => startRecognition() });
  };

  const simVoice = (cmd) => { handleVoiceCommand(cmd); ctx.showToast('🗣️ "' + cmd + '"'); };

  if (ctx.activePage !== 'voice') return <div className="page" id="page-voice"></div>;

  return (
    <div className="page active" id="page-voice">
      <div className="voice-page">
        <div className="v-orb-wrap">
          <div className="v-ring"></div><div className="v-ring"></div><div className="v-ring"></div>
          <div className={`v-orb ${ctx.voiceOn ? 'on' : ''}`} onClick={toggleVoice}>🎙️</div>
        </div>
        <div className="v-status">{ctx.voiceOn ? '🎙️ Listening…' : 'Tap to start voice guidance'}</div>
        <div className="v-sub">Hands-free navigation for wheelchair users, elderly, and visually impaired.</div>
        <div className="v-transcript">{ctx.voiceOn ? 'Voice command activated. Say: "Library", "Water", "Medical", "SOS", or "Stop".' : 'Your spoken command will appear here…'}</div>
        <div className="v-cmds">
          <div className="sec-label">Try saying…</div>
          {[
            ['"Take me to the library"','navigate'],
            ['"Take me to cafeteria"','route'],
            ['"Book buggy for me"','buggy'],
            ['"Where is reserved parking"','parking'],
            ['"Where is the nearest ramp?"','locate'],
            ['"Find rest area"','search'],
            ['"Where is water?"','search'],
            ['"I need help"','SOS'],
            ['"Any construction nearby?"','warn'],
            ['"Slow pace mode"','elderly'],
          ].map(([text, tag], i) => (
            <div className="v-cmd" key={i} onClick={() => simVoice(text.replace(/"/g,''))}>
              <span className="vico">🗣️</span>
              <span style={{ flex:1, color:'var(--text2)' }}>{text}</span>
              <span className="vtag">{tag}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
