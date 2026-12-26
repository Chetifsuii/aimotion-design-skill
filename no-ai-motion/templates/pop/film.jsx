/* POP v2 (image-led): a pop-art spot on a sunburst. Act 1: the ray field slowly turning, the
   brain card popping in, BIG IDEA over it. Act 2: the brain card punches to full width, IN HERE.
   Act 3: three sticky notes fan and pop in with hand-written words. Act 4: the rays spin up as
   QUIET / ON / PURPOSE slam in sequence across the top. Act 5: cream lockup end card.
   Landscape 1920x1080, 30 fps, 14 s. NO grain/vignette (the stand-in greys light flats; real
   grain is a one-line add in AE). Sunburst is a PIL texture (assets/sunburst.jpg); brain is a
   sourced pop illustration (assets/brain.jpg). */
var f = MG.film({ name: 'Pop', w: 1920, h: 1080, fps: 30, dur: 14, bg: '#fdf3d8', fonts: { xbold: 'Archivo-ExtraBold', semi: 'Archivo-SemiBold', hand: 'Caveat-Bold' } });
var INK = '#211d18', RED = '#e23b3b', TEAL = '#149a90';

f.scene('Pop', 0, 14, function (s) {

  /* the turning ray field, always alive under every act */
  var burst = s.image('sunburst.jpg', { cover: [s.W, s.H], x: s.W / 2, y: s.H / 2, name: 'sunburst' });
  burst.anim('scale', [[0, 132], [14, 126, 'ioSoft']]);
  burst.anim('rot', [[0, -3], [6, 2.5, 'ioSoft'], [9.6, 4, 'ioSoft'], [12, 16, 'ioSoft'], [14, 19, 'ioSoft']]);

  function brainCard() {
    return s.precomp('brain card', 760, 560, {}, function (c) {
      c.rect(760, 560, { x: 380, y: 280, r: 14, fill: '#ffffff' });
      c.image('brain.jpg', { cover: [700, 470], x: 380, y: 262 });
    });
  }

  /* ---------- act 1: big idea ---------- */
  var bc1 = brainCard();
  bc1.anim('pos', [[0.35, [640, 600], 'hold']]);
  bc1.anim('rot', [[0.35, -4, 'hold']]);
  bc1.anim('scale', [[0.35, 150], [0.85, 100, 'back']]);
  bc1.anim('op', [[0.35, 0], [0.5, 100, 'hold'], [2.7, 100, 'hold'], [3.0, 0, 'ioSoft']]);
  bc1.life(0.35, 3.0);
  var w1 = s.text('BIG IDEA', { font: 'xbold', size: 190, color: INK, x: 1240, y: 520, name: 'idea word', max: 1000 });
  w1.life(0.7, 3.0);
  w1.anim('scale', [[0.7, 150], [1.2, 100, 'back']]);
  w1.anim('op', [[0.7, 0], [0.95, 100, 'hold'], [2.7, 100, 'hold'], [3.0, 0, 'ioSoft']]);
  var w1b = s.text('small volume', { font: 'hand', size: 76, color: INK, x: 1240, y: 705, name: 'idea sub', max: 760 });
  w1b.life(1.25, 3.0);
  w1b.anim('op', [[1.25, 0], [1.55, 100, 'ioSoft'], [2.7, 100, 'hold'], [3.0, 0, 'ioSoft']]);

  /* ---------- act 2: in here ---------- */
  var bc2 = brainCard();
  bc2.anim('pos', [[3.1, [960, 470], 'hold']]);
  bc2.anim('scale', [[3.1, 175], [3.6, 135, 'back'], [6.2, 138, 'ioSoft']]);
  bc2.anim('op', [[3.1, 0], [3.3, 100, 'hold'], [5.9, 100, 'hold'], [6.2, 0, 'ioSoft']]);
  bc2.life(3.1, 6.2);
  var w2 = s.text('IN HERE.', { font: 'xbold', size: 170, color: INK, x: 960, y: 955, name: 'here word', max: 1100 });
  w2.life(3.9, 6.2);
  w2.anim('scale', [[3.9, 150], [4.4, 100, 'back']]);
  w2.anim('op', [[3.9, 0], [4.15, 100, 'hold'], [5.9, 100, 'hold'], [6.2, 0, 'ioSoft']]);

  /* ---------- act 3: sticky notes ---------- */
  var stickies = [
    { word: 'quiet', fill: '#ffd23e', x: 530, y: 500, rot: -7, t: 6.45 },
    { word: 'loud inside', fill: '#ff9fb2', x: 960, y: 570, rot: 4, t: 6.95 },
    { word: 'on purpose', fill: '#7fe0d4', x: 1390, y: 490, rot: -3, t: 7.45 }
  ];
  var si;
  for (si = 0; si < 3; si++) {
    (function (st) {
      var note = s.precomp('sticky note', 540, 540, {}, function (c) {
        c.rect(540, 540, { x: 270, y: 270, r: 12, fill: st.fill });
        c.text(st.word, { font: 'hand', size: 108, color: INK, x: 270, y: 292, max: 480 });
      });
      note.anim('pos', [[st.t, [st.x, st.y], 'hold']]);
      note.anim('rot', [[st.t, st.rot, 'hold']]);
      note.anim('scale', [[st.t, 160], [st.t + 0.45, 100, 'back']]);
      note.anim('op', [[st.t, 0], [st.t + 0.08, 100, 'hold'], [9.4, 100, 'hold'], [9.65, 0, 'ioSoft']]);
      note.life(st.t, 9.65);
    })(stickies[si]);
  }

  /* ---------- act 4: the slam sequence ---------- */
  var seq = [['QUIET', 9.85, 10.35], ['ON', 10.35, 10.85], ['PURPOSE', 10.85, 12.1]];
  var qi;
  for (qi = 0; qi < 3; qi++) {
    var qw = s.text(seq[qi][0], { font: 'xbold', size: 230, color: INK, x: 960, y: 430, name: 'slam word', max: 1700 });
    var qt = seq[qi][1], qe = seq[qi][2];
    qw.life(qt, qe);
    qw.anim('scale', [[qt, 170], [qt + 0.4, 100, 'back']]);
    qw.anim('op', [[qt, 0], [qt + 0.07, 100, 'hold'], [qe - 0.12, 100, 'hold'], [qe, 0, 'hold']]);
  }

  /* ---------- act 5: cream lockup ---------- */
  var cream = s.rect(s.W, s.H, { x: s.W / 2, y: s.H / 2, fill: '#fdf3d8', op: 0, name: 'cream card' });
  cream.life(12.05, 14);
  cream.anim('op', [[12.05, 0], [12.45, 100, 'ioSoft']]);
  var lock = s.text('QUIET ON PURPOSE', { font: 'xbold', size: 150, color: INK, x: 960, y: 560, name: 'lockup word', max: 1750 });
  lock.life(12.5, 14);
  lock.anim('scale', [[12.5, 130], [13.0, 100, 'back']]);
  lock.anim('op', [[12.5, 0], [12.75, 100, 'hold']]);
  var lbar = s.rect(820, 18, { x: 960, y: 635, fill: RED, name: 'lockup bar' });
  lbar.life(12.9, 14);
  lbar.anim('scale', [[12.9, 30], [13.3, 100, 'back']]);
  lbar.anim('op', [[12.9, 0], [13.05, 100, 'hold']]);
  var lsub = s.text('mean more.', { font: 'hand', size: 72, color: TEAL, x: 960, y: 745, name: 'lockup sub' });
  lsub.life(13.15, 14);
  lsub.anim('op', [[13.15, 0], [13.45, 100, 'ioSoft']]);
});

f.music('music.wav', -13);
f.sfx('pop', 0.38, -10);
f.sfx('hit', 0.72, -11);
f.sfx('whoosh', 3.12, -12);
f.sfx('hit', 3.92, -10);
f.sfx('pop', 6.48, -11); f.sfx('pop', 6.98, -11); f.sfx('pop', 7.48, -11);
f.sfx('whoosh', 9.6, -12);
f.sfx('hit', 9.88, -9); f.sfx('hit', 10.38, -9); f.sfx('hit', 10.88, -9);
f.sfx('shimmer', 12.55, -13);
f.done();
