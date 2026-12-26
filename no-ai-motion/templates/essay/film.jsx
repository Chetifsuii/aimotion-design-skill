/* ESSAY: a spoken idea, one thought at a time. Warm paper light, then near-black, one yellow accent that carries the argument.
   Every word enters exactly when it is spoken (MV.say + voice.json). 1080x1920. */
var C = { paperA: '#ded9cf', paperB: '#8d867b', ink: '#26221f', dark: '#0b0b11', light: '#f1f0f6', hit: '#ffe100' };
var f = MG.film({ name: 'Essay', w: 1080, h: 1920, fps: 30, dur: 30.5, bg: C.dark, fonts: { main: 'InterTight-SemiBold', text: 'InterTight-Medium', big: 'BodoniModa-Medium', serif: 'SourceSerif4-Medium', serifb: 'SourceSerif4-Bold' } });
f.voice(0.3);
function T(i) { return MG.saidWords(i, i)[0]; }         /* film time of word i of the script */
function paper(s) { s.bg({ a: C.paperA, b: C.paperB, radial: true, x: 540, y: 800, size: 1500 }); }
function night(s) { s.bg({ a: '#15151f', b: '#08080c', radial: true, x: 540, y: 960, size: 1200 }); }

/* 0 An 1 idea 2 from 3 1933 : the year rolls while the typewriter swings into the corner */
var a1 = T(4) - 0.12;
f.scene('Year', 0, a1 + 0.1, function (s) {
  paper(s); var w = s.world([[0, { y: 900, zoom: 0.94 }], [a1, { y: 940, zoom: 1.06 }, 'drift'], [a1 + 0.1, { zoom: 1.5 }, 'in']]);
  var m = s.image('typewriter.png', { w: 1060, x: 300, y: 330, rot: -14, parent: w }); m.shadow({ distance: 40, soft: 90, opacity: 0.45, angle: 160 }); m.anim('pos', [[0, [120, 60, 0]], [1, [300, 330, 0], 'out'], [2, [316, 344, 0], 'drift']]); m.anim('rot', [[0, -34], [1.1, -14, 'out'], [2, -12, 'drift']]);
  MV.say(s, 'An idea from', 0, { x: 540, y: 960, size: 120, color: C.ink, track: -40, parent: w });
  var d = MV.digits(s, { from: 1842, to: 1933, t: 0.1, dur: T(3) + 0.35, size: 300, color: C.ink, x: 540, y: 1180, pitch: 0.6, parent: w, turns: 3 });
  MV.streak(s, a1 - 0.22);
});

/* 4 still 5 decides 6 what 7 people 8 remember : the camera follows the sentence as it grows */
var b0 = a1, b1 = T(9) - 0.25;
f.scene('Still decides', b0, b1 + 0.15, function (s) {
  paper(s); var q = s.at(T(6)), e = b1 - b0;
  var w = s.world([[0, { x: 500, y: 900, zoom: 1.25 }], [q - 0.1, { x: 520, y: 900, zoom: 1.2 }, 'drift'], [q + 0.45, { x: 765, y: 1080, zoom: 1.05 }, 'io'], [s.at(T(8)) - 0.05, { x: 775, y: 1080 }, 'drift'], [s.at(T(8)) + 0.5, { x: 650, y: 1130, zoom: 0.84 }, 'io'], [e - 0.1, { zoom: 0.88 }, 'drift'], [e + 0.15, { zoom: 2.4 }, 'in']]);
  MV.say(s, 'still decides', 4, { x: 100, y: 900, align: 'left', size: 170, color: C.ink, track: -50, parent: w });
  MV.say(s, 'what people', 6, { x: 330, y: 1080, align: 'left', size: 170, color: C.ink, track: -50, parent: w });
  var r = MV.say(s, 'remember.', 8, { x: 650, y: 1330, size: 300, max: 1080, color: C.ink, track: -60, parent: w }); r.anim('scale', [[s.at(T(8)) - 0.05, 112], [s.at(T(8)) + 0.7, 100, 'out']]);
});

