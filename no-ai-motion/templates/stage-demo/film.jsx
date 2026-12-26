/* STAGE-DEMO: the depth/geometry worked example. One take, three lit rooms built with ST.room,
   thick words that fall and topple, steps and an extruded star with real thickness, lamps placed
   by ST.lampForRoom, and one flight (ST.flight) that goes through the doorways instead of walls.
   Camera distances come from ST.fitDist (references/geometry.md): at zoom 1500 a subject fills
   75% of the frame width only from ~1.85x its own width away. 1080x1920, 30 fps, 9.5 s.
   Read its scenario.md first: the room plan is the film. */
var f = MG.film({ name: 'Stage demo', w: 1080, h: 1920, fps: 30, dur: 9.5, bg: '#050505', fonts: { tall: 'Anton-Regular' } });
var END = 9.5, R = [0, 3400, 6800];
var LIVES = [[0, 4.2], [3.1, 7.0], [6.0, END]];

f.scene('One take', 0, END, function (s) {
  var cam = ST.camera(s, { zoom: 1500, blur: 46 });
  function p(i, x, y, z) { return [x, y, R[i] + z]; }
  function word(i, str, size, x, z, col, side, o) { return ST.block(s, str, MG.merge({ font: 'tall', size: size, x: x, z: R[i] + z, color: col, side: side, life: LIVES[i] }, o || {})); }
  function drop(b, t, h, px, q) { var k = b.drop(t, h, q); if (px) cam.shake(k[0], px); return b; }

  /* the rooms: front edge of each is the previous room's doorway. 3400/3400/3600 deep, 3600 wide */
  var r0 = ST.room(s, { z: R[0], depth: 3400, w: 3600, h: 3200, color: '#ee4a22', door: { dw: 1000, dh: 2300 }, life: LIVES[0] });
  var r1 = ST.room(s, { z: R[1], depth: 3400, w: 3600, h: 3200, color: '#2347e8', door: { dw: 1100, dh: 2300 }, life: LIVES[1] });
  var r2 = ST.room(s, { z: R[2], depth: 3600, w: 3800, h: 3400, color: '#ffc51f', open: true, life: LIVES[2] });

  /* lamps: one spot per room, behind-and-side of the camera, aimed at the subject band; ambient follows the rooms */
  ST.lamp(s, 'ambient', { power: 26, keys: [[0, 26], [3.4, 26], [3.9, 20, 'ioSoft'], [6.4, 20], [6.9, 34, 'ioSoft']] });
  ST.lampForRoom(s, r0, { to: [0, -350, 2100], power: 108, color: '#fff0dc', shadow: 62, soft: 46 });
  ST.lampForRoom(s, r1, { to: [0, -350, R[1] + 2000], power: 115, color: '#dfe9ff', shadow: 70, soft: 36 });
  ST.lampForRoom(s, r2, { to: [0, -350, R[2] + 2400], power: 112, color: '#fff2d8', shadow: 62, soft: 42 });

  /* room 0, vermilion: THICK flips in, WORDS falls 1500px and hits the floor at 1.35 s */
  word(0, 'THICK', 560, -380, 2250, '#fff3e2', '#c8664a', { y: -500 }).letters('flip', { t: 0.05, each: 0.03, dur: 0.35 });
  drop(word(0, 'WORDS', 620, -380, 2100, '#17100d', '#5a2a1c', { spec: 3 }), 1.35, 1500, 18);
  ST.puff(s, { t: 1.35, x: -380, z: 2100, w: 1000, color: '#ffb49a' });
  /* a print standing on a plinth by the right wall: it has a body, it is not floating */
  ST.stand(s, 'print', 700, 860, { x: 820, y: -430, z: 2400, ry: -18, r: 6, life: LIVES[0], plinthH: 260, plinth: '#2a1a12', plinthTop: '#e8dcc8' }, function (c) {
    c.hold(s.rect(700, 860, { x: 0, y: 0, r: 6, fill: '#f7f4ec', name: 'paper' }), 0);
    c.hold(s.image('stage.jpg', { cover: [620, 660], x: 0, y: -55, name: 'photo' }), -3, { diffuse: 70 });
  });

  /* room 1, cobalt: all words in one band (z 1650-2100 from the room front). The camera lingers
     before the band while DEEP opens, then ROOMS and REAL LIGHT topple towards it; the flight
     leaves over the fallen words, high above their tops. Pillars stand behind the band. */
  word(1, 'DEEP', 430, 0, 2100, '#f4f1ea', '#8f97c9', { y: -400 }).letters('door', { t: 3.55, each: 0.03, dur: 0.45 });
  word(1, 'ROOMS', 490, 0, 2000, '#f4f1ea', '#8f97c9').topple(4.15, -86, { dur: 0.5 });
  word(1, 'REAL LIGHT', 235, 0, 1650, '#ffe04a', '#b98a12').topple(4.27, -86, { dur: 0.5 });
  /* pillars flank the flight corridor (never across the doorway path: the camera flies through the centre) */
  ST.colonnade(s, { x0: -1350, x1: -950, y: 0, z: R[1] + 2600, n: 3, w: 220, d: 220, h: 2000, colors: { front: '#dfe6ff', top: '#f4f8ff', side: '#5a6ca8' }, life: LIVES[1] });
  ST.colonnade(s, { x0: 950, x1: 1350, y: 0, z: R[1] + 2600, n: 3, w: 220, d: 220, h: 2000, colors: { front: '#dfe6ff', top: '#f4f8ff', side: '#5a6ca8' }, life: LIVES[1] });

  /* room 2, yellow: steps up to an extruded star with real thickness; FLY drops in front of them;
     high at the back, a neon sign on a dark board switches on and stays */
  ST.steps(s, { x: 620, z: R[2] + 2100, w: 1500, stepH: 190, stepD: 380, n: 4, colors: { front: '#7a1f08', top: '#c4431a', side: '#4d1305' }, life: LIVES[2] });
  ST.plane(s, '#e0aa12', { x: 0, y: -1700, z: R[2] + 3600, w: 3800, h: 3400, life: LIVES[2], name: 'wall back' });
  var star = ST.extrude(s, { shape: MG.form('star', 300), color: '#e8341c', side: '#9c1c0a', depth: 110, x: 620, y: -1060, z: R[2] + 3430, life: [6.4, END], name: 'star' });
  star.nul.expr('ry', 'Math.sin(time*0.9)*35');   /* sway, never edge-on: the thickness stays readable */
  ST.extrude(s, { w: 840, h: 320, r: 24, color: '#17120c', side: '#000000', depth: 60, x: -260, y: -1365, z: R[2] + 3160, life: [7.9, END], name: 'sign board' });
  drop(word(2, 'FLY', 680, -420, 2400, '#17120c', '#8a6408', { spec: 3 }), 6.9, 1700, 26, { tilt: 4 });
  ST.puff(s, { t: 6.9, x: -420, z: R[2] + 2400, w: 1100, color: '#fff0c0' });
  var sg = s.text('ONE TAKE', { font: 'tall', size: 230, x: 0, y: 0, ay: 'base', color: '#ff3b1f', name: 'sign' });
  sg.three(); sg.pos(-260, -1250, R[2] + 3100); ST.mat(sg, { casts: 0, shadows: 0, lights: 0 }); sg.fx('glow', { threshold: 60, radius: 80, intensity: 0.8 });
  sg.life(7.9, END); sg.anim('op', [[7.9, 80], [7.97, 15, 'hold'], [8.04, 100, 'hold'], [8.14, 40, 'hold'], [8.2, 100, 'hold']]);
  ST.lamp(s, 'point', { from: [-260, -1150, R[2] + 2900], power: 90, color: '#ff3a1c', on: 8.04, life: [7.9, END], name: 'light of the sign' });

  /* the flight: linger (g small) before each subject band, then over/through to the next.
     ST.flight inserts the doorway keys (z=3400, z=6800) at the door centre, 62% up the opening. */
  var keys = ST.flight(cam, [
    { t: 0, pos: [-620, -860, -750], at: [-40, -540, 2150], roll: 5 },
    { t: 1.2, pos: [220, -1000, -450], at: [-200, -480, 2150], roll: -1, focus: [-380, -300, 2100], g: 0.4 },
    { t: 2.2, pos: [120, -1080, -350], at: [-200, -500, 2200], roll: 0, g: 0.45 },
    { t: 3.1, pos: [140, -1300, 1650], at: [0, -450, R[1] + 2000], roll: 0 },
    { t: 3.6, pos: [240, -1120, 3250], at: [0, -450, R[1] + 2000], roll: 1, g: 0.3 },
    { t: 4.9, pos: [150, -1180, 3550], at: [0, -450, R[1] + 2000], roll: 0, g: 0.3 },
    { t: 6.0, pos: [-200, -1400, R[1] + 2800], at: [0, -420, R[2] + 2400], roll: 0 },
    { t: 6.7, pos: [380, -950, R[2] + 350], at: [0, -420, R[2] + 2400], roll: 0, g: 0.5 },
    { t: 7.6, pos: [60, -1120, R[2] + 650], at: [150, -800, R[2] + 3100], roll: 1, focus: [620, -1060, R[2] + 3430], g: 0.55 },
    { t: 8.6, pos: [-180, -1350, R[2] + 800], at: [-280, -900, R[2] + 3100], roll: 0, focus: null, g: 0.5 },
    { t: 9.4, pos: [60, -1450, R[2] + 700], at: [-240, -850, R[2] + 3100], roll: 0, g: 0.25 }
  ], [r0, r1]);

  /* sound: only what you see. Falls land, dominoes knock, the air moves through the doorways */
  f.music('music.wav', -15);
  f.sfx('thud', 1.35, -6);
  f.sfx('domino', 4.65, -8); f.sfx('domino', 4.77, -10);
  f.sfx('slam', 6.9, -5);
  f.sfx('switch', 8.04, -9);
  for (var k = 0; k < keys.length; k++) if (keys[k].door) f.sfx('whoosh_long', keys[k][0], -13);
});
ST.finish(f.main, { bloom: 0.3, grain: 2 });
f.done();
