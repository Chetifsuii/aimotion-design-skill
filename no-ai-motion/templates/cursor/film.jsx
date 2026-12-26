/* CURSOR: a product or launch film without a voice. One pointer does everything: it opens, searches, pulls, clicks.
   Milky pink against almost-black navy, a turning spectrum only on the thing that is active. Beat 0.5 s, every change is on it. 1080x1920. */
var C = { pink: '#ffc4dc', rose: '#ff9fd6', milk: '#fff1f3', peach: '#ffd9cf', navy: '#03051a', blue: '#1a2bff', ink: '#070b2e', white: '#ffffff', gold: '#ffbf1f' };
var f = MG.film({ name: 'Cursor', w: 1080, h: 1920, fps: 60, dur: 22, bg: '#000000', fonts: { main: 'WorkSans-Medium', bold: 'WorkSans-SemiBold' } });
function pink(s) { MV.mesh(s, C.pink, [[160, 300, 620, C.rose, 160, 120], [1000, 700, 520, C.milk, -200, 160], [260, 1500, 640, C.peach, 140, -160], [980, 1800, 460, C.rose, -120, -120]]); }
function navy(s) { MV.mesh(s, C.navy, [[80, 1500, 620, '#0a1460', 160, -120], [1060, 300, 460, '#070d45', -140, 120]]); }

/* 0.0 a drag opens the first sentence */
f.scene('Drag', 0, 2.06, function (s) {
  pink(s); var w = s.world([[0, { x: 330, y: 1010, zoom: 1.4 }], [0.3, { x: 330 }, 'drift'], [1.0, { x: 540, y: 960, zoom: 1 }, 'io'], [1.8, { zoom: 1.03 }, 'drift'], [2.06, { x: 1500, zoom: 1.1 }, 'in']]), W = 940, H = 178, x0 = 540 - W / 2, t = 0.3, e = 0.95;
  var r = s.rect(W, H, { r: 0, x: 540, y: 960, fill: C.blue, parent: w, name: 'selection' }); r.ramp(C.blue, '#04061c', 0, { pad: 2 }); r.enter('wipe', t, e - t, { side: 'left', ease: 'io', pad: 2 }); r.ramped = 1;
  var q = s.text('It feels different now', { size: 96, max: W - 90, x: 540, y: 958, color: C.white, parent: w, track: -15 }); q.enter('wipe', t, e - t, { side: 'left', ease: 'io', pad: 46 });
  var a = s.shape({ x: x0, y: 960, parent: w, name: 'handle start' }).add({ ellipse: [54, 54], at: [0, -H / 2 - 18] }, { fill: C.ink }).add({ rect: [8, H + 6, 0] }, { fill: C.ink }), b = s.shape({ x: x0, y: 960, parent: w, name: 'handle end' }).add({ ellipse: [54, 54], at: [0, H / 2 + 18] }, { fill: C.blue }).add({ rect: [8, H + 6, 0] }, { fill: C.blue }); a.anim('scale', [[0, 60], [0.3, 100, 'out']]); b.anim('pos', [[t, [x0, 960, 0]], [e, [x0 + W, 960, 0], 'io']]);
  MV.cursor(s, [[0, { x: x0 + 260, y: 1420, rot: 14 }], [0.26, { x: x0 + 12, y: 1078, rot: 0 }, 'out'], [t, { x: x0 + 12 }, 'drift'], [e, { x: x0 + W + 6, y: 1078, rot: -8 }, 'io'], [1.35, { x: x0 + W - 90, y: 1230, rot: 6 }, 'io'], [2.06, { x: x0 + W - 70, y: 1240 }, 'drift']], { parent: w, clicks: [0.3] });
});

/* 2.0 the lens becomes a search field, the sentence is typed, the camera rides along */
f.scene('Search', 2, 6.04, function (s) {
  navy(s); var str = 'the best night of the year', n = 21, t0 = 0.85, e = 0.066, W = 1720, w = s.world([[0, { x: 540, y: 960, zoom: 1.7 }], [0.55, { zoom: 1.35 }, 'out'], [0.95, { x: 640, zoom: 1 }, 'io'], [t0 + n * e, { x: 1300 }, [0.35, 0.1, 0.6, 0.95]], [2.4, { x: 1320 }, 'drift'], [3, { x: 1295, y: 960, zoom: 0.545 }, 'io'], [3.86, { zoom: 0.56 }, 'drift'], [4.04, { zoom: 3.4 }, 'in']]);
  var k = 0.62; MV.rainbow(s, { x: 540, y: 960, P: [[k, [540, 960, 0]], [k + 0.55, [540 + (W - 210) / 2, 960, 0], 'io']], W: [[k, [210, 210]], [k + 0.55, [W, 210], 'io']], r: 105, parent: w, sw: 9, fill: '#04050f' });
  var ic = s.svg('search', { w: 96, x: 540, y: 960, stroke: C.white, parent: w, sw: 11 }); ic.anim('pos', [[k, [540, 960, 0]], [k + 0.55, [540 + W - 230, 960, 0], 'io']]); ic.anim('rot', [[0, -160], [0.55, 0, 'back']]); ic.anim('scale', [[0, 60], [0.4, 100, 'out']]);
  var t = s.text(str, { size: 118, align: 'left', x: 540, y: 956, color: C.white, parent: w, track: -15 }); t.reveal({ by: 'char', style: 'type', t: t0, each: e });
});

