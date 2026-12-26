/* MONO v2 (image-led): a black-and-white concept spot. Act 1: a photographed empty stage under a
   spotlight, the word MIND landing in the beam. Act 2: full-bleed macro eye, caption. Act 3: the
   lit 3D void room returns — eye-disc on its stem, pupil tracking the action, MIND flipping in and
   toppling, SPACE opening far behind, camera flight on measured fit-distance stops. Act 4: back to
   the stage image, STILLNESS lettered in. Landscape 1920x1080, 30 fps, 14 s. Stage/eye photos are
   AI-generated assets (assets/stage.jpg, assets/eye.jpg). */
var f = MG.film({ name: 'Mono', w: 1920, h: 1080, fps: 30, dur: 14, bg: '#060607', fonts: { disp: 'Anton-Regular', xbold: 'Archivo-ExtraBold', type: 'SpecialElite-Regular' } });
var WHITE = '#ececf0', SIDE = '#76767e';
var DISC = [-1350, -1150, 1500];

f.scene('Monochrome', 0, 14, function (s) {

  /* ---------- act 1: the stage photograph ---------- */
  var stage1 = s.image('stage.jpg', { cover: [s.W, s.H], x: s.W / 2, y: s.H / 2, name: 'stage photo' });
  stage1.life(0, 2.35);
  stage1.anim('scale', [[0, 113], [2.35, 102, 'ioSoft']]);
  var mindWord = s.text('MIND', { font: 'disp', size: 430, color: WHITE, x: 990, y: 500, name: 'mind word', max: 1300 });
  mindWord.life(0.25, 2.35);
  mindWord.anim('scale', [[0.25, 150], [0.75, 100, 'back']]);
  mindWord.anim('op', [[0.25, 0], [0.5, 100, 'hold'], [2.0, 100, 'hold'], [2.35, 0, 'ioSoft']]);
  var sub1 = s.text('the stage', { font: 'type', size: 46, color: '#c9ccd4', x: 990, y: 775, name: 'stage sub' });
  sub1.life(0.8, 2.35);
  sub1.anim('op', [[0.8, 0], [1.15, 100, 'ioSoft'], [2.0, 100, 'hold'], [2.35, 0, 'ioSoft']]);

  /* dust motes drifting through the beam (both stage acts) */
  var di, dx, dy;
  for (di = 0; di < 9; di++) {
    dx = 330 + di * 65; dy = 300 + (di * 97) % 480;
    var mote = s.rect(5, 5, { x: dx, y: dy, fill: '#dfe3ea', op: 0, name: 'dust mote' });
    mote.life(0, 2.35);
    mote.anim('op', [[0, 0], [0.5, 45, 'ioSoft'], [2.0, 45, 'hold'], [2.35, 0, 'ioSoft']]);
    mote.anim('pos', [[0, [dx, dy]], [2.35, [dx + 55, dy + 42], 'drift']]);
    var mote2 = s.rect(5, 5, { x: dx, y: dy, fill: '#dfe3ea', op: 0, name: 'dust mote 2' });
    mote2.life(10.55, null);
    mote2.anim('op', [[10.55, 0], [11.1, 45, 'ioSoft']]);
    mote2.anim('pos', [[10.55, [dx, dy]], [14, [dx + 60, dy + 48], 'drift']]);
  }

  /* ---------- act 2: the macro eye ---------- */
  var eyeImg = s.image('eye.jpg', { cover: [s.W, s.H], x: s.W / 2, y: s.H / 2, op: 0, name: 'eye photo' });
  eyeImg.life(2.3, 4.75);
  eyeImg.anim('op', [[2.3, 0], [2.45, 100, 'hold']]);
  eyeImg.anim('scale', [[2.3, 112], [4.75, 101, 'ioSoft']]);
  var eyeCap = s.text('THE EYE WATCHES', { font: 'xbold', size: 60, color: WHITE, x: 960, y: 935, name: 'eye caption', max: 1200 });
  eyeCap.life(2.85, 4.75);
  eyeCap.anim('op', [[2.85, 0], [3.2, 100, 'ioSoft'], [4.35, 100, 'hold'], [4.75, 0, 'ioSoft']]);
  eyeCap.anim('scale', [[2.85, 118], [3.3, 100, 'back']]);

  /* ---------- act 4: back to the stage ---------- */
  var stage2 = s.image('stage.jpg', { cover: [s.W, s.H], x: s.W / 2, y: s.H / 2, op: 0, name: 'stage photo 2' });
  stage2.life(10.3, 14);
  stage2.anim('op', [[10.3, 0], [10.95, 100, 'ioSoft']]);
  stage2.anim('scale', [[10.3, 121], [12.0, 112, 'ioSoft'], [14, 105, 'drift']]);
  stage2.anim('pos', [[10.3, [960, 540]], [14, [942, 531], 'drift']]);
  var still = s.text('STILLNESS', { font: 'disp', size: 285, color: WHITE, x: 960, y: 580, name: 'stillness word', max: 1700 });
  still.life(11.0, 14);
  still.anim('scale', [[11.0, 136], [11.55, 100, 'back']]);
  still.anim('op', [[11.0, 0], [11.3, 100, 'hold']]);
  var sub4 = s.text('the mind rests', { font: 'type', size: 46, color: '#c9ccd4', x: 960, y: 800, name: 'rest sub' });
  sub4.life(12.0, 14);
  sub4.anim('op', [[12.0, 0], [12.45, 100, 'ioSoft']]);


  /* ---------- act 3: the lit void room (proven v1 staging) ---------- */
  var cam = ST.camera(s, { zoom: 2880, blur: 40 });
  var room = ST.room(s, { z: 0, depth: 3400, w: 5400, h: 2800, color: '#161618', open: true, life: [4.65, 10.65] });

  ST.lamp(s, 'ambient', { power: 22, color: '#aeb6c8', life: [4.65, 10.65] });
  ST.lamp(s, 'point', { from: [200, -900, 1100], power: 55, color: '#e8ecf4', life: [4.65, 10.65], name: 'front fill' });
  ST.lamp(s, 'spot', { from: [-560, -2320, 820], to: [DISC[0], -1120, 1520], power: 150, color: '#f2f4ff', cone: 50, feather: 70, shadow: 62, soft: 42, on: 5.75, how: 'clunk', life: [4.65, 10.65], name: 'key spot' });
  ST.lamp(s, 'point', { from: [400, -800, 2700], power: 42, color: '#cdd8ff', life: [4.65, 10.65], name: 'rim' });

  function ellipsePts(rx, ry) {
    var pts = [], i, a;
    for (i = 0; i < 28; i++) { a = i * Math.PI * 2 / 28; pts.push([Math.cos(a) * rx, Math.sin(a) * ry]); }
    return pts;
  }

  var disc = ST.extrude(s, { shape: MG.poly(ellipsePts(520, 520), true, 0), x: DISC[0], y: DISC[1], z: DISC[2], depth: 130, color: WHITE, side: '#8a8a90', life: [4.65, 10.65], name: 'disc' });
  ST.box(s, { x: DISC[0], y: -175, z: DISC[2], w: 70, h: 350, d: 70, front: '#3a3a3e', top: '#55555a', side: '#2c2c30', life: [4.65, 10.65], name: 'stem' });

  var eye = ST.extrude(s, { shape: MG.poly(ellipsePts(235, 168), true, 0), x: DISC[0], y: DISC[1], z: DISC[2] - 60, depth: 24, color: '#f2f2f4', side: '#9a9aa2', shadow: false, life: [4.65, 10.65], name: 'eyeball' });
  var pupil = ST.extrude(s, { shape: MG.poly(ellipsePts(82, 108), true, 0), x: DISC[0], y: DISC[1], z: DISC[2] - 95, depth: 18, color: '#0b0b0d', side: '#26262a', shadow: false, life: [4.65, 10.65], name: 'pupil' });
  pupil.nul.anim('pos', [[4.65, [DISC[0], DISC[1], DISC[2] - 95], 'hold'], [6.1, [DISC[0], DISC[1], DISC[2] - 95], 'hold'], [7.1, [DISC[0] + 34, DISC[1] - 14, DISC[2] - 95], 'ioSoft'], [8.9, [DISC[0] + 38, DISC[1] - 8, DISC[2] - 95], 'hold'], [9.9, [DISC[0] - 40, DISC[1] + 12, DISC[2] - 95], 'ioSoft'], [10.65, [DISC[0] - 26, DISC[1] + 4, DISC[2] - 95], 'ioSoft']]);

  var LINE = { front: '#838488', top: '#a9aab0', side: '#5c5c60' };
  ST.box(s, { x: DISC[0], y: -8, z: 1900, w: 2600, h: 16, d: 30, front: LINE.front, top: LINE.top, side: LINE.side, life: [4.65, 10.65], name: 'pitch centre' });
  ST.box(s, { x: DISC[0] - 1250, y: -8, z: 1900, w: 16, h: 16, d: 2800, front: LINE.front, top: LINE.top, side: LINE.side, life: [4.65, 10.65], name: 'pitch left' });
  ST.box(s, { x: DISC[0] + 1250, y: -8, z: 1900, w: 16, h: 16, d: 2800, front: LINE.front, top: LINE.top, side: LINE.side, life: [4.65, 10.65], name: 'pitch right' });
  var ci, ca;
  for (ci = 0; ci < 14; ci++) {
    ca = ci * Math.PI * 2 / 14;
    ST.box(s, { x: DISC[0] + Math.cos(ca) * 430, y: -7, z: DISC[2] + Math.sin(ca) * 430, w: 150, h: 14, d: 18, ry: -(ca * 57.2958) - 90, front: LINE.front, top: LINE.top, side: LINE.side, life: [4.65, 10.65], name: 'pitch arc' });
  }

  var mind = ST.block(s, 'MIND', { font: 'disp', size: 600, x: 500, y: -420, z: 2400, color: WHITE, side: SIDE, life: [4.65, 10.65] });
  mind.letters('flip', { t: 5.6, each: 0.05, dur: 0.4 }).topple(7.6, -80, { dur: 0.55 });
  var space = ST.block(s, 'SPACE', { font: 'disp', size: 600, x: -700, y: -1250, z: 3000, color: '#dfe3ea', side: '#6a6e78', life: [4.65, 10.65] });
  space.letters('door', { t: 8.9, each: 0.06, dur: 0.5 });

  var beam = ST.beam(s, { x: DISC[0] + 150, y: -2350, z: 1420, length: 1620, w0: 230, w1: 1000, color: '#e9eefc', op: 0, on: 5.9, rot: -6 });
  beam.anim('op', [[5.9, 0], [6.45, 15, 'ioSoft']]);



  /* flight stops: v1 measured fit-distance stops, retimed into the 4.65-10.65 window */
  ST.flight(cam, [
    { t: 0, pos: [-1180, -1320, -2500], at: [-1050, -1150, 1500], g: 0.55 },
    { t: 2.3, pos: [-1100, -1270, -2250], at: [-1050, -1150, 1500], g: 0.55 },
    { t: 4.65, pos: [-1050, -1250, -2100], at: [-1050, -1150, 1500], g: 0.55 },
    { t: 6.3, pos: [-970, -1210, -1950], at: [-1010, -1120, 1500], g: 0.5 },
    { t: 7.5, pos: [500, -850, 170], at: [500, -720, 2400], g: 0.35 },
    { t: 8.5, pos: [480, -870, 150], at: [500, -720, 2400], g: 0.55 },
    { t: 9.55, pos: [650, -1400, 500], at: [-600, -1520, 3000], g: 0.4 },
    { t: 10.65, pos: [550, -1300, -2450], at: [-220, -1050, 2200], g: 0.3 }
  ], []);

  s.vignette('#000000', 30);
});

f.music('music.wav', -11);
f.sfx('clunk', 1.18, -9); f.sfx('riser', 0.7, -14);
f.sfx('whoosh', 2.28, -13);
f.sfx('thud', 5.62, -9);
f.sfx('whoosh', 8.88, -13);
f.sfx('hit', 10.55, -12);
f.done();