/* 9 That year, a psychologist showed people a list. : macro move over a printed page, the marker stops on "list" */
var c0 = b1, c1 = T(17) - 0.2;
f.scene('Page', c0, c1 + 0.12, function (s) {
  s.bg('#cfcabe'); var L = ['The experiment was simple.', 'In Berlin, a young researcher', 'asked people to learn a list.', 'Most of it was the same kind', 'of thing, again and again.', 'Only one item did not belong.', 'A little later, she asked what', 'they could still remember.', 'The answer was always', 'the item that stood out.'], i, y0 = 1030, lh = 150, up = ['were tested in the same room,', 'one after another, with the', 'same list and the same time.', 'Nobody was told the reason.'], list = 0;
  var page = s.precomp('Printed page', 1500, 2800, {}, function (c) { c.bg('#d9d4c8'); for (i = 0; i < 4; i++) c.text(up[i], { font: 'serif', size: 96, align: 'left', x: 120, y: 120 + i * lh, color: '#1c1a17' }); c.text('Memory', { font: 'serifb', size: 190, align: 'left', x: 120, y: 880, color: '#1c1a17' }); var m1 = c.text('asked people to learn a', { font: 'serif', size: 96, align: 'left' }), m2 = c.text('list', { font: 'serif', size: 96, align: 'left' }); list = 120 + m1.w + 24; var lw = m2.w; m1.layer.remove(); m2.layer.remove(); for (i = 0; i < L.length; i++) c.text(L[i], { font: 'serif', size: 96, align: 'left', x: 120, y: y0 + 90 + i * lh, color: '#1c1a17', name: 'line ' + (i + 1) }); MV.marker(c, { x: list - 14, y: y0 + 98 + 2 * lh, w: lw + 30, h: 112, t: s.at(T(16)) - 0.12, dur: 0.4, color: C.hit }); });
  page.layer.threeDLayer = true; var cam = s.camera({ zoom: 1900 }); page.pos(540, 610, 0);
  var tx = 540 - 750 + list + 60, ty = 610 - 1400 + y0 + 98 + 2 * lh, k = s.at(T(16));
  cam.move([[0, { x: 330, y: 560, z: 420, rx: -24, ry: 20, rz: 8 }], [0.75, { x: 420, y: 480, z: 560, ry: 14, rz: 5 }, 'out'], [k - 0.55, { x: 470, y: 520, z: 580 }, 'drift'], [k + 0.05, { x: tx - 110, y: ty, z: 900, rx: -10, ry: -12, rz: -5 }, 'io'], [c1 - c0, { x: tx - 90, z: 930 }, 'drift'], [c1 - c0 + 0.12, { z: 1500 }, 'in']]);
  MV.tilt(s, { amount: 26, ry: 330, rx: 1100, feather: 420 }); s.vignette('#000000', 75);
});

/* 17 Nine items looked the same. 22 One looked different. : ten circles, one takes the colour */
var d0 = c1, d1 = T(25) - 0.12, pick = 6;
f.scene('Ten circles', d0, T(30) - 0.15, function (s) {
  night(s); var i, R = 112, gx = 300, gy = 285, X = [], Y = [], n = [3, 4, 3], q = 0, r, c; for (r = 0; r < 3; r++) for (c = 0; c < n[r]; c++) { X.push(540 + (c - (n[r] - 1) / 2) * gx * 0.88); Y.push(700 + (r - 1) * gy); }
  pick = 5; var hit = s.at(T(24)) - 0.05, go = s.at(T(26)) - 0.1, end = s.at(T(30)) - 0.15, ev = s.at(T(25)) - 0.1;
  var w = s.world([[0, { x: 540, y: 960, zoom: 0.94 }], [hit - 0.4, { zoom: 1 }, 'drift'], [ev, { zoom: 1.03 }, 'io'], [ev + 0.8, { x: X[pick], y: Y[pick] + 150, zoom: 1.9 }, 'io'], [end - 0.3, { zoom: 2.0 }, 'drift'], [end, { y: Y[pick], zoom: 16 }, 'in']]);
  for (i = 0; i < 10; i++) { var g = s.shape({ x: X[i], y: Y[i], parent: w, name: 'circle ' + (i + 1), rot: -90 }).add({ ellipse: [R * 2, R * 2] }, { stroke: C.light, sw: 7 }); g.draw(i * 0.05, 0.6, 'io'); if (i !== pick) g.anim('op', [[hit - 0.1, 100], [hit + 0.4, 34, 'ioSoft'], [ev, 34], [ev + 0.5, 0, 'ioSoft']]); }
  var y = s.oval(R * 2, R * 2, { x: X[pick], y: Y[pick], fill: C.hit, parent: w, name: 'the different one' }); y.anim('scale', [[hit - 0.08, 0], [hit + 0.45, 106, 'back'], [ev, 104, 'drift']]); y.life(hit - 0.08, null);
  var k = s.at(T(28)); MV.echo(s, { x: X[pick], y: Y[pick], r: R * 1.04, to: R * 2.4, t: k, n: 3, each: 0.13, color: C.hit, sw: 5, parent: w });
  MV.say(s, 'Nine items\nlooked the same.', 17, { y: 1360, size: 118, color: C.light, track: -40, flat: true }).hide({ by: 'word', t: s.at(T(22)) - 0.3, each: 0.02, dur: 0.18, style: 'fade' });
  MV.say(s, 'One looked\ndifferent.', 22, { y: 1360, size: 118, color: C.light, track: -40 }).tone(C.hit, [2, 3], hit, 0.2).hide({ by: 'word', t: ev - 0.2, each: 0.02, dur: 0.18, style: 'fade' });
  MV.say(s, 'Everyone remembered\nthe different one.', 25, { y: 1380, size: 100, color: C.light, track: -40, max: 960 }).leave('fade', end - 0.35, 0.25);
});