/* 6.0 one huge word passes, the pointer walks under it */
f.scene('All', 6, 8.02, function (s) {
  pink(s); var w = s.world([[0, { x: 120, y: 960, zoom: 1.15 }], [0.55, { x: 760, zoom: 1.02 }, 'out'], [1.45, { x: 1080 }, 'drift'], [2.02, { x: 2900, zoom: 0.9 }, 'in']]), t = s.text('all of it', { font: 'bold', size: 1150, align: 'left', x: 0, y: 900, color: C.ink, parent: w, track: -45 }); t.ramp('#02041a', C.blue, 90, { pad: 40 }); 
  MV.cursor(s, [[0, { x: 1250, y: 1700, rot: 20 }], [0.6, { x: 610, y: 1430, rot: -6 }, 'out'], [1.45, { x: 640, y: 1410, rot: 0 }, 'drift'], [2.02, { x: 900, y: 1420, rot: 16 }, 'in']], { size: 190 });
});

/* 8.0 the line is touched, swings, and the day turns to night */
f.scene('One place', 8, 10.04, function (s) {
  pink(s); var k = 0.95, w = s.world([[0, { x: 100, y: 960, zoom: 0.9 }], [0.6, { x: 540, zoom: 1 }, 'out'], [k, { zoom: 1.02 }, 'drift'], [1.84, { zoom: 1.06 }, 'drift'], [2.04, { zoom: 2.6 }, 'in']]);
  var t = s.text('in one place', { size: 152, x: 540, y: 960, color: C.ink, parent: w, track: -25 }); t.reveal({ by: 'char', style: 'side', t: 0.05, each: 0.025, dur: 0.35 }); t.anim('rot', [[k, 0], [k + 0.16, 7, 'out'], [k + 0.42, -4, 'io'], [k + 0.7, 0, 'io']]);
  var a = s.oval(200, 200, { x: 800, y: 1040, fill: C.blue, name: 'night 1' }), b = s.oval(200, 200, { x: 800, y: 1040, fill: C.navy, name: 'night 2' }); a.anim('scale', [[k, 0], [k + 0.55, 1500, 'io']]); b.anim('scale', [[k + 0.1, 0], [k + 0.68, 1500, 'io']]); a.life(k, null); b.life(k + 0.1, null);
  var u = s.text('in one place', { size: 152, x: 540, y: 960, color: C.white, parent: w, track: -25 }); u.anim('rot', [[k, 0], [k + 0.16, 7, 'out'], [k + 0.42, -4, 'io'], [k + 0.7, 0, 'io']]); u.life(k, null); var m = s.oval(200, 200, { x: 800, y: 1040, fill: '#ffffff', name: 'night matte' }); m.anim('scale', [[k, 0], [k + 0.55, 1500, 'io']]); m.life(k, null); u.matte(m);
  MV.cursor(s, [[0, { x: 1200, y: 1500, rot: 20 }], [k - 0.1, { x: 800, y: 1040, rot: 0 }, 'io'], [k + 0.1, { x: 800, y: 1040 }, 'drift'], [k + 0.7, { x: 880, y: 1250, rot: 8 }, 'io'], [2.04, { x: 890, y: 1260 }, 'drift']], { clicks: [k], size: 130 });
});

/* 10.0 spectrum bubbles circle the words */
f.scene('Knows', 10, 12.54, function (s) {
  navy(s); var w = s.world([[0, { zoom: 0.5 }], [0.65, { zoom: 1 }, 'out'], [2.1, { zoom: 1.05 }, 'drift'], [2.54, { zoom: 6 }, 'in']]), n = s.nul(540, 960, { parent: w, name: 'orbit' }), i; n.anim('rot', [[0, -70], [1, 0, 'out'], [2.54, 26, 'drift']]);
  var pre = s.precomp('Bubble', 300, 300, { x: -900 }, function (c) { MV.rainbow(c, { x: 150, y: 150, W: [[0, [220, 220]]], r: 110, sw: 7, glow: 16, fill: '#04061c', speed: 120 }); }); for (i = 0; i < 6; i++) { var a = i * Math.PI / 3, b = s.again(pre, { x: 0, y: 0, parent: n, name: 'bubble' }); b.pos(Math.cos(a) * 640, Math.sin(a) * 640, 0); b.anim('scale', [[i * 0.05, 0], [0.5 + i * 0.05, i % 2 ? 100 : 74, 'back']]); }
  pre.layer.enabled = false; s.text('It already\nknows', { size: 190, y: 960, parent: w, track: -30 }).reveal({ by: 'word', style: 'blur', t: 0.15, each: 0.12, dur: 0.5 });
});

