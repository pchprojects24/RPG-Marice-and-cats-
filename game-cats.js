/*
 * game-cats.js — Marice & Cats: The Great Treat Heist — the cats
 *
 * Alice, Olive and Beatrice, drawn live from photos of the real girls:
 *   Alice     short white coat with a black cap. The black covers her right eye
 *             only (on your left when she faces you), and there is an ink
 *             smudge down her nose.
 *   Olive     fluffy and white with a brown tabby cap over both ears, a white
 *             blaze, a pink nose and a dark bushy tail.
 *   Beatrice  long-haired and black with a huge white bib, pale green eyes and
 *             very impressive whiskers.
 *
 * Each cat can walk in four directions, sit, groom, loaf, sleep and pounce.
 * Coordinates are relative to the point where her paws touch the floor.
 * Uses the drawing helpers in game-art.js.
 */

const CAT_LOOKS = {
  alice: {
    size: 0.98, fluff: 0, coat: '#f8f5ef', shadow: '#d9d2c8', patch: '#201e22', tail: '#201e22', tailWidth: 1.5,
    eye: '#a3a04a', nose: '#2a2426', ear: '#b59a98', earBack: '#201e22', whisker: 'rgba(120,112,108,0.55)', line: 'rgba(52,36,30,0.75)'
  },
  olive: {
    size: 1.06, fluff: 1.3, coat: '#fbf6ec', shadow: '#dfd4c4', patch: '#75604d', stripe: '#3b2f27', tail: '#4a3b31', tailWidth: 2.7,
    eye: '#86a05a', nose: '#e58f93', ear: '#a98d80', earBack: '#6a5646', whisker: 'rgba(120,108,98,0.55)', line: 'rgba(60,42,32,0.7)'
  },
  beatrice: {
    size: 1.12, fluff: 1.7, coat: '#242227', shadow: '#141317', patch: '#242227', tail: '#1d1b20', tailWidth: 3,
    eye: '#cfd98a', nose: '#0e0d10', ear: '#3d363c', earBack: '#242227', whisker: 'rgba(255,255,255,0.85)', line: 'rgba(8,6,10,0.85)',
    bib: '#fbf8f2'
  }
};

// ======================== FUR HELPERS ========================

// An ellipse whose edge breaks into tufts. depth 0 gives a smooth coat.
function catFurPath(cx, cy, rx, ry, depth) {
  ctx.beginPath();
  if (!depth) {
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    return;
  }
  const tufts = 15;
  for (let i = 0; i <= tufts * 2; i++) {
    const a = i / (tufts * 2) * Math.PI * 2;
    const out = i % 2 ? depth : -depth * 0.15;
    const px = cx + Math.cos(a) * (rx + out), py = cy + Math.sin(a) * (ry + out * 0.8);
    if (i) ctx.lineTo(px, py);
    else ctx.moveTo(px, py);
  }
  ctx.closePath();
}

// Fill the current path, then draw markings that stay inside it.
function catFill(look, color, marks, noLine) {
  ctx.lineWidth = 0.9;
  ctx.lineJoin = 'round';
  ctx.strokeStyle = look.line;
  if (!noLine) ctx.stroke();
  ctx.fillStyle = color;
  ctx.fill();
  if (!marks) return;
  ctx.save();
  ctx.clip();
  marks();
  ctx.restore();
}

function catPoly(points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < points.length; i += 2) {
    if (i) ctx.lineTo(points[i], points[i + 1]);
    else ctx.moveTo(points[i], points[i + 1]);
  }
  ctx.closePath();
  ctx.fill();
}

// Tail along a curve from (x0, y0) to (x2, y2), bending through (x1, y1).
function drawCatTail(look, x0, y0, x1, y1, x2, y2) {
  const steps = 16;
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i <= steps; i++) {
      const t = i / steps, u = 1 - t;
      const x = u * u * x0 + 2 * u * t * x1 + t * t * x2;
      const y = u * u * y0 + 2 * u * t * y1 + t * t * y2;
      // Plumes are widest past the middle; a sleek tail barely tapers.
      const r = look.tailWidth * (look.fluff ? 0.55 + Math.sin(t * 2.6) * 0.5 : 1 - t * 0.25);
      const band = look.stripe && i % 5 > 2;
      artEllipse(x, y, r + (pass ? 0 : 0.5), r + (pass ? 0 : 0.5), pass ? (band ? look.stripe : look.tail) : look.line);
    }
  }
}