/* 30 Why does it matter? : on the yellow that filled the frame. Then the brain drops whatever repeats */
var e0 = T(30) - 0.17, e1 = T(34) - 0.15;
f.scene('Why', e0, e1 + 0.12, function (s) {
  s.bg(C.hit); var w = s.world([[0, { zoom: 1.12 }], [0.6, { zoom: 1 }, 'out'], [e1 - e0, { zoom: 1.04 }, 'drift'], [e1 - e0 + 0.12, { zoom: 0.8 }, 'in']]);
  MV.say(s, 'Why does\nit matter?', 30, { size: 215, max: 960, color: '#121208', track: -55, parent: w });
});
var g0 = e1, g1 = T(40) - 0.12;
f.scene('Repeats', g0, g1 + 0.1, function (s) {
  night(s); var i, r = s.at(T(39)) - 0.05, dr = s.at(T(37)), end = g1 - g0, z = 210;
  var h = MV.say(s, 'Because\nthe brain', 34, { y: 620, size: 170, color: C.light, track: -50 }), h2 = MV.say(s, 'drops whatever', 37, { y: 860, size: 118, color: C.light, track: -40 }); 
  /* "drops" really drops */
  h2.anim('pos', [[dr - 0.05, [540, 800, 0]], [dr + 0.35, [540, 860, 0], 'out']]);
  for (i = 0; i < 5; i++) { var t = s.text('repeats.', { size: z, y: 1080, color: C.light, track: -55, name: 'repeats ' + (i + 1), op: [100, 52, 30, 16, 8][i] }); t.life(r, null); t.anim('op', [[r, 0], [r + 0.15, [100, 52, 30, 16, 8][i], 'outSoft'], [r + 0.55 + i * 0.05, [100, 52, 30, 16, 8][i]], [end, i ? 0 : 100, 'ioSoft']]); t.anim('pos', [[r, [540, 1080, 0]], [r + 0.55 + i * 0.07, [540, 1080 + i * 168, 0], 'out'], [end + 0.1, [540, 1080 + i * 176, 0], 'drift']]); if (i) t.layer.moveToEnd(); }
  s.comp.layer('background').moveToEnd();
});

/* 40 If your poster looks like every other poster, it becomes invisible. : one wall of the same poster, ours fades into it */
var h0 = g1, h1 = T(51) - 0.15;
f.scene('Wall', h0, h1 + 0.15, function (s) {
  night(s); var i, j, PW = 460, PH = 640, gx = 520, gy = 700, inv = s.at(T(50)), end = h1 - h0, k = s.at(T(45));
  var post = s.precomp('Poster', PW, PH, { x: -2000, y: 0 }, function (c) { c.image('stage.jpg', { cover: [PW, PH] }).fx('tint', { black: '#0a0a10', white: '#c9c9d6', amount: 100 }); c.text('Live\nmusic', { size: 128, x: 40, y: 150, align: 'left', track: -45, lead: 0.92 }); c.text('Saturday', { size: 54, x: 40, y: PH - 62, align: 'left', track: -20 }); });
  var w = s.world([[0, { x: 540, y: 960, zoom: 1.62 }], [k - 0.25, { zoom: 1.5 }, 'drift'], [k + 0.85, { x: 540, y: 960, zoom: 0.62, rot: -7 }, 'io'], [end, { x: 600, zoom: 0.58 }, 'drift'], [end + 0.15, { zoom: 0.3 }, 'in']]);
  for (j = -2; j <= 2; j++) for (i = -3; i <= 3; i++) { var me = (i === 0 && j === 0), p = s.again(post, { x: 540 + i * gx, y: 960 + j * gy, parent: w, name: me ? 'your poster' : 'poster' }); if (!me) { var a = k - 0.2 + (Math.abs(i) + Math.abs(j)) * 0.05; p.anim('op', [[a, 0], [a + 0.3, 100, 'outSoft']]); p.life(a, null); } if (me) p.enter('rise', 0, 0.6, { d: 260 }); }
  post.layer.enabled = false; var dimm = s.solid('#08080c', { name: 'dim' }); dimm.anim('op', [[s.at(T(47)), 0], [inv + 0.1, 90, 'ioSoft']]);
  MV.say(s, 'If your poster', 40, { y: 1660, size: 118, color: C.light, track: -40 }).leave('fade', k - 0.35, 0.2);
  MV.say(s, 'it becomes', 48, { y: 860, size: 118, color: C.light, track: -40 }); var v = MV.say(s, 'invisible.', 50, { y: 1030, size: 230, max: 980, color: C.light, track: -50 }); v.anim('op', [[inv + 0.35, 100], [end + 0.1, 12, 'ioSoft']]); v.blur([[inv + 0.35, 0], [end + 0.1, 34, 'ioSoft']]);
});