/* 12.5 browser tabs: the camera walks from promise to promise */
f.scene('Tabs', 12.5, 17.04, function (s) {
  pink(s); var L = ['Finds the room', 'Books the band', 'Fills the floor'], cw = 1040, i, st = [0.1, 1.5, 3], K = [[0, { x: 540, y: 1500, zoom: 1 }], [0.6, { x: 540, y: 960 }, 'out'], [1.35, { x: 565 }, 'drift'], [1.9, { x: 540 + cw }, 'io'], [2.85, { x: 565 + cw }, 'drift'], [3.4, { x: 540 + 2 * cw }, 'io'], [4.3, { x: 560 + 2 * cw }, 'drift'], [4.54, { x: 540 + 2 * cw, y: 1700, zoom: 2.4 }, 'in']], w = s.world(K);
  for (i = 0; i < 3; i++) { var x = 40 + i * cw, on = s.rect(cw - 30, 260, { r: 60, x: x + (cw - 30) / 2, y: 890, fill: ['#05071c', C.blue, '#05071c'][i], parent: w, name: 'tab ' + (i + 1) }); if (i === 1) on.ramp(C.blue, '#0a1480', 90, { pad: 0 }); s.text(L[i], { font: 'bold', size: 118, max: cw - 160, x: x + (cw - 30) / 2, y: 852, parent: w, track: -20 }); }
  s.rect(4600, 1700, { r: 0, x: 1600, y: 1790, fill: '#05071c', parent: w, name: 'page' }); 
  var g = s.oval(900, 900, { x: 540, y: 1300, fill: '#1430ff', name: 'light under the pointer' }); g.blur(220); g.op(55); g.mb(false);
  /* what each tab does: a door opens, a record turns, a crowd grows */
  var d = s.rect(300, 460, { r: 40, x: 540, y: 1430, stroke: C.white, sw: 14, parent: w, name: 'door' }), e = s.rect(300, 460, { r: 40, x: 540, y: 1430, fill: C.gold, parent: w, name: 'door light' }); d.enter('pop', 0.35, 0.5); e.life(0.8, null);
  var leaf = s.path(MG.rrect(-150, -230, 300, 460, 0), { x: 540, y: 1430, fill: C.white, parent: w, name: 'door leaf' }); leaf.morph([[0.8, MG.poly([[-150, -230], [150, -230], [150, 230], [-150, 230]], true)], [1.35, MG.poly([[-150, -230], [-10, -300], [-10, 300], [-150, 230]], true), 'out']]); leaf.life(0.8, null);
  var knob = s.oval(34, 34, { x: 650, y: 1440, fill: C.ink, parent: w, name: 'door handle' }); knob.anim('pos', [[0.8, [650, 1440, 0]], [1.35, [505, 1440, 0], 'out']]); knob.life(0.8, null);
  var X = 540 + cw, r = s.nul(X, 1430, { parent: w, name: 'record' }), c1 = s.oval(480, 480, { x: 0, y: 0, fill: C.white, parent: r }), c2 = s.oval(170, 170, { x: 0, y: 0, fill: '#ff5fa8', parent: r }), c3 = s.rect(150, 16, { r: 8, x: 0, y: 0, fill: '#05071c', parent: r }), c4 = s.path(MG.arcShape(0, 0, 160, -60, 10), { x: 0, y: 0, stroke: '#c9d0ff', sw: 14, parent: r }); c1.pos(0, 0, 0); c2.pos(0, 0, 0); c3.pos(140, 90, 0); c3.op(0); c4.pos(0, 0, 0); r.anim('scale', [[1.6, 0], [2.1, 100, 'back']]); r.anim('rot', [[1.6, -200], [4.4, 340, 'outSoft']]);
  var p = [], j, k; for (j = 0; j < 4; j++) for (k = 0; k < 5; k++) { var o = s.oval(92, 92, { x: 540 + 2 * cw + (k - 2) * 130, y: 1240 + j * 130, fill: ['#ffffff', '#ff9fd6', '#8fa0ff', C.gold][(j * 2 + k) % 4], parent: w, name: 'guest' }); o.enter('pop', 3.15 + ((j * 7 + k * 3) % 11) * 0.06, 0.4); }
  MV.cursor(s, [[0, { x: 1150, y: 1700, rot: 20 }], [0.6, { x: 660, y: 1040, rot: 0 }, 'out'], [1.4, { x: 700, y: 1070 }, 'drift'], [1.8, { x: 460, y: 1050, rot: -10 }, 'io'], [2.8, { x: 700, y: 1060, rot: 0 }, 'ioSoft'], [3.3, { x: 460, y: 1050, rot: -10 }, 'io'], [4.54, { x: 640, y: 1080, rot: 0 }, 'ioSoft']], { clicks: [0.72, 2.0, 3.5], size: 130 });
});