function drawCatPaw(look, x, y, rx) {
  const white = look !== CAT_LOOKS.beatrice;
  artEllipse(x, y, (rx || 1.9) + 0.45, 1.75, look.line);
  artEllipse(x, y, rx || 1.9, 1.35, white ? look.coat : '#2e2b32');
}

function drawCatLeg(look, x, topY, footX) {
  ctx.lineCap = 'round';
  [[3.9, look.line], [2.9, look.coat]].forEach(function (s) {
    ctx.strokeStyle = s[1];
    ctx.lineWidth = s[0];
    ctx.beginPath();
    ctx.moveTo(x, topY);
    ctx.lineTo(footX, -1.6);
    ctx.stroke();
  });
  drawCatPaw(look, footX + 0.3, -1.1, 1.8);
}

// ======================== HEAD ========================

function drawCatEar(look, side, flick, back) {
  const tip = side * 5.3 + flick, base = side * 6, inner = side * 1.5;
  ctx.beginPath();
  ctx.moveTo(base, -1.2);
  ctx.quadraticCurveTo(side * 6.6, -5.5, tip, -8.8);
  ctx.quadraticCurveTo(side * 2.9, -7, inner, -4.2);
  ctx.closePath();
  catFill(look, look.earBack);
  if (back) return;
  catPoly([side * 5.2, -3, tip - side * 0.15, -7.3, side * 2.9, -4.6], look.ear);
  if (look.fluff) {
    // Wisps in front of the ear
    ctx.strokeStyle = look === CAT_LOOKS.beatrice ? '#6a636c' : '#d9cbbd';
    ctx.lineWidth = 0.4;
    ctx.beginPath();
    ctx.moveTo(side * 3.1, -4); ctx.lineTo(side * 4.7, -6);
    ctx.moveTo(side * 4, -3.4); ctx.lineTo(side * 5.3, -5);
    ctx.stroke();
  }
}

