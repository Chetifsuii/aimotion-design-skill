/* CASEBOARD v2 (image-led): a noir detective film. Act 1: the venetian-blind portrait full-bleed,
   THE CASE slammed over the dark suit. Act 2: the cork board — three photo evidence cards pinned
   and strung with red thread. Act 3: the fingerprint card fills the frame, MATCHED. Act 4: back
   to the board, SOLVED stamped across it. Act 5: portrait under a dark veil, FOLLOW THE STRING.
   Portrait 1080x1920, 30 fps, 15 s. Photos are AI-generated assets (assets/noir.jpg,
   assets/finger.jpg); cork/graph textures carried from v1. */
var f = MG.film({ name: 'Caseboard', w: 1080, h: 1920, fps: 30, dur: 15, bg: '#171310', fonts: { disp: 'Anton-Regular', xbold: 'Archivo-ExtraBold', semi: 'Archivo-SemiBold', type: 'SpecialElite-Regular', hand: 'Caveat-Bold' } });
var RED = '#b3202a', CREAM = '#f0e8d5';

f.scene('Caseboard', 0, 15, function (s) {

  function photoCard(img, caption) {
    return s.precomp('evidence card', 440, 540, {}, function (c) {
      c.rect(440, 540, { x: 220, y: 270, r: 8, fill: '#e9e3d3' });
      c.image(img, { cover: [388, 368], x: 220, y: 214 });
      c.text(caption, { font: 'type', size: 33, color: '#3a3a34', x: 220, y: 498, max: 400 });
      c.rect(28, 28, { x: 220, y: 30, r: 14, fill: RED });
    });
  }
  function strBetween(x1, y1, x2, y2, t0) {
    var dx = x2 - x1, dy = y2 - y1;
    var st = s.rect(Math.sqrt(dx * dx + dy * dy), 8, { x: (x1 + x2) / 2, y: (y1 + y2) / 2, rot: Math.atan2(dy, dx) * 57.2958, fill: RED, op: 0, name: 'red string' });
    st.life(t0, 12.45);
    st.anim('op', [[t0, 0], [t0 + 0.25, 100, 'ioSoft'], [6.2, 100, 'hold'], [6.4, 0, 'ioSoft'], [9.8, 0, 'hold'], [10.0, 100, 'ioSoft']]);
    return st;
  }

  /* ---------- act 1: the portrait ---------- */
  var noir1 = s.image('noir.jpg', { cover: [s.W, s.H], x: s.W / 2, y: s.H / 2, name: 'noir portrait' });
  noir1.life(0, 3.05);
  noir1.anim('scale', [[0, 112], [3.05, 103, 'ioSoft']]);
  var rrule = s.rect(720, 14, { x: 540, y: 1430, fill: RED, name: 'title rule' });
  rrule.life(0.45, 3.05);
  rrule.anim('op', [[0.45, 0], [0.75, 100, 'ioSoft'], [2.7, 100, 'hold'], [3.05, 0, 'ioSoft']]);
  var caseW = s.text('THE CASE', { font: 'disp', size: 210, color: '#f5f2ea', x: 540, y: 1550, name: 'case word', max: 1020 });
  caseW.life(0.4, 3.05);
  caseW.anim('scale', [[0.4, 155], [0.9, 100, 'back']]);
  caseW.anim('op', [[0.4, 0], [0.65, 100, 'hold'], [2.7, 100, 'hold'], [3.05, 0, 'ioSoft']]);
  var csub = s.text('file 07 — opened', { font: 'type', size: 46, color: CREAM, x: 540, y: 1740, name: 'case sub' });
  csub.life(1.1, 3.05);
  csub.anim('op', [[1.1, 0], [1.45, 100, 'ioSoft'], [2.7, 100, 'hold'], [3.05, 0, 'ioSoft']]);

  /* ---------- act 2: the cork board ---------- */
  var cork1 = s.image('cork.jpg', { cover: [s.W, s.H], x: s.W / 2, y: s.H / 2, op: 0, name: 'cork board' });
  cork1.life(3.0, 6.5);
  cork1.anim('op', [[3.0, 0], [3.2, 100, 'hold']]);
  cork1.anim('scale', [[3.0, 110], [6.5, 103, 'ioSoft']]);
  var head = s.text('EVIDENCE', { font: 'xbold', size: 66, color: CREAM, x: 540, y: 210, name: 'evidence head', max: 760 });
  head.life(3.15, 6.45);
  head.anim('op', [[3.15, 0], [3.5, 100, 'ioSoft'], [6.2, 100, 'hold'], [6.45, 0, 'ioSoft']]);

  /* ---------- act 3: the fingerprint ---------- */
  var fing = s.image('finger.jpg', { cover: [s.W, s.H], x: s.W / 2, y: s.H / 2, op: 0, name: 'fingerprint photo' });
  fing.life(6.4, 9.85);
  fing.anim('op', [[6.4, 0], [6.6, 100, 'hold']]);
  fing.anim('scale', [[6.4, 114], [9.85, 103, 'ioSoft']]);
  var matchW = s.text('MATCHED', { font: 'disp', size: 190, color: '#f5f2ea', x: 540, y: 1535, name: 'matched word', max: 1020 });
  matchW.life(7.15, 9.85);
  matchW.anim('scale', [[7.15, 160], [7.7, 100, 'back']]);
  matchW.anim('op', [[7.15, 0], [7.45, 100, 'hold'], [9.5, 100, 'hold'], [9.85, 0, 'ioSoft']]);
  var msub = s.text('the print decides', { font: 'type', size: 48, color: CREAM, x: 540, y: 1655, name: 'matched sub' });
  msub.life(7.9, 9.85);
  msub.anim('op', [[7.9, 0], [8.25, 100, 'ioSoft'], [9.5, 100, 'hold'], [9.85, 0, 'ioSoft']]);

  /* ---------- act 4: the board again, stamped ---------- */
  var cork2 = s.image('cork.jpg', { cover: [s.W, s.H], x: s.W / 2, y: s.H / 2, op: 0, name: 'cork board 2' });
  cork2.life(9.8, 12.5);
  cork2.anim('op', [[9.8, 0], [10.05, 100, 'ioSoft']]);
  cork2.anim('scale', [[9.8, 112], [12.5, 104, 'ioSoft']]);


  var cards = [
    { img: 'noir.jpg', cap: 'the man in the smoke', x: 285, y: 755, rot: -5, t: 3.45 },
    { img: 'finger.jpg', cap: 'the print, rolled twice', x: 795, y: 905, rot: 4, t: 3.95 },
    { img: 'graph.jpg', cap: 'where the map lies', x: 300, y: 1440, rot: 3, t: 4.45 }
  ];
  var ci;
  for (ci = 0; ci < 3; ci++) {
    var cd = cards[ci];
    var cardL = photoCard(cd.img, cd.cap);
    cardL.anim('pos', [[cd.t, [cd.x, cd.y], 'hold']]);
    cardL.anim('rot', [[cd.t, cd.rot, 'hold']]);
    cardL.anim('scale', [[cd.t, 150], [cd.t + 0.5, 100, 'back']]);
    cardL.anim('op', [[cd.t, 0], [cd.t + 0.1, 100, 'hold'], [6.2, 100, 'hold'], [6.45, 0, 'ioSoft'], [9.8, 0, 'hold'], [10.0, 100, 'ioSoft']]);
    cardL.life(cd.t, 12.45);
  }
  strBetween(285, 755, 795, 905, 4.9);
  strBetween(795, 905, 300, 1440, 5.35);


  var plate = s.rect(660, 230, { x: 540, y: 960, rot: -11, fill: '#6d1018', op: 0, name: 'stamp plate' });
  plate.life(10.55, 12.45);
  plate.anim('op', [[10.55, 0], [10.62, 92, 'hold']]);
  plate.anim('scale', [[10.55, 180], [10.85, 100, 'back']]);
  var stampW = s.text('SOLVED', { font: 'disp', size: 185, color: '#e03447', x: 540, y: 975, rot: -11, name: 'solved stamp', max: 640 });
  stampW.life(10.55, 12.45);
  stampW.anim('op', [[10.55, 0], [10.62, 100, 'hold']]);
  stampW.anim('scale', [[10.55, 180], [10.85, 100, 'back']]);

  /* ---------- act 5: veiled portrait end ---------- */
  var noir2 = s.image('noir.jpg', { cover: [s.W, s.H], x: s.W / 2, y: s.H / 2, op: 0, name: 'noir portrait 2' });
  noir2.life(12.4, 15);
  noir2.anim('op', [[12.4, 0], [12.7, 100, 'ioSoft']]);
  noir2.anim('scale', [[12.4, 118], [15, 105, 'ioSoft']]);
  var veil = s.rect(s.W, s.H, { x: s.W / 2, y: s.H / 2, fill: '#000000', op: 0, name: 'veil' });
  veil.life(12.4, 15);
  veil.anim('op', [[12.4, 0], [13.1, 66, 'ioSoft']]);
  var endW = s.text('FOLLOW THE STRING', { font: 'disp', size: 118, color: CREAM, x: 540, y: 925, name: 'end word', max: 1020, wrap: 2 });
  endW.life(12.85, 15);
  endW.anim('scale', [[12.85, 140], [13.4, 100, 'back']]);
  endW.anim('op', [[12.85, 0], [13.15, 100, 'hold']]);
  var endSub = s.text('case closed.', { font: 'type', size: 50, color: '#e8b3b8', x: 540, y: 1220, name: 'end sub' });
  endSub.life(13.6, 15);
  endSub.anim('op', [[13.6, 0], [14.0, 100, 'ioSoft']]);

  s.vignette('#000000', 26);
});

f.music('music.wav', -13);
f.sfx('riser', 0.2, -14);
f.sfx('hit', 0.45, -10);
f.sfx('paper', 3.45, -12); f.sfx('paper', 3.95, -12); f.sfx('paper', 4.45, -12);
f.sfx('click', 4.92, -12);
f.sfx('tap', 6.42, -12);
f.sfx('hit', 7.2, -11);
f.sfx('stamp', 10.58, -8);
f.sfx('hit', 12.9, -12);
f.done();
