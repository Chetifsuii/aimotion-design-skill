/* EDITORIAL: flat paper-and-ink, image-led. Act 1: a screen-printed typewriter illustration on
   cream under giant PRINT, lines typing in below. Act 2: the page tears to a dark void of flying
   sheets (full-bleed illustration + foreground cards for parallax). Act 3: one sheet settles as a
   poster on a chain-link fence, text composited onto the blank poster. Act 4: black glitch end.
   Portrait 1080x1920, 30 fps, 12 s. Images are AI-generated editorial illustrations (assets/). */
var f = MG.film({ name: 'Editorial', w: 1080, h: 1920, fps: 30, dur: 12, bg: '#f2ecdc', fonts: { disp: 'Anton-Regular', xbold: 'Archivo-ExtraBold', semi: 'Archivo-SemiBold', type: 'SpecialElite-Regular' } });
var INK = '#23282b', RED = '#b3202a';

f.scene('Editorial', 0, 12, function (s) {
  s.world([[0, { x: 540, y: 960, zoom: 1.1 }], [2.6, { x: 540, y: 940, zoom: 1.03 }, 'ioSoft'], [3.2, { x: 540, y: 960, zoom: 1.12 }, 'ioSoft'], [5.2, { x: 560, y: 920, zoom: 1.04 }, 'ioSoft'], [5.8, { x: 565, y: 940, zoom: 1.1 }, 'ioSoft'], [8.4, { x: 540, y: 960, zoom: 1.06 }, 'ioSoft'], [12, { x: 540, y: 960, zoom: 1.09 }, 'drift']]);

  /* act 1: the typewriter illustration, PRINT, typed lines below */
  var twImg = s.image('typewriter.jpg', { cover: [s.W, s.H], x: s.W / 2, y: s.H / 2, name: 'typewriter art' });
  twImg.life(0, 3.3);
  var title = s.text('PRINT', { font: 'disp', size: 320, color: INK, x: 540, y: 330, name: 'title' });
  title.life(0, 3.2);
  title.anim('scale', [[0.1, 134], [0.55, 100, 'back']]);
  title.anim('op', [[2.5, 100, 'hold'], [2.9, 0, 'ioSoft']]);
  var sub = s.text('the typist', { font: 'type', size: 46, color: '#454a45', x: 540, y: 545, name: 'sub' });
  sub.life(0.45, 3.0);
  sub.anim('op', [[0.45, 0], [0.8, 100, 'ioSoft'], [2.5, 100, 'hold'], [2.9, 0, 'ioSoft']]);
  var typed = ['dear dust —', 'the papers are loose', 'again. settle down.'], ti, tt;
  for (ti = 0; ti < 3; ti++) {
    tt = s.text(typed[ti], { font: 'type', size: 42, color: '#2b2b26', x: 540, y: 1565 + ti * 85, name: 'typed line', max: 860 });
    var t0 = 0.95 + ti * 0.4;
    tt.life(t0, 3.1);
    tt.anim('op', [[t0, 0], [t0 + 0.1, 100, 'hold'], [2.6, 100, 'hold'], [3.0, 0, 'ioSoft']]);
  }

  /* act 2: flying sheets void */
  var papers = s.image('papers.jpg', { cover: [s.W, s.H], x: s.W / 2, y: s.H / 2, op: 0, name: 'flying sheets' });
  papers.life(2.55, null);
  papers.anim('op', [[2.55, 0], [3.15, 100, 'ioSoft']]);
  papers.anim('scale', [[2.55, 114], [3.5, 104, 'out']]);

  function paperCard(w, h, head, seed) {
    return s.precomp('loose sheet', w, h, {}, function (c) {
      c.rect(w, h, { x: w / 2, y: h / 2, r: 6, fill: '#e9e4d4' });
      c.text(head, { font: 'type', size: 27, color: '#5a5e5a', x: w / 2, y: 52 });
      var i, lw = [0.72, 0.58, 0.66, 0.4, 0.62, 0.5];
      for (i = 0; i < 6; i++) c.rect(w * lw[(i + seed) % 6], 17, { x: w * 0.16 + w * lw[(i + seed) % 6] / 2, y: 105 + i * (h - 160) / 6, fill: '#9aa092' });
    });
  }
  function fly(layer, keys, rots, t0, t1) { layer.anim('pos', keys); layer.anim('rot', rots); layer.life(t0, t1); return layer; }
  fly(paperCard(300, 400, 'the you you are', 0),
    [[2.9, [-200, 350]], [3.9, [480, 760]], [4.8, [1280, 1240]]],
    [[2.9, -18], [4.8, 24, 'ioSoft']], 2.9, 4.85);
  fly(paperCard(300, 400, 'notes on dust', 2),
    [[3.2, [1280, 240]], [4.3, [720, 660]], [5.2, [-240, 1120]]],
    [[3.2, 14], [5.2, -20, 'ioSoft']], 3.2, 5.25);
  fly(paperCard(300, 400, 'filed under: gone', 4),
    [[3.6, [-200, 1580]], [4.6, [380, 1150]], [5.5, [1280, 800]]],
    [[3.6, -10], [5.5, 18, 'ioSoft']], 3.6, 5.55);

  /* act 3: the poster on the fence */
  var posterImg = s.image('posterbig.jpg', { cover: [s.W, s.H], x: s.W / 2, y: s.H / 2, op: 0, name: 'poster fence' });
  posterImg.life(5.0, null);
  posterImg.anim('op', [[5.0, 0], [5.7, 100, 'ioSoft']]);
  posterImg.anim('scale', [[5.0, 108], [5.9, 101, 'out']]);
  var ptab = s.rect(92, 30, { x: 185, y: 415, fill: INK, name: 'poster tab' });
  ptab.life(5.75, 8.5);
  ptab.anim('op', [[5.75, 0], [6.0, 100, 'ioSoft']]);
  var phead = s.text('PRIVATE PROPERTY', { font: 'semi', size: 46, color: INK, x: 340, y: 470, name: 'poster head', max: 560 });
  phead.life(5.75, 8.5);
  phead.anim('op', [[5.75, 0], [6.05, 100, 'ioSoft']]);
  phead.anim('scale', [[5.75, 130], [6.1, 100, 'back']]);
  var prule = s.rect(520, 14, { x: 340, y: 512, fill: INK, name: 'poster rule' });
  prule.life(5.85, 8.5);
  prule.anim('op', [[5.85, 0], [6.1, 100, 'ioSoft']]);
  var p1 = s.text('HALDEN', { font: 'xbold', size: 138, color: INK, x: 340, y: 725, name: 'poster word', max: 590 });
  p1.life(6.0, 8.5);
  p1.anim('op', [[6.0, 0], [6.2, 100, 'hold']]);
  p1.anim('scale', [[6.0, 118], [6.3, 100, 'back']]);
  var p2 = s.text('PRESS', { font: 'xbold', size: 138, color: INK, x: 340, y: 878, name: 'poster word 2', max: 590 });
  p2.life(6.15, 8.5);
  p2.anim('op', [[6.15, 0], [6.35, 100, 'hold']]);
  p2.anim('scale', [[6.15, 118], [6.45, 100, 'back']]);
  var p3 = s.text('No Trespassing', { font: 'type', size: 58, color: RED, x: 340, y: 995, name: 'poster sub', max: 560 });
  p3.life(6.3, 8.5);
  p3.anim('op', [[6.3, 0], [6.6, 100, 'ioSoft']]);
  var plate = s.rect(235, 74, { x: 300, y: 1125, r: 37, fill: INK, name: 'logo plate' });
  plate.life(6.4, 8.5);
  plate.anim('op', [[6.4, 0], [6.65, 100, 'ioSoft']]);
  var plogo = s.text('HALDEN', { font: 'semi', size: 39, color: '#f2eee1', x: 300, y: 1140, name: 'logo text', max: 250 });
  plogo.life(6.4, 8.5);
  plogo.anim('op', [[6.4, 0], [6.65, 100, 'ioSoft']]);
  var band = s.rect(1500, 360, { x: 280, y: 470, rot: -24, fill: '#ffffff', op: 0, name: 'light band' });
  band.life(6.3, 8.6);
  band.anim('pos', [[6.3, [240, 430]], [8.3, [350, 570], 'ioSoft']]);
  band.anim('op', [[6.3, 0], [6.8, 12, 'ioSoft'], [8.3, 12, 'hold'], [8.6, 0, 'ioSoft']]);

  /* act 4: black frame, glitch word */
  var black = s.rect(s.W, s.H, { x: s.W / 2, y: s.H / 2, fill: '#050506', op: 0, name: 'blackout' });
  black.life(8.35, null);
  black.anim('op', [[8.35, 0], [8.68, 100, 'ioSoft']]);
  function glitchWord(txt, color, amp, name) {
    var l = s.text(txt, { font: 'xbold', size: 150, color: color, x: 540, y: 975, name: name, max: 980 });
    l.life(8.6, null);
    var K = [], i, tt2;
    for (i = 0; i <= 14; i++) {
      tt2 = 8.65 + i * 0.17;
      K.push([tt2, [540 + Math.sin(i * 12.9) * amp, 975 + Math.cos(i * 7.3) * amp * 0.6], 'hold']);
    }
    K.push([11.1, [540, 975], 'ioSoft']); K.push([12, [540, 975], 'ioSoft']);
    l.anim('pos', K);
    return l;
  }
  var gTeal = glitchWord('in print', '#7fd4c9', 9, 'glitch teal');
  var gPink = glitchWord('in print', '#ff7da0', 7, 'glitch pink');
  var gMain = s.text('in print', { font: 'xbold', size: 150, color: '#f2eee1', x: 540, y: 975, name: 'glitch main', max: 980 });
  gMain.life(8.6, null);
  gPink.anim('op', [[8.6, 85, 'hold'], [9.3, 25, 'hold'], [9.45, 85, 'hold'], [10.4, 30, 'hold'], [10.55, 80, 'hold'], [11.4, 70, 'ioSoft']]);
  gTeal.anim('op', [[8.6, 80, 'hold'], [9.8, 20, 'hold'], [9.95, 80, 'hold'], [11.0, 35, 'hold'], [11.15, 75, 'ioSoft']]);
  var gsub = s.text('the loose papers settle', { font: 'type', size: 40, color: '#9aa39f', x: 540, y: 1095, name: 'glitch sub' });
  gsub.life(9.2, null);
  gsub.anim('op', [[9.2, 0], [9.6, 100, 'ioSoft']]);
  var slit1 = s.rect(s.W, 12, { x: s.W / 2, y: 900, fill: '#f2eee1', op: 0, name: 'slit' });
  slit1.life(8.6, null);
  slit1.anim('op', [[8.6, 0], [8.78, 55, 'hold'], [8.85, 0, 'hold'], [10.28, 0, 'hold'], [10.35, 45, 'hold'], [10.42, 0, 'hold']]);
  var slit2 = s.rect(s.W, 8, { x: s.W / 2, y: 1040, fill: '#ff7da0', op: 0, name: 'slit pink' });
  slit2.life(8.6, null);
  slit2.anim('op', [[8.6, 0], [9.42, 0, 'hold'], [9.5, 50, 'hold'], [9.57, 0, 'hold'], [11.0, 0, 'hold'], [11.06, 40, 'hold'], [11.12, 0, 'hold']]);

  s.vignette('#000000', 14);
});

f.music('music.wav', -10);
f.sfx('type', 0.95, -13); f.sfx('type', 1.35, -13); f.sfx('type', 1.75, -13);
f.sfx('whoosh', 2.65, -13);
f.sfx('paper', 2.9, -14); f.sfx('paper', 3.5, -15); f.sfx('paper', 4.1, -14);
f.sfx('swipe', 5.1, -12); f.sfx('pop', 6.05, -10);
f.sfx('glitch', 8.62, -10); f.sfx('glitch', 10.2, -15);
f.done();
