/* PLAYBOOK v2 (image-led): a coach's film in navy and gold. Act 1: the chalkboard photograph
   full-bleed, title bar pinned to its foot. Act 2: hard cut to the empty flooded stadium, PLAN.
   slammed over the field. Act 3: four play cards pop onto the navy in a 2x2 grid. Act 4: back to
   the stadium, FIND THE GAP with a gold rule. Portrait 1080x1920, 30 fps, 15 s. Board/stadium
   photos are AI-generated assets (assets/board.jpg, assets/stadium.jpg). */
var f = MG.film({ name: 'Playbook', w: 1080, h: 1920, fps: 30, dur: 15, bg: '#0a1a33', fonts: { disp: 'Anton-Regular', xbold: 'Archivo-ExtraBold', semi: 'Archivo-SemiBold', hand: 'Caveat-Bold' } });
var GOLD = '#e8b64c', CREAM = '#f3ead2', NAVY = '#10264a';

f.scene('Playbook', 0, 15, function (s) {

  /* ---------- act 1: the chalkboard photograph ---------- */
  var board = s.image('board.jpg', { cover: [s.W, s.H], x: s.W / 2, y: s.H / 2, name: 'chalkboard photo' });
  board.life(0, 3.25);
  board.anim('scale', [[0, 112], [3.25, 103, 'ioSoft']]);
  var bar = s.rect(1080, 176, { x: 540, y: 1752, fill: '#0a1a33', name: 'title bar' });
  bar.life(0.35, 3.25);
  bar.anim('op', [[0.35, 0], [0.7, 96, 'ioSoft'], [2.9, 96, 'hold'], [3.25, 0, 'ioSoft']]);
  var grule = s.rect(1080, 10, { x: 540, y: 1668, fill: GOLD, name: 'gold rule' });
  grule.life(0.5, 3.25);
  grule.anim('op', [[0.5, 0], [0.8, 100, 'ioSoft'], [2.9, 100, 'hold'], [3.25, 0, 'ioSoft']]);
  var btitle = s.text('THE PLAYBOOK', { font: 'xbold', size: 82, color: CREAM, x: 540, y: 1796, name: 'board title', max: 960 });
  btitle.life(0.55, 3.25);
  btitle.anim('op', [[0.55, 0], [0.9, 100, 'ioSoft'], [2.9, 100, 'hold'], [3.25, 0, 'ioSoft']]);
  btitle.anim('scale', [[0.55, 120], [0.95, 100, 'back']]);
  var bsub = s.text('every play hurts somewhere', { font: 'hand', size: 56, color: GOLD, x: 540, y: 1888, name: 'board sub', max: 900 });
  bsub.life(1.15, 3.25);
  bsub.anim('op', [[1.15, 0], [1.5, 100, 'ioSoft'], [2.9, 100, 'hold'], [3.25, 0, 'ioSoft']]);

  /* ---------- act 2: the stadium, PLAN. ---------- */
  var stad1 = s.image('stadium.jpg', { cover: [s.W, s.H], x: s.W / 2, y: s.H / 2, op: 0, name: 'stadium photo' });
  stad1.life(3.2, 6.45);
  stad1.anim('op', [[3.2, 0], [3.4, 100, 'hold']]);
  stad1.anim('scale', [[3.2, 114], [6.45, 103, 'ioSoft']]);
  var first = s.text('FIRST,', { font: 'xbold', size: 66, color: GOLD, x: 540, y: 735, name: 'first word', max: 700 });
  first.life(3.75, 6.45);
  first.anim('op', [[3.75, 0], [4.05, 100, 'ioSoft'], [6.1, 100, 'hold'], [6.45, 0, 'ioSoft']]);
  var plan = s.text('PLAN.', { font: 'disp', size: 340, color: '#ffffff', x: 540, y: 950, name: 'plan word', max: 980 });
  plan.life(3.95, 6.45);
  plan.anim('scale', [[3.95, 150], [4.45, 100, 'back']]);
  plan.anim('op', [[3.95, 0], [4.2, 100, 'hold'], [6.1, 100, 'hold'], [6.45, 0, 'ioSoft']]);
  var psub = s.text('then we play.', { font: 'hand', size: 84, color: CREAM, x: 540, y: 1245, name: 'plan sub', max: 760 });
  psub.life(4.8, 6.45);
  psub.anim('op', [[4.8, 0], [5.15, 100, 'ioSoft'], [6.1, 100, 'hold'], [6.45, 0, 'ioSoft']]);

  /* ---------- act 3: four play cards (precomps) ---------- */
  function playCard(title, sub) {
    return s.precomp('play card', 455, 520, {}, function (c) {
      c.rect(455, 520, { x: 228, y: 260, r: 30, fill: NAVY });
      c.rect(455, 16, { x: 228, y: 10, fill: GOLD });
      c.text(title, { font: 'xbold', size: 92, color: GOLD, x: 228, y: 252, max: 400 });
      c.text(sub, { font: 'hand', size: 52, color: CREAM, x: 228, y: 382, max: 400 });
    });
  }
  var titles = ['RUN', 'PASS', 'PRESS', 'FAKE'];
  var subs = ['trust the legs', 'read the shoulder', 'squeeze the middle', 'sell it twice'];
  var spots = [[285, 665], [795, 665], [285, 1245], [795, 1245]];
  var ci;
  for (ci = 0; ci < 4; ci++) {
    var t0 = 6.7 + ci * 0.65;
    var cardL = playCard(titles[ci], subs[ci]);
    cardL.anim('pos', [[t0, [spots[ci][0], spots[ci][1]], 'hold']]);
    cardL.anim('scale', [[t0, 135], [t0 + 0.45, 100, 'back']]);
    cardL.anim('op', [[t0, 0], [t0 + 0.08, 100, 'hold'], [10.1, 100, 'hold'], [10.45, 0, 'ioSoft']]);
    cardL.life(t0, 10.45);
  }
  var cardsHead = s.text('THE CALLS', { font: 'semi', size: 54, color: '#8fa5c8', x: 540, y: 205, name: 'calls head', max: 700 });
  cardsHead.life(6.45, 10.45);
  cardsHead.anim('op', [[6.45, 0], [6.8, 100, 'ioSoft'], [10.1, 100, 'hold'], [10.45, 0, 'ioSoft']]);

  /* ---------- act 4: stadium again, the end line ---------- */
  var stad2 = s.image('stadium.jpg', { cover: [s.W, s.H], x: s.W / 2, y: s.H / 2, op: 0, name: 'stadium photo 2' });
  stad2.life(10.35, 15);
  stad2.anim('op', [[10.35, 0], [10.95, 100, 'ioSoft']]);
  stad2.anim('scale', [[10.35, 120], [13.5, 110, 'ioSoft'], [15, 105, 'drift']]);
  var endW = s.text('FIND THE GAP', { font: 'disp', size: 190, color: '#ffffff', x: 540, y: 600, name: 'end word', max: 1000 });
  endW.life(11.05, 15);
  endW.anim('scale', [[11.05, 145], [11.6, 100, 'back']]);
  endW.anim('op', [[11.05, 0], [11.3, 100, 'hold']]);
  var endBar = s.rect(720, 16, { x: 540, y: 672, fill: GOLD, name: 'end gold bar' });
  endBar.life(11.5, 15);
  endBar.anim('scale', [[11.5, 45], [11.95, 100, 'back']]);
  endBar.anim('op', [[11.5, 0], [11.65, 100, 'hold']]);
  var endSub = s.text('the playbook closes', { font: 'hand', size: 80, color: CREAM, x: 540, y: 800, name: 'end sub', max: 860 });
  endSub.life(12.3, 15);
  endSub.anim('op', [[12.3, 0], [12.7, 100, 'ioSoft']]);

  s.vignette('#000000', 26);
});

f.music('music.wav', -12);
f.sfx('pen', 0.5, -14);
f.sfx('whoosh_long', 3.22, -12);
f.sfx('hit', 4.0, -9);
f.sfx('whoosh', 6.45, -13);
f.sfx('pop', 6.72, -10); f.sfx('pop', 7.37, -10); f.sfx('pop', 8.02, -10); f.sfx('pop', 8.67, -10);
f.sfx('hit', 11.08, -9);
f.sfx('shimmer', 11.55, -13);
f.done();