// turn slides the face across the head: -1 looks left, 1 looks right.
// eyes: 'open' | 'closed' | 'wide'. The markings are never mirrored, so Alice's
// mask stays over the correct eye whichever way she looks.
function drawCatHead(name, x, y, turn, eyes, opts) {
  const look = CAT_LOOKS[name];
  const back = opts && opts.back;
  const flick = (animTimer + name.length * 47) % 260 > 252 ? 0.8 : 0;
  ctx.save();
  ctx.translate(x, y);
  if (opts && opts.tilt) ctx.rotate(opts.tilt);
  drawCatEar(look, -1, -flick, back);
  drawCatEar(look, 1, 0, back);

  if (look.fluff) {
    // Cheek ruff
    catFurPath(0, 1.4, 6.5, 4.6, look.fluff * 0.8);
    catFill(look, look.coat);
  }
  const s = turn * 1.7;
  if (look.fluff) {
    // Outline the crown only, so the face melts into the ruff below.
    ctx.strokeStyle = look.line;
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.ellipse(0, 0, 6.5, 5.5, 0, Math.PI * 1.02, Math.PI * 1.98);
    ctx.stroke();
  }
  catFurPath(0, 0, 6.5, 5.5, 0);
  catFill(look, look.coat, function () {
    if (back) {
      if (name === 'alice') artRect(-8, -7, 16, 10, look.patch);
      if (name === 'olive') {
        artRect(-8, -7, 16, 10, look.patch);
        for (let i = -2; i <= 2; i++) artRect(i * 2 - 0.4, -6, 0.8, 5, look.stripe);
      }
      if (name === 'beatrice') artEllipse(-1, -3, 4, 2, 'rgba(255,255,255,0.06)');
      return;
    }
    if (name === 'alice') {
      // Cap: down over one eye and cheek, only brushing the other ear.
      catPoly([s - 9, -8, s + 1.2, -8, s + 0.5, -3.6, s - 1.2, -0.9, s - 1.5, 1.1, s - 4.2, 1.9, s - 9, 1.6], look.patch);
      catPoly([s - 1, -8, 9, -8, 9, -2.2, s + 3.7, -3.1, s + 1.4, -5], look.patch);
    } else if (name === 'olive') {
      // Tabby over both sides, parted by a white blaze.
      catPoly([-9, -8, s, -8, s - 0.4, -4.4, s - 1.5, -1.6, s - 4.4, -0.9, -5, 1.9, -9, 1.6], look.patch);
      catPoly([9, -8, s, -8, s + 0.4, -4.4, s + 1.5, -1.6, s + 4.4, -0.9, 5, 1.9, 9, 1.6], look.patch);
      ctx.strokeStyle = look.stripe;
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      [-1, 1].forEach(function (d) {
        ctx.moveTo(s + d * 1.1, -5.6); ctx.lineTo(s + d * 1.7, -3.1);
        ctx.moveTo(s + d * 2.8, -5.2); ctx.lineTo(s + d * 3.2, -2.9);
        ctx.moveTo(s + d * 3.9, -0.3); ctx.lineTo(d * 6.6, 0.5);
      });
      ctx.stroke();
    } else {
      artEllipse(s, -3.2, 4, 2, 'rgba(255,255,255,0.07)');
      artEllipse(s, 2.6, 2.6, 1.6, 'rgba(255,255,255,0.06)');
    }
  }, !!look.fluff);
  if (back) { ctx.restore(); return; }

  // Muzzle markings
  if (name === 'alice') {
    ctx.fillStyle = look.patch;
    ctx.beginPath();
    ctx.ellipse(s - 0.1, 1.1, 0.95, 1.9, 0.08, 0, Math.PI * 2);
    ctx.fill();
  }
  // Eyes
  [-1, 1].forEach(function (d) {
    const ex = s + d * 2.7, ey = 0.1;
    if (eyes === 'closed') {
      ctx.strokeStyle = name === 'beatrice' ? '#8d8792' : name === 'alice' && d < 0 ? '#8a8378' : '#4a3a34';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.arc(ex, ey - 0.3, 1.3, 0.25, Math.PI - 0.25);
      ctx.stroke();
      return;
    }
    const wide = eyes === 'wide';
    artEllipse(ex, ey, 1.85, wide ? 2 : 1.6, '#131014');
    artEllipse(ex, ey, 1.45, wide ? 1.65 : 1.25, look.eye);
    artEllipse(ex + turn * 0.4, ey, wide ? 0.95 : 0.5, wide ? 1.2 : 1.1, '#131014');
    artEllipse(ex - 0.5, ey - 0.55, 0.38, 0.38, '#ffffff');
  });
  // Nose and mouth
  catPoly([s - 0.95, 2.2, s + 0.95, 2.2, s, 3.25], name === 'beatrice' ? '#47414a' : look.nose);
  ctx.strokeStyle = name === 'beatrice' ? '#5b545f' : '#8b7268';
  ctx.lineWidth = 0.45;
  ctx.beginPath();
  ctx.moveTo(s, 3.2);
  ctx.quadraticCurveTo(s - 0.5, 4.2, s - 1.5, 3.9);
  ctx.moveTo(s, 3.2);
  ctx.quadraticCurveTo(s + 0.5, 4.2, s + 1.5, 3.9);
  ctx.stroke();
  // Whiskers: Beatrice's are the longest in the house
  const reach = name === 'beatrice' ? 9.6 : 7.8;
  ctx.strokeStyle = look.whisker;
  ctx.lineWidth = 0.4;
  ctx.beginPath();
  [-1, 1].forEach(function (d) {
    for (let w = 0; w < 3; w++) {
      ctx.moveTo(s + d * 2, 2.8 + w * 0.35);
      ctx.quadraticCurveTo(s + d * 5, 1.8 + w * 1.2, d * reach + s * 0.5, 2.4 + w * 1.7);
    }
  });
  ctx.stroke();
  ctx.restore();
}

// The long white shirt-front below Beatrice's chin, and Olive's ruff.
function drawCatBib(name, x, y, w, h) {
  const look = CAT_LOOKS[name];
  if (name === 'alice') return;
  if (name === 'beatrice') { w *= 1.35; h *= 1.25; }
  const color = look.bib || look.coat;
  const pts = [x - w, y - h * 0.5];
  const tufts = 6;
  for (let i = 0; i <= tufts; i++) {
    const t = i / tufts * 2 - 1;
    const drop = y + h * (1 - t * t * 0.75);
    pts.push(x + t * w, drop);
    if (i < tufts) pts.push(x + (t + 1 / tufts) * w, drop - 1.3);
  }
  pts.push(x + w, y - h * 0.5);
  catPoly(pts, color);
  ctx.strokeStyle = 'rgba(120,108,104,0.35)';
  ctx.lineWidth = 0.4;
  ctx.beginPath();
  for (let k = -1; k <= 1; k++) {
    ctx.moveTo(x + k * w * 0.45, y);
    ctx.lineTo(x + k * w * 0.35, y + h * 0.7);
  }
  ctx.stroke();
}

