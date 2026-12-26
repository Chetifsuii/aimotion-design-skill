/* SPARK: a warm brand story led by one small shape. Deep green with soft light rings, then cream, then green again.
   The leader (last block) touches every word and causes every transition. 1920x1080. */
var C = { lime: '#dcf52a', teal: '#13c68c', deep: '#04201c', mid: '#0a5a47', cream: '#fdfce8', mint: '#d9f1c8', ink: '#0a3b31', white: '#f7ffe9' };
var f = MG.film({ name: 'Spark', w: 1920, h: 1080, fps: 30, dur: 19.2, bg: C.deep, fonts: { main: 'Outfit-Regular', thin: 'Outfit-ExtraLight', bold: 'Outfit-SemiBold' } });
f.voice(0.3);
function T(i) { return MG.saidWords(i, i)[0]; }
function W(s, a, n) { var r = MG.saidWords(a, a + n - 1, -0.05), i; for (i = 0; i < n; i++) r[i] = Math.max(i ? r[i - 1] + 0.034 : 0, s.at(r[i])); return r; }
function night(s) { return s.bg({ a: '#031a17', b: '#0a6650', angle: 82 }); }
function day(s) { return s.bg({ a: C.cream, b: C.mint, angle: 80 }); }
var t1 = T(6) - 0.14, t2 = T(10) - 0.14, t3 = T(12) - 0.14, t4 = T(18) - 0.14, t5 = T(25) - 0.3, t6 = T(32) - 0.14, t7 = T(37) - 0.14, t8 = T(42) - 0.16;

/* Every club starts with a (spark) */
var pillX = 1390;
f.scene('Spark', 0, t1 + 0.35, function (s) {
  night(s); MV.ring(s, { x: 420, y: 1180, r: 380, color: C.lime, to: [560, 1140], dur: 3, op: 80 }); MV.ring(s, { x: 1500, y: -60, r: 330, sw: 420, color: '#0d8a63', to: [1380, -30], dur: 3, op: 60 });
  var w = s.world([[0, { x: 860, y: 540, zoom: 1.1 }], [0.9, { x: 960, zoom: 1 }, 'out'], [t1 - 0.12, { zoom: 1.03 }, 'drift'], [t1 + 0.3, { x: pillX, zoom: 3.2 }, 'io']]);
  MV.wake(s, 'Every club starts with a', { size: 112, align: 'left', x: 130, y: 540, times: W(s, 0, 5), hot: C.lime, color: C.white, parent: w, track: -10 });
  var k = s.at(T(5)) - 0.04, r = s.rect(330, 132, { r: 66, x: pillX + 60, y: 540, fill: C.teal, parent: w, name: 'pill' }); r.ramp('#0c7a5b', C.lime, 0); r.shape('size', [[k, [132, 132]], [k + 0.4, [330, 132], 'out']]); r.enter('pop', k - 0.1, 0.4); r.glow(90, 1);
  var q = s.text('spark', { font: 'bold', size: 84, x: pillX + 30, y: 538, color: '#062a22', parent: w }); q.reveal({ by: 'char', style: 'riseblur', t: k + 0.08, each: 0.03, dur: 0.3 });
});

/* An idea. A room. : light rings open like an iris, "a room" rides on the lower one */
f.scene('Idea', t1, t2 + 0.3, function (s) {
  night(s); var D = t2 - t1, k = s.at(T(8)) - 0.1, i, w = s.world([[0, { x: 960, y: 540, zoom: 0.7 }], [0.7, { zoom: 1 }, 'out'], [k, { zoom: 1.03 }, 'drift'], [k + 0.55, { y: 700, zoom: 1.12 }, 'io'], [D, { zoom: 1.15 }, 'drift'], [D + 0.3, { x: 2300, zoom: 1.15 }, 'io']]);
  var X = [960, 960, -40, 1960], Y = [-560, 1640, 540, 540], RR = [820, 820, 640, 640];
  for (i = 0; i < 4; i++) { if (i < 2) { var d = s.oval(RR[i] * 2, RR[i] * 2, { x: X[i], y: Y[i], fill: i ? C.teal : '#0a5b45', parent: w, name: 'planet' }); d.ramp(i ? C.teal : '#063b30', i ? '#064a3a' : '#0c7f5e', 90, { pad: 0 }); d.anim('op', [[0, 0], [0.6, 80, 'outSoft']]); } var g = s.oval(RR[i] * 2, RR[i] * 2, { x: 960, y: 540, stroke: i % 2 ? C.lime : '#a8efc0', sw: 5, parent: w, name: 'ring' }); g.anim('pos', [[0, [960, 540, 0]], [0.75, [X[i], Y[i], 0], 'out']]); g.anim('scale', [[0, 4], [0.75, 100, 'out']]); g.glow(50, 1.2, 60); }
  var a = MV.wake(s, 'An idea.', { size: 170, x: 960, y: 540, times: W(s, 6, 2), hot: C.lime, color: C.white, parent: w }); a.leave('fade', k - 0.02, 0.22);
  var rr = 860, b = s.text('A room.', { font: 'bold', size: 190, x: 0, y: 0, align: 'left', color: C.lime, ay: 'base' }), arc = MG.arcShape(0, 0, rr, 180, 360), L = MG.len(arc), bw = b.w; b.set('anchor', [0, 0, 0]); b.onPath(arc, L / 2 - bw / 2); b.parent(w); b.pos(960, 1640, 0); b.anim('rot', [[k, -58], [k + 0.75, 0, 'back'], [D, 5, 'drift'], [D + 0.3, 40, 'in']]); b.life(k, null);
});