/* 17.0 confetti lands as five stars */
f.scene('Stars', 17, 19.54, function (s) {
  navy(s); var i, z = 178, k = 0.55, w = s.world([[0, { zoom: 1.2 }], [0.7, { zoom: 1 }, 'out'], [2.1, { zoom: 1.04 }, 'drift'], [2.54, { y: 780, zoom: 0.4 }, 'in']]); MV.confetti(s, { x: 540, y: 1000, t: 0, n: 21, spread: 760, fall: 1100, dur: 1.7, colors: ['#ff5fa8', '#7d8dff', C.gold, '#ffffff', '#35e08a'], size: 62, parent: w });
  for (i = 0; i < 5; i++) { var x = 540 + (i - 2) * 190, st = s.svg('star', { w: z, x: x, y: 880, fill: C.gold, parent: w, name: 'star ' + (i + 1) }), t = k + i * 0.14; st.anim('pos', [[t, [540 + (i - 2) * 380, 300 - i * 60, 0]], [t + 0.45, [x, 880, 0], 'io']]); st.anim('rot', [[t, -200], [t + 0.5, 0, 'out']]); st.anim('scale', [[t, 40], [t + 0.42, st.at0('scale')[0] * 1.18, 'io'], [t + 0.7, 100, 'ioSoft']]); st.life(t, null); MV.echo(s, { x: x, y: 880, r: 70, to: 150, t: t + 0.42, n: 1, dur: 0.5, color: C.gold, sw: 8, parent: w }); }
  s.text('from everyone\nwho came', { size: 130, y: 1180, parent: w, track: -25 }).reveal({ by: 'word', style: 'blur', t: 1.15, each: 0.09, dur: 0.4 });
});

/* 19.5 the switch turns the lights on: the name */
f.scene('Name', 19.5, 22, function (s) {
  s.bg('#000000'); var w = s.world([[0, { zoom: 0.5 }], [0.5, { zoom: 1 }, 'out'], [2.5, { zoom: 1.04 }, 'drift']]), k = 0.72, t = s.text('yourclub', { font: 'bold', size: 195, y: 942, parent: w, track: -35 }), g = MV.rainbow(s, { x: 540, y: 960, W: [[k - 0.3, [420, 210]], [k + 0.35, [930, 400], 'io']], r: 105, parent: w, sw: 9, fill: '#05060f' });
  var b = s.oval(150, 150, { x: 435, y: 960, fill: C.white, parent: w, name: 'switch knob' }); b.anim('pos', [[k, [435, 960, 0]], [k + 0.22, [645, 960, 0], 'io']]); b.anim('scale', [[k + 0.2, 100], [k + 0.42, 0, 'in']]); b.life(0, k + 0.45);
  var top = new MG.L(s.comp.layer(1), s); t.above(top); t.reveal({ by: 'char', style: 'riseblur', t: k + 0.25, each: 0.035, dur: 0.45 }); 
  MV.cursor(s, [[0, { x: 1000, y: 1600, rot: 20 }], [k - 0.12, { x: 640, y: 1010, rot: 0 }, 'io'], [k + 0.15, { x: 660, y: 1010 }, 'drift'], [k + 0.8, { x: 900, y: 1290, rot: 8 }, 'io'], [2.5, { x: 910, y: 1300 }, 'drift']], { clicks: [k], size: 130 });
});
f.music('music.wav', -7); f.sfx('click', 0.3, -6); f.sfx('swipe', 0.65, -10); f.sfx('whip', 2, -8); f.sfx('type', 3.2, -10); f.sfx('type', 3.9, -10); f.sfx('whoosh', 5.95, -7); f.sfx('swipe', 7.95, -8); f.sfx('click', 8.95, -5); f.sfx('whoosh', 9.3, -9); f.sfx('bubble', 10.2, -7); f.sfx('whoosh', 12.45, -8); f.sfx('click', 13.22, -8); f.sfx('swipe', 14.15, -10); f.sfx('click', 14.5, -8); f.sfx('swipe', 15.65, -10); f.sfx('click', 16, -8); f.sfx('pop', 17.05, -4);
for (var i = 0; i < 5; i++) f.sfx('tick', 17.97 + i * 0.14, -10 + i); f.sfx('shimmer', 18.6, -10); f.sfx('click', 20.22, -4); f.sfx('chime', 20.5, -6);
f.done();