// Saddle markings for a body seen from the side, front or back.
function drawCatCoat(name, cx, cy, rx, ry) {
  const look = CAT_LOOKS[name];
  artEllipse(cx, cy + ry, rx, ry * 0.55, look.shadow);
  if (name === 'beatrice') {
    artEllipse(cx - rx * 0.1, cy - ry * 0.55, rx * 0.7, ry * 0.3, 'rgba(255,255,255,0.08)');
    return;
  }
  artEllipse(cx - rx * 0.35, cy - ry * 0.6, rx * 0.72, ry * 0.72, look.patch);
  if (look.stripe) {
    for (let i = 0; i < 4; i++) artRect(cx - rx * 0.9 + i * rx * 0.33, cy - ry - 1, 0.9, ry * 1.05, look.stripe);
  }
}

// ======================== POSES ========================

const CAT_POSES = {
  // Head-on, walking or standing
  down: function (name, look, p) {
    const sway = Math.sin(p.time * 0.1) * 1.5;
    drawCatTail(look, 1, -8, 4 + sway, -14, 5.5 + sway, -20);
    drawCatLeg(look, -2.6, -5, -2.9);
    drawCatLeg(look, 2.6, -5, 2.9);
    catFurPath(0, -7, 5.3, 5.2, look.fluff * 0.7);
    catFill(look, look.coat, function () { artEllipse(0, -1.8, 5, 2, look.shadow); });
    const lift = p.moving ? Math.sin(p.step) * 1.5 : 0;
    drawCatPaw(look, -2, -0.9 - Math.max(0, lift));
    drawCatPaw(look, 2, -0.9 - Math.max(0, -lift));
    drawCatBib(name, 0, -8.5, 3.8, 5.4);
    drawCatHead(name, 0, -14.3 + p.bob, 0, p.eyes);
  },

  // Walking away: tail up
  up: function (name, look, p) {
    const lift = p.moving ? Math.sin(p.step) * 1.5 : 0;
    drawCatPaw(look, -2.4, -0.9 - Math.max(0, lift));
    drawCatPaw(look, 2.4, -0.9 - Math.max(0, -lift));
    drawCatHead(name, 0, -14.3 + p.bob, 0, 'open', { back: true });
    catFurPath(0, -6.6, 5.9, 5.8, look.fluff * 0.8);
    catFill(look, look.coat, function () { drawCatCoat(name, 1.9, -6.6, 5.9, 5.8); });
    const sway = Math.sin(p.time * 0.1) * 2.2;
    drawCatTail(look, 0, -5.5, -1 + sway * 0.3, -12, 1.5 + sway, -17.5);
  },

  // Profile, drawn facing right; the caller mirrors the body for the left.
  side: function (name, look, p) {
    const swing = p.moving ? Math.sin(p.step) * 2.7 : 0;
    const sway = Math.sin(p.time * 0.1) * 1.6;
    drawCatTail(look, -7, -8, -12, -9 + sway, -11.5 + sway * 0.4, -17);
    drawCatLeg(look, -4, -5, -4 - swing);
    drawCatLeg(look, 4.6, -5, 4.6 + swing);
    catFurPath(0, -7.2, 8.4, 4.5, look.fluff * 0.75);
    catFill(look, look.coat, function () { drawCatCoat(name, 0, -7.2, 8.4, 4.5); });
    drawCatLeg(look, -5.6, -5, -5.6 + swing);
    drawCatLeg(look, 6, -5, 6 - swing);
    drawCatBib(name, 6.6, -8.4, 2.6, 4.6);
  },

  pounce: function (name, look, p) {
    drawCatTail(look, -7, -7, -13, -8, -15, -13);
    drawCatLeg(look, -5, -5, -9);
    drawCatLeg(look, 5, -6, 10);
    catFurPath(0, -7, 9, 4, look.fluff * 0.7);
    catFill(look, look.coat, function () { drawCatCoat(name, 0, -7, 9, 4); });
    drawCatLeg(look, -6.5, -5, -10.5);
    drawCatLeg(look, 6.5, -6, 11.5);
    drawCatBib(name, 7, -8, 2.4, 3.6);
  },

  sit: function (name, look, p) {
    const sway = Math.sin(p.time * 0.06) * 1.2;
    drawCatTail(look, 4, -2.5, 11, -1.5, 9.6 + sway * 0.4, -6.5 - sway);
    catFurPath(0, -5.4, 6.3 + p.breath, 5.6, look.fluff * 0.75);
    catFill(look, look.coat, function () {
      artEllipse(0, 0, 6, 1.8, look.shadow);
      if (name === 'beatrice') return;
      // A little of the saddle shows at each flank.
      artEllipse(-6.6, -5.6, 2.3, 4, look.patch);
      artEllipse(6.6, -5.6, 2.3, 4, look.patch);
    });
    drawCatPaw(look, -2, -0.9);
    if (!p.groom) drawCatPaw(look, 2, -0.9);
    drawCatBib(name, 0, -7.6, 4.3, 5);
    if (p.groom) {
      const lick = Math.sin(p.time * 0.22);
      drawCatHead(name, 0.8, -12.4 + lick * 0.5, 0.8, 'closed', { tilt: 0.2 });
      drawCatLeg({ line: look.line, coat: look.coat }, 3.4, -5, 4.2);
      artEllipse(3.6, -8.2 + lick * 0.8, 2.3, 1.9, look.line);
      artEllipse(3.6, -8.2 + lick * 0.8, 1.9, 1.5, look.coat);
      artEllipse(2.1, -8.7 + lick * 0.8, 0.9, 0.6, '#ef8f9a');
      return;
    }
    drawCatHead(name, 0, -13.2 - p.breath, p.turn, p.eyes);
  },

  loaf: function (name, look, p) {
    drawCatTail(look, 6.5, -2.5, 9.5, 0.6, 1.5, -1);
    catFurPath(0, -4.6, 8.2 + p.breath, 4.5, look.fluff * 0.8);
    catFill(look, look.coat, function () {
      artEllipse(0, -0.2, 8, 1.6, look.shadow);
      if (name === 'beatrice') return;
      artEllipse(-8, -6, 4, 3.6, look.patch);
      artEllipse(8, -6, 4, 3.6, look.patch);
    });
    drawCatBib(name, 0, -5.4, 5, 4.4);
    drawCatHead(name, 0, -9.6 - p.breath, p.turn, p.eyes);
  },

  sleep: function (name, look, p) {
    catFurPath(0.5, -4.6, 8.4 + p.breath, 4.9 + p.breath * 0.6, look.fluff * 0.8);
    catFill(look, look.coat, function () { drawCatCoat(name, 3.4, -4.6, 8.4, 4.9); });
    drawCatTail(look, 8, -3.2, 5, 1.2, -4, -0.8);
    drawCatBib(name, -4, -2.6, 3, 2.2);
    drawCatHead(name, -4, -5.6, 0, 'closed', { tilt: -0.28 });
  }
};

