/* GRUNGE: a newsprint title sequence. Fake newspaper panels drift behind torn black bars, PRINTED
   wipes in on black, IN INK on red, then the frame blacks out and HEADLINES / MADE / LOUD slams
   into a stack. Landscape 1920x1080, 30 fps, 12 s. */
var f = MG.film({ name: 'Grunge', w: 1920, h: 1080, fps: 30, dur: 12, bg: '#0c0c0c', fonts: { disp: 'Anton-Regular', type: 'SpecialElite-Regular' } });
var PAPER = '#e9e4d6', RED = '#b3202a';

f.scene('Titles', 0, 12, function (s) {
  s.world([[0, { x: 960, y: 540, zoom: 1.09 }], [4, { x: 960, y: 540, zoom: 1.03 }, 'ioSoft'], [7.6, { x: 960, y: 540, zoom: 1.0 }, 'ioSoft'], [8.3, { x: 960, y: 540, zoom: 1.045 }, 'in'], [12, { x: 960, y: 540, zoom: 1.05 }, 'drift']]);

  /* drifting newsprint panels */
  var pA = s.image('news.jpg', { cover: [1920, 380], x: 880, y: 190, op: 34, name: 'panel top' });
  pA.anim('pos', [[0, [940, 190]], [12, [760, 190], 'ioSoft']]);
  var pB = s.image('news.jpg', { cover: [1500, 430], x: 1180, y: 800, op: 27, name: 'panel low' });
  pB.anim('pos', [[0, [1100, 800]], [12, [1290, 800], 'ioSoft']]);
  var pC = s.image('news.jpg', { cover: [860, 300], x: 430, y: 480, rot: -2, op: 23, name: 'panel mid' });
  pC.anim('pos', [[0, [400, 480]], [12, [540, 480], 'ioSoft']]);

  /* ghost outline word over the panels, under the bars */
  var ghost = s.text('PRINT', { font: 'disp', size: 620, outline: 5, color: '#8f897d', x: 960, y: 545, op: 52, name: 'ghost word' });
  ghost.anim('pos', [[0, [1010, 545]], [12, [905, 545], 'ioSoft']]);

  /* bar 1: black, slides in from the left carrying PRINTED */
  var bar1 = s.rect(1920, 150, { x: 960, y: 150, fill: '#0a0a0a', name: 'bar one' });
  var w1 = s.text('PRINTED', { font: 'disp', size: 150, color: PAPER, x: 960, y: 152, name: 'printed' });
  w1.anim('pos', [[0.35, [-1500, 152]], [0.85, [960, 152], 'out']]);
  bar1.anim('pos', [[0.35, [-1500, 150]], [0.85, [960, 150], 'out']]);
  bar1.anim('op', [[3.1, 100, 'hold'], [3.45, 0, 'io']]);
  w1.anim('op', [[3.1, 100, 'hold'], [3.45, 0, 'io']]);

  /* bar 2: red, slides in from the right carrying IN INK, exits upward */
  var bar2 = s.rect(1920, 170, { x: 960, y: 470, fill: RED, name: 'bar two' });
  var w2 = s.text('IN INK', { font: 'disp', size: 160, color: '#f5f0e6', x: 960, y: 472, name: 'in ink' });
  w2.anim('pos', [[1.9, [2900, 472]], [2.4, [960, 472], 'out'], [3.15, [960, 472], 'hold'], [3.55, [960, 300], 'io']]);
  bar2.anim('pos', [[1.9, [2900, 470]], [2.4, [960, 470], 'out'], [3.15, [960, 470], 'hold'], [3.55, [960, 300], 'io']]);
  bar2.anim('op', [[3.3, 100, 'hold'], [3.6, 0, 'io']]);
  w2.anim('op', [[3.3, 100, 'hold'], [3.6, 0, 'io']]);

  /* typewriter credits, bottom-left */
  function credit(txt, t0, t1) {
    var l = s.text(txt, { font: 'type', size: 40, color: '#e9e4d6', x: 120, y: 1010, align: 'left', name: 'credit' });
    l.life(t0, t1);
    l.anim('op', [[t0, 0], [t0 + 0.3, 100, 'outSoft'], [t1 - 0.3, 100, 'hold'], [t1, 0, 'io']]);
    return l;
  }
  credit('based on a stack of paper', 1.2, 3.5);
  credit('printed in available darkness', 3.7, 6.3);

  /* blackout, then the slammed stack */
  var black = s.rect(s.W, s.H, { x: s.W / 2, y: s.H / 2, fill: '#080808', op: 0, name: 'blackout' });
  black.anim('op', [[3.8, 0], [4.25, 88, 'ioSoft']]);
  function stack(txt, size, y, col, t0) {
    var l = s.text(txt, { font: 'disp', size: size, max: 1700, color: col, x: 960, y: y, name: 'stack ' + txt });
    l.life(t0, null);
    l.anim('scale', [[t0, 135], [t0 + 0.22, 100, 'in']]);
    l.anim('op', [[t0, 0], [t0 + 0.1, 100, 'hold']]);
    return l;
  }
  stack('HEADLINES', 230, 330, PAPER, 4.35);
  stack('MADE', 200, 575, RED, 5.35);
  stack('LOUD', 320, 862, PAPER, 6.35);
  var rule = s.rect(720, 14, { x: 960, y: 1042, fill: RED, name: 'rule' });
  rule.life(7.6, null);
  rule.anim('scale', [[7.6, 0], [8.0, 100, 'out']]);
  rule.set('anchor', [960, 1042, 0]);

  s.grain(7); s.vignette('#000000', 30);
});

f.music('music.wav', -8);
f.sfx('whoosh', 0.4, -11); f.sfx('slam', 0.85, -7);
f.sfx('rip', 1.95, -11); f.sfx('slam', 2.4, -7);
f.sfx('paper', 3.85, -12);
f.sfx('hit', 4.55, -6); f.sfx('hit', 5.55, -7); f.sfx('slam', 6.55, -6);
f.sfx('hit', 7.95, -10);
f.done();
