/* DOSSIER v2 (image-led): a leaked-file film on a dark desk. Act 1: the dark desk photograph,
   the case document (typed page with redactions) sliding in, ONE FILE. over it. Act 2: punch into
   the page itself, redactions filling the frame. Act 3: the glowing spine X-ray card. Act 4: the
   tape photograph, ONE TAPE. with a redaction bar struck through it. Act 5: back to the desk,
   REDACTED stamped over the file. Portrait 1080x1920, 30 fps, 14 s. Document page is a PIL-made
   texture (assets/docpage.jpg); tapes photo sourced (assets/tapes.jpg). */
var f = MG.film({ name: 'Dossier', w: 1080, h: 1920, fps: 30, dur: 14, bg: '#141519', fonts: { disp: 'Anton-Regular', xbold: 'Archivo-ExtraBold', semi: 'Archivo-SemiBold', type: 'SpecialElite-Regular' } });
var CREAM = '#ece5d2', RED = '#c22634', CYAN = '#7fd4e8';

f.scene('Dossier', 0, 14, function (s) {

  /* ---------- act 1: the file lands ---------- */
  var desk1 = s.image('deskdark.jpg', { cover: [s.W, s.H], x: s.W / 2, y: s.H / 2, name: 'dark desk' });
  desk1.life(0, 2.65);
  desk1.life(0, 2.65);
  desk1.anim('scale', [[0, 111], [2.65, 102, 'ioSoft']]);
  var doc = s.precomp('case document', 760, 1010, {}, function (c) {
    c.rect(760, 1010, { x: 380, y: 505, r: 6, fill: '#e6dfca' });
    c.image('docpage.jpg', { cover: [700, 950], x: 380, y: 505 });
  });
  doc.anim('pos', [[0.15, [545, 1820]], [0.95, [545, 1095], 'ioSoft']]);
  doc.anim('rot', [[0.15, -6], [0.95, -3, 'ioSoft']]);
  doc.life(0.15, 2.65);
  var t1 = s.text('ONE FILE.', { font: 'disp', size: 165, color: CREAM, x: 540, y: 330, name: 'file word', max: 1020 });
  t1.life(0.85, 2.65);
  t1.anim('scale', [[0.85, 150], [1.3, 100, 'back']]);
  t1.anim('op', [[0.85, 0], [1.1, 100, 'hold'], [2.3, 100, 'hold'], [2.65, 0, 'ioSoft']]);
  var s1 = s.text('what they blacked out', { font: 'type', size: 46, color: '#b9b2a0', x: 540, y: 1725, name: 'file sub' });
  s1.life(1.4, 2.65);
  s1.anim('op', [[1.4, 0], [1.75, 100, 'ioSoft'], [2.3, 100, 'hold'], [2.65, 0, 'ioSoft']]);

  /* ---------- act 2: into the page ---------- */
  var page = s.image('docpage.jpg', { cover: [s.W, s.H], x: s.W / 2, y: s.H / 2, op: 0, name: 'page close' });
  page.life(2.6, 5.45);
  page.anim('op', [[2.6, 0], [2.75, 100, 'hold']]);
  page.anim('scale', [[2.6, 128], [5.45, 112, 'ioSoft']]);
  page.anim('pos', [[2.6, [600, 900]], [5.45, [560, 930], 'drift']]);
  var plate2 = s.rect(900, 150, { x: 540, y: 1685, fill: '#101014', op: 0, name: 'page plate' });
  plate2.life(3.3, 5.45);
  plate2.anim('op', [[3.3, 0], [3.6, 88, 'ioSoft'], [5.1, 88, 'hold'], [5.45, 0, 'ioSoft']]);
  var s2 = s.text('three lines survived the marker', { font: 'type', size: 44, color: CREAM, x: 540, y: 1700, name: 'page sub', max: 860 });
  s2.life(3.4, 5.45);
  s2.anim('op', [[3.4, 0], [3.7, 100, 'ioSoft'], [5.1, 100, 'hold'], [5.45, 0, 'ioSoft']]);

  /* ---------- act 3: the spine x-ray ---------- */
  var xcard = s.precomp('xray card', 540, 1020, {}, function (c) {
    c.rect(540, 1020, { x: 270, y: 510, r: 10, fill: '#0d1522' });
    c.image('xray.jpg', { cover: [480, 960], x: 270, y: 510 });
  });
  xcard.anim('pos', [[5.6, [360, 1010], 'hold']]);
  xcard.anim('scale', [[5.6, 92], [8.6, 104, 'ioSoft']]);
  xcard.anim('op', [[5.6, 0], [5.85, 100, 'ioSoft'], [8.3, 100, 'hold'], [8.65, 0, 'ioSoft']]);
  xcard.life(5.6, 8.65);
  var xv = s.text('THE SPINE', { font: 'xbold', size: 96, color: CYAN, x: 800, y: 860, name: 'spine word', max: 430, wrap: 2 });
  xv.life(6.1, 8.65);
  xv.anim('scale', [[6.1, 140], [6.55, 100, 'back']]);
  xv.anim('op', [[6.1, 0], [6.35, 100, 'hold'], [8.3, 100, 'hold'], [8.65, 0, 'ioSoft']]);
  var xsub = s.text('it remembers', { font: 'type', size: 42, color: '#b9b2a0', x: 800, y: 1120, name: 'spine sub', max: 420 });
  xsub.life(6.7, 8.65);
  xsub.anim('op', [[6.7, 0], [7.0, 100, 'ioSoft'], [8.3, 100, 'hold'], [8.65, 0, 'ioSoft']]);

  /* ---------- act 4: the tape ---------- */
  var tapes = s.image('tapes.jpg', { cover: [s.W, s.H], x: s.W / 2, y: s.H / 2, op: 0, name: 'tapes photo' });
  tapes.life(8.6, 11.45);
  tapes.anim('op', [[8.6, 0], [8.75, 100, 'hold']]);
  tapes.anim('scale', [[8.6, 114], [11.45, 104, 'ioSoft']]);
  var t4 = s.text('ONE TAPE.', { font: 'disp', size: 175, color: CREAM, x: 540, y: 880, name: 'tape word', max: 1020 });
  t4.life(9.2, 11.45);
  t4.anim('scale', [[9.2, 150], [9.7, 100, 'back']]);
  t4.anim('op', [[9.2, 0], [9.45, 100, 'hold'], [11.1, 100, 'hold'], [11.45, 0, 'ioSoft']]);
  var rbar = s.rect(820, 44, { x: 540, y: 812, fill: '#0c0c10', name: 'redaction bar' });
  rbar.life(9.75, 11.45);
  rbar.anim('op', [[9.75, 0], [9.9, 100, 'hold'], [11.1, 100, 'hold'], [11.45, 0, 'ioSoft']]);
  rbar.anim('scale', [[9.75, 30], [10.05, 100, 'back']]);
  var s4 = s.text('one photo. that is all.', { font: 'type', size: 46, color: CREAM, x: 540, y: 990, name: 'tape sub' });
  s4.life(10.15, 11.45);
  s4.anim('op', [[10.15, 0], [10.45, 100, 'ioSoft'], [11.1, 100, 'hold'], [11.45, 0, 'ioSoft']]);

  /* ---------- act 5: stamped ---------- */
  var desk2 = s.image('deskdark.jpg', { cover: [s.W, s.H], x: s.W / 2, y: s.H / 2, op: 0, name: 'dark desk 2' });
  desk2.life(11.4, 14);
  desk2.anim('op', [[11.4, 0], [11.8, 100, 'ioSoft']]);
  desk2.anim('scale', [[11.4, 116], [14, 106, 'ioSoft']]);
  var stamp = s.text('REDACTED', { font: 'disp', size: 180, color: RED, x: 540, y: 960, rot: -8, name: 'redacted stamp', max: 980 });
  stamp.life(12.15, 14);
  stamp.anim('scale', [[12.15, 190], [12.5, 100, 'back']]);
  stamp.anim('rot', [[12.15, -14], [12.5, -8, 'ioSoft']]);
  stamp.anim('op', [[12.15, 0], [12.28, 100, 'hold']]);
  var s5 = s.text('unless you look', { font: 'type', size: 48, color: CREAM, x: 540, y: 1085, name: 'end sub' });
  s5.life(12.8, 14);
  s5.anim('op', [[12.8, 0], [13.15, 100, 'ioSoft']]);

  s.vignette('#000000', 34);
});

f.music('music.wav', -11);
f.sfx('paper', 0.32, -12);
f.sfx('hit', 0.88, -10);
f.sfx('whoosh_long', 2.62, -12);
f.sfx('type', 3.42, -14);
f.sfx('whoosh_long', 5.62, -16);
f.sfx('pop', 6.15, -12);
f.sfx('whoosh_long', 8.62, -16);
f.sfx('hit', 9.25, -10);
f.sfx('tap', 9.78, -11);
f.sfx('stamp', 12.18, -8);
f.done();
