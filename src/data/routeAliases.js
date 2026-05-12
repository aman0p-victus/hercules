export const routeAliases = {
  entrance:'entrance', gate:'entrance', main:'entrance', entry:'entrance',
  admission:'admission', office:'admission', admin:'admission',
  hostel:'hostel', dorm:'hostel',
  fountain:'fountain', central:'fountain', court:'fountain', quad:'fountain',
  academic:'acad_a', 'academic a':'acad_a', 'academic block':'acad_a', 'block a':'acad_a',
  'academic b':'acad_b', 'academic extension':'acad_b', 'block b':'acad_b', lab:'acad_b',
  cafeteria:'cafeteria', canteen:'cafeteria', food:'cafeteria', cafe:'cafeteria',
  bank:'bank', atm:'bank',
  library:'library', study:'library', books:'library',
  medical:'medical', clinic:'medical', nurse:'medical', hospital:'medical', firstaid:'medical', 'first aid':'medical',
  parking:'parking_elderly', reserved:'parking_elderly', 'reserved parking':'parking_elderly',
  buggy:'buggy_stop', cart:'buggy_stop', pickup:'buggy_stop', shuttle:'buggy_stop',
  water:'water2', 'water outlet':'water2', restroom:'wc1', toilet:'wc1', washroom:'wc1', ramp:'ramp3', elevator:'elev1', lift:'elev1', rest:'rest4', bench:'rest4'
};

export const voiceDestinationAliases = [
  { id:'admission', phrases:['admission cell','admission office','admin office','admission','office'] },
  { id:'acad_b', phrases:['academic block b','academic b','block b','academic extension','extension block','lab block','labs'] },
  { id:'acad_a', phrases:['academic block a','academic a','block a','academic block','academic','classroom','classrooms'] },
  { id:'parking_elderly', phrases:['reserved accessible parking','reserved parking','accessible parking','elderly parking','parking'] },
  { id:'buggy_stop', phrases:['buggy pickup stop','buggy stop','buggy pickup','pickup point','pickup stop','shuttle stop','cart stop'] },
  { id:'medical', phrases:['medical centre','medical center','medical room','medical','clinic','first aid','firstaid','nurse','hospital'] },
  { id:'cafeteria', phrases:['cafeteria','canteen','food court','food','cafe'] },
  { id:'library', phrases:['library','study area','study room','books'] },
  { id:'hostel', phrases:['hostel block','hostel','dormitory','dorm'] },
  { id:'fountain', phrases:['fountain court','central fountain','fountain','central court','quad'] },
  { id:'entrance', phrases:['main entrance','entrance gate','main gate','entry gate','entrance','gate'] },
  { id:'bank', phrases:['campus bank','bank counter','bank','atm'] },
  { id:'water2', phrases:['nearest water outlet','water outlet','drinking water','water point','water'] },
  { id:'wc1', phrases:['nearest restroom','accessible restroom','washroom','bathroom','toilet','restroom','wc'] },
  { id:'ramp3', phrases:['nearest ramp','accessible ramp','wheelchair ramp','ramp'] },
  { id:'elev1', phrases:['nearest elevator','elevator','lift'] },
  { id:'rest4', phrases:['nearest rest area','rest area','rest zone','bench','seating','sit'] }
];