/* A question. : the pen draws the mark, the leader is its dot */
f.scene('Question', t2 + 0.02, t3 + 0.2, function (s) {
  night(s); var D = t3 - t2, w = s.world([[0, { x: -500, y: 540 }], [0.5, { x: 960 }, 'out'], [D - 0.05, { x: 985, zoom: 1.04 }, 'drift'], [D + 0.18, { zoom: 0.8, x: 1200 }, 'in']]); MV.ring(s, { x: 1400, y: 540, r: 470, color: '#12a877', op: 70, parent: w, grow: [80, 104], dur: 1.6 });
  MV.wake(s, 'A question', { size: 170, align: 'left', x: 200, y: 540, times: W(s, 10, 2), hot: C.lime, keep: 1, color: C.white, parent: w });
  var q = s.path(MG.poly([[1255, 400], [1290, 290], [1400, 240], [1520, 300], [1540, 420], [1460, 520], [1400, 600], [1395, 680]], false, 1), { x: 0, y: 0, stroke: C.lime, sw: 62, parent: w, name: 'question mark' }); q.draw(0.18, 0.6, 'io'); q.glow(60, 0.9);
});

/* What if we made it ours? : a square is turned, the word gets its selection box */
f.scene('Ours', t3, t4 + 0.4, function (s) {
  night(s); var D = t4 - t3, k = s.at(T(17)); MV.ring(s, { x: 1700, y: 900, r: 520, color: C.lime, to: [1560, 800], dur: 2.4, op: 62 }); MV.ring(s, { x: 200, y: 120, r: 340, color: '#0f8f69', to: [320, 60], dur: 2.4, op: 60 });
  var w = s.world([[0, { x: 1160, y: 540, zoom: 1.12 }], [0.55, { x: 960, zoom: 1 }, 'out'], [D, { zoom: 1.05 }, 'drift']]);
  var q = s.path(MG.form('square', 210), { x: 1450, y: 500, stroke: C.lime, sw: 14, parent: w, name: 'square' }); q.glow(80, 1.3, 60); q.anim('rot', [[0, -50], [0.7, 14, 'out'], [k, 20, 'drift'], [k + 0.5, 90, 'back']]); q.anim('scale', [[0, 40], [0.6, 100, 'out']]);
  MV.wake(s, 'What if we\nmade it', { size: 170, align: 'left', x: 170, y: 460, times: W(s, 12, 5), hot: C.lime, color: C.white, parent: w, lead: 1.12 });
  var o = MV.wake(s, 'ours?', { font: 'bold', size: 190, align: 'left', x: 170, y: 740, t: k - 0.05, color: C.lime, parent: w }); MV.box(s, { x: 170 + o.w / 2 + 4, y: 742, w: o.w + 64, h: 226, t: k + 0.1, color: C.white, parent: w });
});

