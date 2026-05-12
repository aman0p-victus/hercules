export const CENTER = [15.1448, 73.9620];

export const locations = [
  { id:'entrance', name:'Main Entrance', lat:15.1440, lng:73.9612, type:'entrance', icon:'🚪', desc:'Main entry gate of Parul University Goa. Security desk, accessible ramp, buggy support and reserved parking nearby.', hasRamp:true },
  { id:'admission', name:'Admission Cell', lat:15.14455, lng:73.96075, type:'office', icon:'📝', desc:'Admission Cell on the left side after entering the campus. Accessible front entrance and waiting area.', hasRamp:true },
  { id:'hostel', name:'Hostel Block', lat:15.14515, lng:73.96055, type:'hostel', icon:'🏠', desc:'Hostel block on the left-side campus path. Elevator support, ramp entry and garden-side rest point.', hasRamp:true },
  { id:'fountain', name:'Fountain Court', lat:15.14475, lng:73.96185, type:'rest', icon:'⛲', desc:'Central fountain court and main rest zone. Best landmark for directions, benches, shade and water nearby.', hasRamp:false },
  { id:'acad_a', name:'Academic Block', lat:15.14510, lng:73.96265, type:'building', icon:'🏫', desc:'Academic Block on the right side of campus. Ramp access, elevator, accessible WC and water point.', hasRamp:true },
  { id:'acad_b', name:'Academic Extension', lat:15.14535, lng:73.96295, type:'building', icon:'🏢', desc:'Academic extension/lab side. Accessible path from Fountain Court and Academic Block.', hasRamp:true },
  { id:'cafeteria', name:'Canteen', lat:15.14435, lng:73.96285, type:'food', icon:'🍽️', desc:'Campus canteen on the right side. Accessible side entry and nearby rest/water point.', hasRamp:true },
  { id:'bank', name:'Campus Bank', lat:15.14465, lng:73.96310, type:'bank', icon:'🏦', desc:'Bank counter near canteen and academic side. Accessible flat route from Fountain Court.', hasRamp:true },
  { id:'library', name:'Library', lat:15.14555, lng:73.96230, type:'building', icon:'📚', desc:'Library/study area. Wide ramp, quiet rest zone, accessible WC and water point.', hasRamp:true },
  { id:'medical', name:'Medical Centre', lat:15.14415, lng:73.96235, type:'medical', icon:'🏥', desc:'Campus medical help point. Fast accessible route, SOS support and first-aid assistance.', hasRamp:false },

  { id:'elev1', name:'Elevator — Academic Block', lat:15.14505, lng:73.96258, type:'elevator', icon:'🛗', desc:'Academic Block elevator. Braille buttons, audio announcement and wide doors.' },
  { id:'elev2', name:'Elevator — Hostel', lat:15.14512, lng:73.96062, type:'elevator', icon:'🛗', desc:'Hostel elevator. Useful for elderly visitors and wheelchair users.' },

  { id:'ramp1', name:'Main Gate Ramp', lat:15.14408, lng:73.96128, type:'ramp', icon:'♿', desc:'Ramp at campus entry. Tactile guide and handrail support.' },
  { id:'ramp2', name:'Admission Cell Ramp', lat:15.14450, lng:73.96082, type:'ramp', icon:'♿', desc:'Accessible ramp to Admission Cell waiting area.' },
  { id:'ramp3', name:'Academic Block Ramp', lat:15.14500, lng:73.96250, type:'ramp', icon:'♿', desc:'Main ramp to Academic Block. Recommended academic route.' },
  { id:'ramp4', name:'Canteen Ramp', lat:15.14428, lng:73.96272, type:'ramp', icon:'♿', desc:'Gentle ramp to Canteen side entry.' },
  { id:'ramp5', name:'Hostel Ramp', lat:15.14505, lng:73.96050, type:'ramp', icon:'♿', desc:'Hostel block ramp. Buggy drop can be requested nearby.' },
  { id:'ramp6', name:'Library Ramp', lat:15.14548, lng:73.96222, type:'ramp', icon:'♿', desc:'Wide covered ramp to Library/study area.' },

  { id:'wc1', name:'WC — Academic Block', lat:15.14500, lng:73.96275, type:'wc', icon:'🚻', desc:'Accessible restroom in Academic Block ground floor. Grab bars and emergency cord.' },
  { id:'wc2', name:'WC — Canteen Side', lat:15.14435, lng:73.96272, type:'wc', icon:'🚻', desc:'Accessible restroom near canteen side.' },
  { id:'wc3', name:'WC — Hostel', lat:15.14520, lng:73.96065, type:'wc', icon:'🚻', desc:'Accessible restroom in Hostel Block.' },

  { id:'water1', name:'Water — Fountain Court', lat:15.14478, lng:73.96195, type:'water', icon:'💧', desc:'Accessible-height water point near central fountain.' },
  { id:'water2', name:'Water — Academic Block', lat:15.14502, lng:73.96278, type:'water', icon:'💧', desc:'Water point near Academic Block entrance.' },
  { id:'water3', name:'Water — Canteen', lat:15.14442, lng:73.96295, type:'water', icon:'💧', desc:'Water point near canteen seating.' },
  { id:'water4', name:'Water — Hostel', lat:15.14510, lng:73.96080, type:'water', icon:'💧', desc:'Water point near Hostel path.' },

  { id:'rest1', name:'Fountain Rest Zone', lat:15.14480, lng:73.96180, type:'rest', icon:'🌿', desc:'Main central rest area around the fountain. Benches, shade and water nearby.' },
  { id:'rest2', name:'Admission Waiting Area', lat:15.14455, lng:73.96095, type:'rest', icon:'🌿', desc:'Waiting/rest space outside Admission Cell.' },
  { id:'rest3', name:'Canteen Seating', lat:15.14425, lng:73.96298, type:'rest', icon:'🌿', desc:'Seating area near Canteen. Suitable for elderly users.' },
  { id:'rest4', name:'Academic Corridor Seating', lat:15.14510, lng:73.96240, type:'rest', icon:'🌿', desc:'Indoor corridor seating near Academic Block.' },

  { id:'const1', name:'⚠ Narrow Path Zone', lat:15.14520, lng:73.96170, type:'construction', icon:'🚧', desc:'Narrow path near central side. Wheelchair users should use Fountain Court detour.' },
  { id:'const2', name:'⚠ Service Lane Detour', lat:15.14490, lng:73.96320, type:'construction', icon:'🚧', desc:'Avoid service lane near right side. Use main accessible path.' },

  { id:'buggy_stop', name:'Buggy Pickup Stop', lat:15.14455, lng:73.96155, type:'buggy', icon:'🛺', desc:'Buggy pickup near entrance/Fountain route. Priority for elderly, injured students, visitors and wheelchair users.' },
  { id:'parking_elderly', name:'Reserved Accessible Parking', lat:15.14418, lng:73.96142, type:'parking', icon:'🅿️', desc:'Reserved accessible parking bays near Main Entrance. Flat access to campus and buggy pickup nearby.' },
];

export const markerColors = {
  building:'#4a8ab0', entrance:'#e6a817', office:'#38e8ff', food:'#e6a817', bank:'#ffc857', hostel:'#58c4dc',
  sports:'#4a8ab0', elevator:'#bb86fc', ramp:'#00e676', wc:'#f48fb1',
  water:'#60a5fa', rest:'#ffab40', medical:'#ff5252', construction:'#ffab40', buggy:'#f59e0b', parking:'#f59e0b'
};
