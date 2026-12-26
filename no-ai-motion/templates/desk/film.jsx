/* DESK v2 (image-led): one real desk, photographed. Act 1: the flat-lay desk full-bleed, START ON
   PAPER over the wood. Act 2: punch into the notebook page — WRONG. crossed out with an orange
   marker bar. Act 3: cut to the cassette tapes, KEEP THE RECEIPTS on a dark plate. Act 4: back to
   the desk, MONDAY slammed. Act 5: the desk veiled, PEOPLE FIRST end line. Portrait 1080x1920,
   30 fps, 13.5 s. Flat-lay/tapes photos are AI/sourced assets (assets/deskbg.jpg, assets/tapes.jpg). */
var f = MG.film({ name: 'Desk', w: 1080, h: 1920, fps: 30, dur: 13.5, bg: '#2a2118', fonts: { disp: 'Anton-Regular', xbold: 'Archivo-ExtraBold', semi: 'Archivo-SemiBold', hand: 'Caveat-Bold', hand2: 'Caveat-SemiBold', type: 'SpecialElite-Regular' } });
var INK = '#2b241a', ORANGE = '#e06a12', CREAM = '#f6efdd';

f.scene('Desk', 0, 13.5, function (s) {

  /* ---------- act 1: the desk ---------- */
  var desk1 = s.image('deskbg.jpg', { cover: [s.W, s.H], x: s.W / 2, y: s.H / 2, name: 'desk photo' });
  desk1.life(0, 2.85);
  desk1.anim('scale', [[0, 111], [2.85, 102, 'ioSoft']]);
  var t1 = s.text('START ON PAPER', { font: 'disp', size: 126, color: INK, x: 540, y: 1525, name: 'paper word', max: 1020 });
  t1.life(0.3, 2.85);
  t1.anim('scale', [[0.3, 145], [0.8, 100, 'back']]);
  t1.anim('op', [[0.3, 0], [0.55, 100, 'hold'], [2.5, 100, 'hold'], [2.85, 0, 'ioSoft']]);
  var s1 = s.text('before the noise', { font: 'hand', size: 52, color: '#5a4630', x: 540, y: 1695, name: 'paper sub', max: 960 });
  s1.life(0.9, 2.85);
  s1.anim('op', [[0.9, 0], [1.25, 100, 'ioSoft'], [2.5, 100, 'hold'], [2.85, 0, 'ioSoft']]);

  /* ---------- act 2: into the notebook, WRONG. ---------- */
  var desk2 = s.image('deskbg.jpg', { cover: [s.W, s.H], x: s.W / 2, y: s.H / 2, op: 0, name: 'notebook close' });
  desk2.life(2.8, 5.65);
  desk2.anim('op', [[2.8, 0], [2.95, 100, 'hold']]);
  desk2.anim('scale', [[2.8, 205], [5.65, 188, 'ioSoft']]);
  desk2.anim('pos', [[2.8, [540, 960]], [5.65, [520, 940], 'drift']]);
  var wrong = s.text('WRONG.', { font: 'xbold', size: 210, color: INK, x: 540, y: 1010, name: 'wrong word', max: 900 });
  wrong.life(3.7, 5.65);
  wrong.anim('scale', [[3.7, 150], [4.15, 100, 'back']]);
  wrong.anim('op', [[3.7, 0], [3.95, 100, 'hold'], [5.3, 100, 'hold'], [5.65, 0, 'ioSoft']]);
  var slash = s.rect(760, 26, { x: 540, y: 1018, rot: -4, fill: ORANGE, op: 0, name: 'marker slash' });
  slash.life(4.15, 5.65);
  slash.anim('op', [[4.15, 0], [4.4, 100, 'ioSoft'], [5.3, 100, 'hold'], [5.65, 0, 'ioSoft']]);
  slash.anim('scale', [[4.15, 40], [4.55, 100, 'back']]);
  var wsub = s.text('cross it out. start again.', { font: 'hand', size: 66, color: '#4a3826', x: 540, y: 1175, name: 'wrong sub', max: 900 });
  wsub.life(4.6, 5.65);
  wsub.anim('op', [[4.6, 0], [4.9, 100, 'ioSoft'], [5.3, 100, 'hold'], [5.65, 0, 'ioSoft']]);

  /* ---------- act 3: the tapes ---------- */
  var tapes = s.image('tapes.jpg', { cover: [s.W, s.H], x: s.W / 2, y: s.H / 2, op: 0, name: 'tapes photo' });
  tapes.life(5.6, 8.85);
  tapes.anim('op', [[5.6, 0], [5.75, 100, 'hold']]);
  tapes.anim('scale', [[5.6, 115], [8.85, 104, 'ioSoft']]);
  var plate = s.rect(940, 330, { x: 540, y: 1030, r: 18, fill: '#1d1610', op: 0, name: 'tapes plate' });
  plate.life(6.15, 8.85);
  plate.anim('op', [[6.15, 0], [6.45, 88, 'ioSoft'], [8.5, 88, 'hold'], [8.85, 0, 'ioSoft']]);
  var t3 = s.text('KEEP THE RECEIPTS', { font: 'disp', size: 132, color: CREAM, x: 540, y: 1045, name: 'receipts word', max: 900, wrap: 2 });
  t3.life(6.25, 8.85);
  t3.anim('scale', [[6.25, 145], [6.7, 100, 'back']]);
  t3.anim('op', [[6.25, 0], [6.5, 100, 'hold'], [8.5, 100, 'hold'], [8.85, 0, 'ioSoft']]);
  var s3 = s.text('tapes don\'t lie', { font: 'type', size: 46, color: '#d9c9a8', x: 540, y: 1305, name: 'tapes sub' });
  s3.life(6.9, 8.85);
  s3.anim('op', [[6.9, 0], [7.2, 100, 'ioSoft'], [8.5, 100, 'hold'], [8.85, 0, 'ioSoft']]);

  /* ---------- act 4: monday ---------- */
  var desk3 = s.image('deskbg.jpg', { cover: [s.W, s.H], x: s.W / 2, y: s.H / 2, op: 0, name: 'desk photo 3' });
  desk3.life(8.8, 11.25);
  desk3.anim('op', [[8.8, 0], [8.95, 100, 'hold']]);
  desk3.anim('scale', [[8.8, 135], [11.25, 118, 'ioSoft']]);
  desk3.anim('pos', [[8.8, [560, 940]], [11.25, [545, 955], 'drift']]);
  var mon = s.text('MONDAY', { font: 'xbold', size: 190, color: INK, x: 540, y: 620, name: 'monday word', max: 980 });
  mon.life(9.3, 11.25);
  mon.anim('scale', [[9.3, 150], [9.8, 100, 'back']]);
  mon.anim('op', [[9.3, 0], [9.55, 100, 'hold'], [10.9, 100, 'hold'], [11.25, 0, 'ioSoft']]);
  var msub = s.text('plan the week first', { font: 'hand', size: 62, color: '#543d24', x: 540, y: 745, name: 'monday sub', max: 940 });
  msub.life(9.8, 11.25);
  msub.anim('op', [[9.8, 0], [10.15, 100, 'ioSoft'], [10.9, 100, 'hold'], [11.25, 0, 'ioSoft']]);

  /* ---------- act 5: people first ---------- */
  var desk4 = s.image('deskbg.jpg', { cover: [s.W, s.H], x: s.W / 2, y: s.H / 2, op: 0, name: 'desk photo 4' });
  desk4.life(11.2, 13.5);
  desk4.anim('op', [[11.2, 0], [11.45, 100, 'ioSoft']]);
  desk4.anim('scale', [[11.2, 120], [13.5, 106, 'ioSoft']]);
  var veil = s.rect(s.W, s.H, { x: s.W / 2, y: s.H / 2, fill: '#14100b', op: 0, name: 'desk veil' });
  veil.life(11.2, 13.5);
  veil.anim('op', [[11.2, 0], [12.0, 55, 'ioSoft']]);
  var endW = s.text('PEOPLE FIRST', { font: 'disp', size: 175, color: CREAM, x: 540, y: 900, name: 'end word', max: 1020 });
  endW.life(11.85, 13.5);
  endW.anim('scale', [[11.85, 145], [12.35, 100, 'back']]);
  endW.anim('op', [[11.85, 0], [12.1, 100, 'hold']]);
  var endSub = s.text('the desk remembers', { font: 'type', size: 48, color: '#d9c9a8', x: 540, y: 1020, name: 'end sub' });
  endSub.life(12.5, 13.5);
  endSub.anim('op', [[12.5, 0], [12.85, 100, 'ioSoft']]);

  s.vignette('#000000', 30);
});

f.music('music.wav', -12);
f.sfx('paper', 0.35, -13);
f.sfx('whoosh', 2.82, -13);
f.sfx('hit', 3.72, -10);
f.sfx('swipe', 4.2, -11);
f.sfx('whoosh', 5.62, -13);
f.sfx('hit', 6.3, -10);
f.sfx('pop', 6.95, -13);
f.sfx('whoosh', 8.82, -13);
f.sfx('hit', 9.35, -10);
f.sfx('paper', 11.9, -14);
f.done();