// Draw a cat with her paws at (cx, footY). opts: pose, moving, turn, mood.
// pose is a direction ('up', 'down', 'left', 'right') or a CAT_POSES name.
function drawCat(name, cx, footY, opts) {
  const look = CAT_LOOKS[name];
  const index = CAT_ORDER.indexOf(name);
  const time = animTimer + index * 71;
  const moving = !!opts.moving;
  const step = time * 0.42;
  const blink = time % (190 + index * 23) < 8;
  const p = {
    time: time, moving: moving, step: step, groom: opts.pose === 'groom',
    bob: moving ? Math.abs(Math.sin(step)) * -0.9 : 0,
    breath: Math.sin(time * 0.045) * 0.3,
    turn: opts.turn || 0,
    eyes: opts.mood === 'happy' || blink ? 'closed' : opts.mood === 'hunt' ? 'wide' : 'open'
  };

  ctx.save();
  ctx.translate(cx, footY);
  ctx.scale(look.size, look.size);
  const pose = opts.pose === 'groom' ? 'sit' : opts.pose;
  const wide = pose !== 'up' && pose !== 'down' && pose !== 'sit';
  if (!opts.lifted) artEllipse(0, -0.2, wide ? 9.5 : 7, 2.3, 'rgba(25,12,8,0.26)');

  if (pose === 'left' || pose === 'right' || pose === 'pounceLeft' || pose === 'pounceRight') {
    const dir = pose === 'left' || pose === 'pounceLeft' ? -1 : 1;
    const leap = pose.indexOf('pounce') === 0;
    ctx.save();
    ctx.scale(dir, 1);
    CAT_POSES[leap ? 'pounce' : 'side'](name, look, p);
    ctx.restore();
    drawCatHead(name, dir * (leap ? 9.5 : 7.6), (leap ? -10.5 : -12.6) + p.bob, dir, p.eyes);
  } else {
    CAT_POSES[pose](name, look, p);
  }
  ctx.restore();
}