/* That is where good design begins : the leader stretches into a slot, the slot opens into the photo */
f.scene('Photo', t4, t5 + 0.1, function (s) {
  var D = t5 - t4, w = s.world([[0, { zoom: 1.16 }], [1, { zoom: 1.02 }, 'out'], [D - 0.1, { zoom: 1.07 }, 'drift'], [D + 0.1, { zoom: 1.3 }, 'in']]), p = s.image('studio.jpg', { cover: [2000, 1200], parent: w }), sh = s.solid('#03211b', { name: 'shade' }); sh.op(56);
  var a = MV.wake(s, 'That is where', { size: 150, align: 'left', x: 170, y: 430, times: W(s, 18, 3), hot: C.lime, color: C.white, parent: w }), b = MV.wake(s, 'good design begins', { font: 'bold', size: 190, align: 'left', x: 166, y: 620, times: W(s, 21, 3), color: C.lime, parent: w, max: 1560 });
});

/* turning strangers into members, and members into friends : the word stays in place and changes, its echo fills the frame */
f.scene('Friends', t5, t6 + 0.1, function (s) {
  day(s); var D = t6 - t5, z = 250, i, a = [[T(25), 'strangers'], [T(27), 'members'], [T(29), 'members'], [T(31), 'friends']], w = s.world([[0, { zoom: 1.1 }], [0.5, { zoom: 1 }, 'out'], [D - 0.1, { zoom: 1.06 }, 'drift'], [D + 0.1, { zoom: 0.9 }, 'in']]); MV.ring(s, { x: 1650, y: 960, r: 420, sw: 700, color: '#cdeeb4', to: [1500, 900], dur: 3, op: 90 });
  var e = [s.at(a[0][0]) - 0.05, s.at(a[1][0]) - 0.05, s.at(a[3][0]) - 0.05, D + 0.1]; MV.ghosts(s, 'strangers', { font: 'bold', size: z, y: 540, color: '#7d9a8c', ghost: '#b9d6b4', t: e[0], t2: e[1], parent: w }); MV.ghosts(s, 'members', { font: 'bold', size: z, y: 540, color: '#0f8f69', ghost: '#a9dcae', t: e[1], t2: e[2], parent: w }); MV.ghosts(s, 'friends', { font: 'bold', size: z * 1.12, y: 540, color: C.ink, ghost: '#9fd99a', t: e[2], t2: e[3], parent: w });
});

/* People want clarity, not clutter : a tube flows around the picture and carries the word */
f.scene('Clarity', t6, t7 + 0.35, function (s) {
  day(s); var D = t7 - t6, w = s.world([[0, { x: 1000, y: 700, zoom: 1.2 }], [0.9, { x: 960, y: 540, zoom: 1 }, 'out'], [D, { zoom: 1.03 }, 'drift'], [D + 0.34, { x: 1330, y: 520, zoom: 5 }, 'in']]);
  var ph = s.image('studio.jpg', { w: 880, x: 1330, y: 560, parent: w }), it = [1536, 1024]; ph.mask(0, 0, it[0], it[1], { r: 90 }); ph.enter('zoom', 0.05, 0.8, { from: 70 });
  var c = MG.poly([[-160, 180], [380, 120], [860, 330], [1000, 700], [1330, 930], [1640, 640], [1420, 300], [1120, 470], [1240, 860], [1700, 1010], [2100, 900]], false, 1), g = s.path(c, { x: 0, y: 0, stroke: C.teal, sw: 74, parent: w, name: 'tube' }); g.ramp('#0b4a3c', C.lime, 0, { pad: 40 }); g.draw(0, 1.35, [0.4, 0, 0.2, 1]);
  MV.say(s, 'People\nwant', 32, { size: 150, align: 'left', x: 130, y: 460, color: C.ink, parent: w, lead: 1.08 }); MV.say(s, 'clarity,', 34, { font: 'bold', size: 220, align: 'left', x: 124, y: 740, color: '#0f8f69', parent: w, track: -15 }); MV.say(s, 'not clutter.', 35, { size: 110, align: 'left', x: 134, y: 920, color: C.ink, parent: w });
});