/* 51 So break one thing. 55 One color. 57 One size. 59 One word. : each line does what it says */
var i0 = h1, i1 = T(55) - 0.12, i2 = T(57) - 0.12, i3 = T(59) - 0.12;
f.scene('Break one thing', i0, i1, function (s) {
  night(s); var w = s.world([[0, { zoom: 0.92 }], [i1 - i0, { zoom: 1.02 }, 'drift']]), x = s.at(T(52)); MV.say(s, 'So break', 51, { y: 850, size: 190, color: C.light, track: -50, parent: w }); 
  var t = MV.say(s, 'one thing.', 53, { y: 1050, size: 190, color: C.light, track: -50, parent: w }); t.anim('rot', [[x + 0.55, 0], [x + 0.95, -7, 'back']]); 
});
f.scene('One color', i1, i2, function (s) {
  night(s); var t = MV.say(s, 'One color.', 55, { size: 210, max: 960, color: C.light, track: -50 }), k = s.at(T(56)); t.tone(C.hit, [1, 2], k, 0.12); t.anim('scale', [[0, 104], [i2 - i1, 100, 'out']]);
});
f.scene('One size', i2, i3 + 0.05, function (s) {
  night(s); var k = s.at(T(58)), w = s.world([[0, { x: 540, y: 960 }], [k, { y: 960 }, 'drift'], [k + 0.5, { y: 1010 }, 'io']]); MV.say(s, 'One', 57, { y: 760, size: 120, color: C.light, track: -40, parent: w }); var t = MV.say(s, 'size.', 58, { y: 1130, size: 640, max: 1080, color: C.light, track: -70, parent: w }); t.anim('scale', [[k - 0.05, 22], [k + 0.55, 100, 'out'], [i3 - i2, 103, 'drift']]);
});
f.scene('One word', i3, 30.5, function (s) {
  night(s); var k = s.at(T(60)), w = s.world([[0, { zoom: 1 }], [k + 0.2, { zoom: 1 }], [30.5 - i3, { zoom: 0.94 }, 'drift']]), t = MV.say(s, 'One word.', 59, { size: 210, color: C.light, track: -50, parent: w }), o = s.oval(74, 74, { x: 540 + t.w / 2 - 14, y: 1009, fill: C.hit, parent: w, name: 'dot' }), x = 540 + t.w / 2 - 8;
  t.words([[0, 'One word']]); o.pos(540 + t.w / 2 - 6, 1018, 0); o.scale(66); o.enter('pop', k + 0.4, 0.5); MV.echo(s, { x: 540 + t.w / 2 - 6, y: 1018, r: 28, to: 150, t: k + 0.62, n: 2, each: 0.2, color: C.hit, sw: 4, parent: w });
});

f.music('music.wav', -15);
f.sfx('tick', 0.35, -16); f.sfx('click', T(3) + 0.45, -12); f.sfx('swipe', a1, -12); f.sfx('whoosh', b1 + 0.1, -12); f.sfx('pen', T(16) + 0.05, -10); f.sfx('whoosh', c1 + 0.05, -13);
f.sfx('pop', T(24), -8); f.sfx('hit', T(28), -13); f.sfx('whoosh_long', e0, -10); f.sfx('down', T(37) + 0.1, -12); f.sfx('whoosh', T(45) + 0.3, -13); f.sfx('swipe', i1, -13); f.sfx('hit', T(56), -9); f.sfx('boom', T(58) + 0.05, -8); f.sfx('pop', T(60) + 0.5, -9);
f.done();