// ======================== FOLLOWER BEHAVIOUR ========================

// What each cat settles into once the parade stops, in order. Frames count
// from the moment she stopped walking; the last entry holds.
const CAT_IDLE_ROUTINES = {
  alice: [[300, 'sit'], [520, 'groom'], [900, 'sit'], [1500, 'loaf'], [1, 'sleep']],
  olive: [[160, 'sit'], [620, 'loaf'], [800, 'groom'], [1, 'sleep']],
  beatrice: [[120, 'sit'], [760, 'loaf'], [1, 'sleep']]
};
const catMotion = {};
const catMoods = {};

// Briefly close her eyes in bliss, e.g. after a pet. Wakes a sleeping cat.
function setCatMood(name, mood, frames) {
  catMoods[name] = { mood: mood, until: animTimer + frames };
  if (catMotion[name]) catMotion[name].still = animTimer - 60;
}

function getCatMood(name) {
  const m = catMoods[name];
  return m && animTimer < m.until ? m.mood : null;
}

// Where she is in her idle routine, given how long she has been still.
function catIdlePose(name, still) {
  const routine = CAT_IDLE_ROUTINES[name];
  for (let i = 0; i < routine.length - 1; i++) {
    if (still < routine[i][0]) return routine[i][1];
  }
  return routine[routine.length - 1][1];
}

// Draw one of Marice's followers at the centre of a tile-sized spot.
function drawFollowerCat(name, x, y, facing, playing) {
  const m = catMotion[name] || (catMotion[name] = { x: x, y: y, still: animTimer });
  const moved = Math.hypot(x - m.x, y - m.y) > 0.05;
  if (moved) m.still = animTimer;
  m.x = x;
  m.y = y;
  const still = animTimer - m.still;
  // A few frames of grace so the walk does not flicker between tiles.
  const moving = still < 5;
  const footY = y + TILE_SIZE / 2 - 2;

  if (playing && playing.hop > 0) {
    artEllipse(x, footY, 8, 2, 'rgba(25,12,8,0.2)');
    const leap = facing === 'left' ? 'pounceLeft' : facing === 'right' ? 'pounceRight' : facing;
    drawCat(name, x, footY - playing.hop, { pose: leap, moving: true, lifted: true, mood: 'hunt' });
    return;
  }
  if (moving) {
    drawCat(name, x, footY, { pose: facing, moving: true, mood: playing ? 'hunt' : null });
    return;
  }
  const pose = playing ? 'loaf' : catIdlePose(name, still);
  const p = getPlayerPixel();
  const dx = p.x + TILE_SIZE / 2 - x;
  drawCat(name, x, footY, {
    pose: pose,
    turn: Math.max(-1, Math.min(1, dx / 24)), // keep an eye on Marice
    mood: playing ? 'hunt' : getCatMood(name)
  });
  if (pose === 'sleep') drawCatZs(x + 4, footY - 14);
}

function drawCatZs(x, y) {
  ctx.textAlign = 'center';
  for (let i = 0; i < 2; i++) {
    const t = ((animTimer * 0.008 + i * 0.5) % 1);
    ctx.fillStyle = 'rgba(255,250,235,' + (Math.sin(t * Math.PI) * 0.85) + ')';
    ctx.font = 'italic bold ' + (5 + t * 3) + 'px Georgia, serif';
    ctx.fillText('z', x + t * 6 + Math.sin(t * 6) * 1.5, y - t * 11);
  }
  ctx.textAlign = 'left';
}