/* One place for every event : the pieces fly in, tilt in space, become one wall */
f.scene('One place', t7, t8 + 0.1, function (s) {
  night(s); MV.ring(s, { x: 1500, y: 200, r: 430, color: '#12a877', to: [1650, 260], dur: 2.4, op: 55 }); var D = t8 - t7, i;
  MV.wake(s, 'One place for\nevery event.', { size: 134, align: 'left', x: 130, y: 540, times: W(s, 37, 5), hot: C.lime, color: C.white, lead: 1.12, flat: true });
  function card(n, w, h, fn, a, b) { return s.precomp(n, w, h, {}, function (c) { var r = c.rect(w, h, { r: 54, fill: a }); if (b) r.ramp(a, b, 60, { pad: 0 }); fn(c, w, h); }); }
  var P = [card('Card photo', 520, 400, function (c, w, h) { c.image('studio.jpg', { cover: [w, h] }).mask(102, 0, 1331, 1024, { r: 138 }); c.rect(w, h, { r: 54, fill: '#04201c', op: 22 }); c.text('Fri 14', { font: 'bold', size: 104, align: 'left', x: 44, y: h - 82, color: C.white }); }, C.mid),
    card('Card tickets', 330, 400, function (c, w, h) { c.svg('ticket', { w: 170, x: w / 2, y: 140, fill: C.ink }); c.text('240', { font: 'bold', size: 124, x: w / 2, y: 296, color: C.ink }); }, C.lime, '#8fe05a'),
    card('Card switch', 330, 250, function (c, w, h) { c.rect(210, 112, { r: 56, x: w / 2, y: h / 2, fill: '#0a3b31' }); var k = c.oval(84, 84, { x: w / 2 - 48, y: h / 2, fill: C.lime }); k.anim('pos', [[0.9, [w / 2 - 48, h / 2, 0]], [1.25, [w / 2 + 48, h / 2, 0], 'back']]); }, '#13a87a', '#0d7f60'),
    card('Card people', 520, 250, function (c, w, h) { var col = [C.lime, '#ffffff', '#8fe9c2', '#ffd66b'], j; for (j = 0; j < 4; j++) { c.oval(140, 140, { x: 110 + j * 100, y: h / 2, fill: '#0c4a3c' }); c.oval(122, 122, { x: 110 + j * 100, y: h / 2, fill: col[j] }); } c.svg('users', { w: 78, x: 410, y: h / 2, fill: C.ink }); }, '#0c4a3c', '#0f6b54'),
    card('Card music', 330, 330, function (c, w, h) { c.svg('music', { w: 190, x: w / 2, y: h / 2, fill: C.lime }); }, '#0e5a48', '#0b3f34'), card('Card calendar', 520, 330, function (c, w, h) { var j, k; for (j = 0; j < 5; j++) for (k = 0; k < 3; k++) c.oval(56, 56, { x: 84 + j * 88, y: 77 + k * 88, fill: (j === 3 && k === 1) ? C.lime : '#2b8a70', name: 'day' }); }, '#0c4a3c', '#0f6b54')];
  var cam = s.camera({ zoom: 2000 }), g = 24, X = [1290, 1739, 1739, 1290, 1739, 1290], Y = [235, 235, 584, 584, 898, 898], Q = [[900, -700], [2500, -300], [2600, 700], [700, 1500], [2500, 1500], [900, 1800]];
  for (i = 0; i < 6; i++) { P[i].three(); P[i].pos(X[i], Y[i], 0); var t = 0.05 + i * 0.07; P[i].anim('pos', [[t, [Q[i][0], Q[i][1], -900 + i * 160]], [t + 0.85, [X[i], Y[i], [0, -60, 30, -30, -70, 20][i]], 'out'], [D - 0.35, [X[i], Y[i], 0], 'ioSoft']]); P[i].anim('ry', [[t, -60 + i * 20], [t + 0.9, 0, 'out']]); P[i].life(t, null); }
  cam.move([[0, { x: 1250, y: 560, push: -200, rx: 16, ry: 30, rz: -6 }], [1.05, { x: 960, y: 540, push: 0, rx: 6, ry: 16, rz: -2 }, 'out'], [D - 0.1, { ry: 9, rx: 3, rz: 0, push: 30 }, 'drift'], [D + 0.1, { push: 700 }, 'in']]);
});

/* Ready to join? */
f.scene('Ready', t8, 19.2, function (s) {
  day(s); MV.ring(s, { x: 1500, y: 60, r: 420, sw: 640, color: '#cdeeb4', to: [1640, -20], dur: 3, op: 90 }); var w = s.world([[0, { zoom: 1.15 }], [0.7, { zoom: 1 }, 'out'], [19.2 - t8, { zoom: 1.03 }, 'drift']]);
  MV.wake(s, 'Ready to join?', { size: 210, align: 'left', x: 400, y: 540, times: W(s, 42, 3), hot: '#19b078', keep: 2, color: C.ink, parent: w, track: -15 });
});

