/* DEPTH: geometry for lit 3D sets, extending ST (stage.jsx must be loaded first).
   Everything here is native After Effects: 3D layers, material options, one two-node camera.
   Units are px, the floor is y = 0, up is negative, z grows away from the viewer (see references/geometry.md). */
(function () {
  var T = ST, opt = MG.opt, PI = Math.PI;
  function three(w) { w.layer.threeDLayer = true; return w; }
  function life(w, o) { if (o && o.life) w.life(o.life[0], o.life[1]); return w; }
  function mix3(a, b, f) { return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; }

  /* ---------- framing mathematics ----------
     A camera with this zoom sees (compW * dist / zoom) px across at distance dist.
     So a subject of width sw fills fraction fw of the frame from dist = zoom * sw / (compW * fw).
     Same for height. The larger of the two distances frames both. */
  T.visibleAt = function (zoom, dist, compW) { return compW * dist / zoom; };
  T.fitDist = function (sw, sh, zoom, W, H, fw, fh) {
    var dw = zoom * sw / (W * (fw === undefined ? 0.75 : fw)), dh = sh ? zoom * sh / (H * (fh === undefined ? 0.75 : fh)) : 0;
    return Math.max(dw, dh);
  };
  /* distance so that a word/stage piece of width w (measured with .w) fills f of the frame width */
  T.distFor = function (w, zoom, W, f) { return T.fitDist(w, 0, zoom, W, 0, f || 0.75, 1); };

  /* ---------- a whole room, placed on the z axis ----------
     o: z (front edge = previous room's gate), depth, w (room width across x), h (wall height),
        color, side (wall colour, default color darkened), door {dw, dh, dx, arch},
        ceil (true = ceiling), open (true = no back gate: the last room), life, name (prefix number ok)
     Builds floor, two side walls, back wall with doorway, optional ceiling.
     Returns {z, depth, w, h, doorZ, doorX, doorW, doorH, life, inner:[front, back]}.
     The next room starts at doorZ. The camera flies through the door: see ST.flight. */
  T.room = function (s, o) {
    var z = o.z || 0, d = o.depth || 2800, W = o.w || 3600, H = o.h || 3200, c2 = o.side || MG.mix(o.color, '#000000', 0.12);
    var dr = o.door || {}, r = { z: z, depth: d, w: W, h: H, doorZ: z + d, doorX: dr.dx || 0, doorW: dr.dw || 1100, doorH: dr.dh || 2300, life: o.life || null, inner: [z, z + d] };
    var nm = (o.name === undefined ? '' : o.name + ' ');
    ST.floor(s, o.color, { z: z + d / 2, w: W, h: d + 1600, life: o.life, name: nm + 'floor' });
    ST.plane(s, c2, { x: -W / 2, y: -H / 2, z: z + d / 2, w: d, h: H, ry: 90, life: o.life, name: nm + 'wall left' });
    ST.plane(s, c2, { x: W / 2, y: -H / 2, z: z + d / 2, w: d, h: H, ry: -90, life: o.life, name: nm + 'wall right' });
    if (o.ceil) ST.plane(s, c2, { x: 0, y: -H, z: z + d / 2, w: W, h: d + 800, rx: 90, life: o.life, name: nm + 'ceiling', mat: { casts: 0, shadows: 0 } });
    if (!o.open) ST.gate(s, o.color, { w: W, h: H, dw: r.doorW, dh: r.doorH, dx: r.doorX, arch: dr.arch, z: z + d, life: o.life, name: nm + 'doorway' });
    return r;
  };

  /* ---------- lamp placed by room geometry ----------
     Default: behind the camera side of the room (z before the room front, high, to one side),
     aimed at the subject point. A lamp straight above leaves faces dark; behind-and-side is the rule
     (references/stage.md). o overrides anything: from, to, kind, power, cone, feather, shadow, soft, color, on, off, how, keys, life, name */
  T.lampForRoom = function (s, room, o) {
    o = o || {};
    var subj = o.to || [0, -450, room.z + room.depth * 0.6];
    var from = o.from || [subj[0] - room.w * 0.36, -room.h * 0.74, room.z - room.depth * 0.22];
    var d = MG.merge({ from: from, to: subj, power: 110, cone: 70, feather: 80, shadow: 62, soft: 42, color: '#fff0dc' }, o);
    if (!d.life && room.life) d.life = room.life;
    return T.lamp(s, o.kind || 'spot', d);
  };

  /* ---------- a solid box (plinth, podium, step, pillar) ----------
     Six faces on one null (returned as .nul: move/rotate the whole box). o: w h d (x, up, z sizes),
     x y z = centre (y is negative up from the floor: a box standing on the floor has y = -h/2),
     front/top/side colours (default: side = front darkened), ry, mat (extra material options), life, name */
  T.box = function (s, o) {
    var w = o.w, h = o.h, d = o.d, nul = three(s.nul(o.x || 0, o.y || 0, { name: (o.name || 'box') + ' pivot' }));
    nul.pos(o.x || 0, o.y || 0, o.z || 0);   /* s.nul(x, y, o) is 2D: z must be set like ST.block does */
    if (o.ry) nul.set('ry', o.ry);
    var front = o.front || o.color, top = o.top || front, side = o.side || MG.mix(front, '#000000', 0.22), L = [], mF = MG.merge({ casts: 1, shadows: 1 }, o.mat || {});
    function face(color, q, m) {
      var p = ST.plane(s, color, MG.merge({ name: (o.name || 'box') + ' face' }, q || {}));
      p.layer.setParentWithJump(nul.layer);
      p.pos(q.x || 0, q.y || 0, q.z || 0);
      if (m) T.mat(p, m);
      L.push(p); return p;
    }
    face(front, { x: 0, y: 0, z: -d / 2, w: w, h: h }, mF);                       /* towards the camera */
    face(side, { x: 0, y: 0, z: d / 2, w: w, h: h }, { casts: 0 });               /* away */
    face(top, { x: 0, y: -h / 2, z: 0, w: w, h: d, rx: -90 }, mF);                /* top */
    face(side, { x: 0, y: h / 2, z: 0, w: w, h: d, rx: 90 }, { casts: 0 });       /* bottom */
    face(side, { x: -w / 2, y: 0, z: 0, w: d, h: h, ry: 90 }, mF);                /* left */
    face(side, { x: w / 2, y: 0, z: 0, w: d, h: h, ry: -90 }, mF);                /* right */
    var out = { nul: nul, layers: L, w: w, h: h, d: d };
    out.life = function (a, b) { var j; for (j = 0; j < L.length; j++) L[j].life(a, b); return out; };
    if (o.life) out.life(o.life[0], o.life[1]);
    if (o.rot) nul.rot(o.rot);
    return out;
  };

  /* ---------- steps rising away from the camera ----------
     o: x z w (width across x), stepH, stepD, n, y = floor level (0), colors {front, top, side}, life */
  T.steps = function (s, o) {
    var out = [], i, sh = o.stepH || 180, sd = o.stepD || 420, y0 = o.y || 0, cols = o.colors || {};
    for (i = 0; i < (o.n || 4); i++) {
      var hh = sh * (i + 1);
      out.push(T.box(s, { x: o.x || 0, y: y0 - hh / 2, z: (o.z || 0) + sd / 2 + i * sd, w: o.w || 1600, h: hh, d: sd, front: cols.front, top: cols.top, side: cols.side, life: o.life, name: 'step ' + (i + 1) }));
    }
    return out;
  };

  /* ---------- a row of pillars standing on the floor ----------
     o: x0 x1 (first and last centre), y = floor (0), z, n, w d h, colors, life */
  T.colonnade = function (s, o) {
    var out = [], i, n = o.n || 4, y0 = o.y || 0, cols = o.colors || {};
    for (i = 0; i < n; i++) {
      var x = n === 1 ? (o.x0 || 0) : (o.x0 || 0) + ((o.x1 || 0) - (o.x0 || 0)) * i / (n - 1);
      out.push(T.box(s, { x: x, y: y0 - (o.h || 1800) / 2, z: o.z || 0, w: o.w || 260, h: o.h || 1800, d: o.d || 260, front: cols.front, top: cols.top, side: cols.side, life: o.life, name: 'pillar ' + (i + 1) }));
    }
    return out;
  };

  /* ---------- a thick shape: stacked copies with a darker side, like ST.block but for any shape ----------
     o: w h (rect) OR shape (MG Shape from MG.form/MG.poly/...), color, side (depth colour),
        depth (default ~12% of size), n copies, x y z, ry, rot, shadow (true = shadow-caster copy), mat, life, name
     Returns {nul (move this), front, parts, all, w, h, life(a,b)}. The front face is o.color; copies behind
     darken towards the back, so the thickness reads even where the lamp is flat. */
  T.extrude = function (s, o) {
    var size = o.size || Math.max(o.w || 300, o.h || 300), dep = opt(o, 'depth', size * 0.12), n = opt(o, 'n', Math.max(4, Math.min(9, Math.round(dep / (size * 0.02)))));
    var nul = three(s.nul(o.x || 0, o.y || 0, { name: (o.name || 'shape') + ' block' }));
    nul.pos(o.x || 0, o.y || 0, o.z || 0);   /* s.nul(x, y, o) is 2D: z must be set like ST.block does */
    if (o.ry) nul.set('ry', o.ry);
    if (o.rot) nul.rot(o.rot);
    var side = o.side || MG.mix(o.color, '#000000', 0.45), P = [], i, w;
    function face(c, zz, nm) {
      var t;
      if (o.shape) t = three(s.path(o.shape, { x: 0, y: 0, fill: c, name: nm }));
      else t = three(s.rect(o.w, o.h, { r: o.r || 0, x: 0, y: 0, fill: c, name: nm }));
      t.layer.setParentWithJump(nul.layer);
      t.pos(0, 0, zz);
      life(t, o);
      return t;
    }
    for (i = n; i >= 1; i--) { w = face(MG.mix(side, '#000000', Math.pow(i / n, 1.4) * 0.5), i * dep / n, 'side ' + i + ' ' + (o.name || 'shape')); T.mat(w, { casts: 0, shadows: 0, ambient: 100, diffuse: 35, spec: 0 }); P.push(w); }
    var front = face(o.color, 0, o.name || 'shape');
    T.mat(front, MG.merge({ casts: 0, shadows: 0, ambient: 100, diffuse: 70, spec: 20, shine: 12 }, o.mat || {}));
    var all = P.concat([front]), caster = null;
    if (o.shadow !== false) { caster = face('#000000', dep / 2, 'shadow of ' + (o.name || 'shape')); T.mat(caster, { casts: 2 }); all.push(caster); }
    var g = { nul: nul, front: front, parts: P, caster: caster, all: all, w: o.w || size, h: o.h || size };
    g.life = function (a, b) { var j; for (j = 0; j < all.length; j++) all[j].life(a, b); return g; };
    return g;
  };

  /* ---------- camera flight through rooms, with the doorway keys done for you ----------
     stops: [{t, pos:[x,y,z], at:[x,y,z], roll, focus, blur, g}]  (g: 1 flies past, 0.55 lingers, 0 stops)
     doors: rooms returned by ST.room (or plain {doorZ, doorX, doorH} objects), in z order.
     Between two stops that cross a doorway, one key is inserted at the door itself:
     x = door centre, y = 62% up the door height (clamped to the camera's working band), z = doorZ,
     looking at the next stop's subject. That is the constraint hand-written flights get wrong:
     the lens goes through the hole, near its middle, never through the wall.
     Returns the full key list (door keys have .door = 1, so their times can drive sound). */
  T.flight = function (cam, stops, doors, o) {
    o = o || {};
    var K = [], i, j;
    for (i = 0; i < stops.length; i++) {
      var st = stops[i], state = { pos: st.pos, at: st.at };
      if (st.roll !== undefined) state.roll = st.roll;
      if (st.focus !== undefined) state.focus = st.focus;
      if (st.blur !== undefined) state.blur = st.blur;
      K.push([st.t, state, st.g]);
    }
    doors = doors || [];
    for (j = 0; j < doors.length; j++) {
      var dr = doors[j], dz = dr.doorZ !== undefined ? dr.doorZ : dr.z, dx = dr.doorX || 0, dh = dr.doorH || 2300;
      for (i = 0; i + 1 < stops.length; i++) {
        var za = stops[i].pos[2], zb = stops[i + 1].pos[2];
        if ((za - dz) * (zb - dz) >= 0) continue;
        var f = (dz - za) / (zb - za);
        if (f < 0.1 || f > 0.9) continue;
        var y = -dh * (o.doorYFrac === undefined ? 0.62 : o.doorYFrac);
        if (y < -1850) y = -1850;
        if (y > -420) y = -420;
        var kk = [stops[i].t + (stops[i + 1].t - stops[i].t) * f, { pos: [dx + (o.doorOffX || 0), y, dz], at: stops[i + 1].at, roll: o.doorRoll || 0, focus: null }, o.doorG === undefined ? 0.85 : o.doorG];
        kk.door = 1;
        K.push(kk);
      }
    }
    K.sort(function (a, b) { return a[0] - b[0]; });
    cam.fly(K);
    return K;
  };

  /* ---------- focus point on a placed layer (its centre, at its z) ----------
     Use inside a flight stop: focus: ST.focusAt(layerPos) where layerPos is the [x,y,z] you placed it at.
     (cam.fly already defaults focus to `at`; this is for pulling focus to a nearer/farther object while looking elsewhere.) */
  T.focusAt = function (p) { return [p[0], p[1], p[2]]; };

  /* ---------- a printed picture standing in space: card on a plinth, picture inset ----------
     o: as ST.card plus plinthH (0 = none): a box under the card. The picture stands on the box, not floating. */
  T.stand = function (s, name, w, h, o, fn) {
    o = o || {};
    var ph = o.plinthH || 0, out;
    if (ph > 0) T.box(s, { x: o.x || 0, y: -(ph / 2), z: o.z || 0, w: Math.min(w * 0.7, 700), h: ph, d: 420, front: o.plinth || '#2a2622', top: o.plinthTop, side: o.plinthSide, ry: o.ry || 0, life: o.life, name: name + ' plinth' });
    var oo = MG.merge({}, o); oo.y = (o.y || 0) - ph;
    out = T.card(s, name, w, h, oo, fn);
    return out;
  };
})();