/* the leader: one shape through the whole film */
var L = MV.leader(f.main, [
  [0, { x: 1700, y: -160, form: 'blob', r: 70, color: C.lime }], [0.55, { x: 980, y: 300, r: 46 }, 'out'], [T(5) - 0.32, { x: 1180, y: 250, r: 58, form: 'circle' }, 'ioSoft'], [T(5), { x: pillX + 162, y: 540, form: 'flower', r: 50, color: '#fbffd0' }, 'in'], [t1 + 0.02, { x: pillX + 150, y: 540 }, 'drift'],
  [t1 + 0.5, { x: 960, y: 250, r: 34, color: C.lime }, 'io'], [T(8) - 0.12, { x: 1130, y: 262 }, 'drift'], [T(8) + 0.35, { x: 1290, y: 470, form: 'blob', r: 40 }, 'io'], [t2 - 0.02, { x: 1340, y: 500, form: 'flower' }, 'drift'],
  [t2 + 0.42, { x: 1640, y: 250, form: 'capsule', r: 30 }, 'io'], [t2 + 0.92, { x: 1398, y: 806, form: 'circle', r: 50, color: C.lime }, 'io'], [t3 - 0.04, { x: 1390, y: 812 }, 'drift'],
  [t3 + 0.45, { x: 1450, y: 500, form: 'flower', r: 86, color: '#ffef7a' }, 'io'], [t4 - 0.12, { x: 1468, y: 496, r: 92 }, 'drift'],
  [t4 + 0.2, { x: 960, y: 540, form: 'capsule', r: 60, w: 0, color: C.lime }, 'io'], [t4 + 0.62, { x: 1760, y: 250, form: 'flower', r: 44 }, 'io'], [t5 - 0.25, { x: 1730, y: 270 }, 'drift'],
  [t5 + 0.2, { x: 380, y: 260, form: 'blob', r: 70, color: '#0f8f69', glow: 0 }, 'io'], [T(27), { x: 1560, y: 330, form: 'flower', r: 62 }, 'io'], [T(31), { x: 360, y: 800, form: 'flower', r: 84, color: C.ink }, 'io'], [t6 - 0.1, { x: 390, y: 790 }, 'drift'],
  [t6 + 0.4, { x: 420, y: 140, r: 58, color: '#0b4a3c' }, 'io'], [t6 + 1.3, { x: 1790, y: 240, r: 70, color: '#0f8f69' }, 'io'], [t7, { x: 1780, y: 250 }, 'drift'],
  [t7 + 0.5, { x: 900, y: 240, form: 'star', r: 60, color: C.lime, glow: 1 }, 'io'], [t8 - 0.15, { x: 880, y: 250 }, 'drift'], [t8 + 0.42, { x: 270, y: 540, form: 'flower', r: 74, color: '#19b078', glow: 0 }, 'io'], [19.2, { x: 270, y: 540 }, 'drift']]);
/* the photo opens through a slot: a matte that grows out of the leader */
var slot = f.main.shape({ x: 960, y: 540, name: 'slot' }).add({ rect: [140, 60, 30] }, { fill: '#ffffff' }); slot.shape('size', [[t4 + 0.12, [120, 70]], [t4 + 0.4, [2300, 110], 'io'], [t4 + 0.75, [2300, 1400], 'io']]); slot.shape('round', [[t4 + 0.4, 60], [t4 + 0.75, 0, 'io']]); slot.life(t4 + 0.12, t4 + 0.8);
var pho = f.scenes[4]; pho.life(t4 + 0.12, null); slot.life(t4 + 0.12, t5 + 0.1); pho.matte(slot);

f.music('music.wav', -15); f.sfx('swipe', 0.3, -15); f.sfx('pop', T(5), -8); f.sfx('shimmer', T(5) + 0.1, -14); f.sfx('whoosh', t1 + 0.2, -12); f.sfx('bubble', T(8) + 0.1, -10); f.sfx('whoosh', t2 + 0.2, -12); f.sfx('pop', t2 + 0.9, -9); f.sfx('click', T(17) + 0.2, -10); f.sfx('whoosh_long', t4 + 0.45, -9); f.sfx('swipe', t5 + 0.1, -11); f.sfx('pop', T(27), -10); f.sfx('chime', T(31), -11); f.sfx('whoosh', t6 + 0.5, -13); f.sfx('whoosh', t7 + 0.1, -11); f.sfx('click', t7 + 1.2, -12); f.sfx('swipe', t8 + 0.15, -11); f.sfx('chime', T(44), -10);
f.done();
