/*
 * game-outdoors.js — Marice & Cats: The Great Treat Heist — outdoor art
 *
 * The front yard and the backyard garden, painted to match the interiors:
 *   drawOutsideTile / drawGardenTile   ground, one tile at a time (static cache)
 *   drawOutdoorObjects(floorId)        houses, trees, fences (static cache)
 *   drawOutdoorLife(floorId)           butterflies, fireflies, lit windows
 *   ART.props additions                everything Marice can look at outside
 *
 * Loaded after game-art.js and uses its helpers.
 */

// ======================== GROUND ========================

// Slow waves of light and dark across the whole lawn, ignoring the tile grid.
function lawnTone(px, py) {
  return Math.sin(px * 0.031 + py * 0.017) + Math.sin(px * 0.013 - py * 0.041 + 2) + Math.sin((px + py) * 0.05) * 0.4;
}

function drawLawn(x, y, row, col) {
  for (let i = 0; i < TILE_SIZE; i += 4) {
    for (let j = 0; j < TILE_SIZE; j += 4) {
      artRect(x + i, y + j, 4, 4, shade('#5f9a4c', Math.round(lawnTone(x + i, y + j) * 4) * 0.018));
    }
  }
  for (let k = 0; k < 5; k++) {
    const gx = x + tileSeed(row, col, k) * 22, gy = y + 4 + tileSeed(row, col, k + 20) * 18;
    const light = tileSeed(row, col, k + 40) > 0.5;
    ctx.strokeStyle = light ? 'rgba(178,214,120,0.55)' : 'rgba(38,82,40,0.45)';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(gx - 1.2, gy - 2.4); ctx.lineTo(gx, gy);
    ctx.moveTo(gx, gy - 3.2); ctx.lineTo(gx, gy);
    ctx.moveTo(gx + 1.2, gy - 2.2); ctx.lineTo(gx, gy);
    ctx.stroke();
  }
  if (tileSeed(row, col, 90) > 0.86) {
    const fx = x + 5 + tileSeed(row, col, 91) * 13, fy = y + 6 + tileSeed(row, col, 92) * 12;
    const petal = ['#ffffff', '#ffe27a', '#f6b8d2'][Math.floor(tileSeed(row, col, 93) * 3)];
    drawBloom(fx, fy, 1, petal);
  }
}

function drawBloom(x, y, r, petal) {
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * 0.4 - 1.57;
    artEllipse(x + Math.cos(a) * r * 1.1, y + Math.sin(a) * r * 1.1, r * 0.75, r * 0.75, petal);
  }
  artEllipse(x, y, r * 0.65, r * 0.65, '#f0b93a');
}

// Warm stone slabs of uneven width, offset from row to row.
function drawPavers(x, y, row, col) {
  artRect(x, y, TILE_SIZE, TILE_SIZE, '#a99b83');
  for (let b = 0; b < 2; b++) {
    const cut = (row + b + col) % 2 ? 9 : 15;
    const tone = tileSeed(row * 2 + b, col, 7);
    artRound(x + 0.5, y + b * 12 + 0.5, cut - 1, 11, 1.5, shade('#cfc2a8', (tone - 0.5) * 0.14));
    artRound(x + cut + 0.5, y + b * 12 + 0.5, TILE_SIZE - cut - 1, 11, 1.5, shade('#cabb9f', (0.5 - tone) * 0.14));
    artRect(x + 2, y + b * 12 + 1, cut - 4, 1, 'rgba(255,255,255,0.22)');
  }
}

function drawDeckBoards(x, y, row, col) {
  for (let b = 0; b < 4; b++) {
    const tone = tileSeed(row * 4 + b, 3, 13);
    artRect(x, y + b * 6, TILE_SIZE, 6, shade('#b58a5e', (tone - 0.5) * 0.16));
    artRect(x, y + b * 6, TILE_SIZE, 1, 'rgba(255,238,210,0.2)');
    artRect(x, y + b * 6 + 5, TILE_SIZE, 1, 'rgba(60,34,18,0.4)');
    if ((col + row * 4 + b) % 5 === 0) {
      artRect(x + 2, y + b * 6, 1, 5, 'rgba(60,34,18,0.35)');
      artPx(x + 4, y + b * 6 + 2, 'rgba(60,34,18,0.5)');
      artPx(x, y + b * 6 + 2, 'rgba(60,34,18,0.5)');
    }
  }
}

function drawStreet(x, y, row, col) {
  artRect(x, y, TILE_SIZE, TILE_SIZE, '#55535a');
  for (let i = 0; i < 9; i++) {
    const gx = tileSeed(row, col, i + 10) * 23, gy = tileSeed(row, col, i + 20) * 23;
    artRect(x + gx, y + gy, 1, 1, i % 2 ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.16)');
  }
  if (row === 12) {
    artRect(x, y, TILE_SIZE, 5, '#b9b3a8');
    artRect(x, y, TILE_SIZE, 1, '#d8d3c8');
    artRect(x, y + 5, TILE_SIZE, 2, 'rgba(0,0,0,0.3)');
    if (col % 2 === 0) artRect(x, y, 1, 5, 'rgba(0,0,0,0.2)');
  }
  if (row === 13 && col % 2 === 0) artRound(x + 3, y + 10, 20, 2.6, 1, '#d9b453');
}

function drawOutsideTile(tile, x, y, row, col) {
  if (row >= 12) drawStreet(x, y, row, col);
  else if (row === 3 && col >= 7 && col <= 11) drawDeckBoards(x, y, row, col);
  else if (row >= 3 && (tile === T.FLOOR || tile === T.INTERACT)) drawPavers(x, y, row, col);
  else drawLawn(x, y, row, col);
}

function drawGardenTile(tile, x, y, row, col) {
  if ((row === 3 || row === 4) && col >= 5 && col <= 14) drawDeckBoards(x, y, row, col);
  else drawLawn(x, y, row, col);
}

// ======================== BUILDINGS AND PLANTING ========================

function drawSiding(x, y, w, h, color) {
  artRect(x, y, w, h, color);
  for (let sy = y + 5; sy < y + h; sy += 5) {
    artRect(x, sy, w, 1, 'rgba(70,45,30,0.16)');
    artRect(x, sy + 1, w, 1, 'rgba(255,255,255,0.13)');
  }
}

function drawShingles(x, y, w, h, color) {
  artRect(x, y, w, h, color);
  for (let r = 0; r * 6 < h; r++) {
    const rowH = Math.min(6, h - r * 6);
    for (let sx = r % 2 ? -5 : 0; sx < w; sx += 10) {
      const left = Math.max(0, sx), right = Math.min(w, sx + 9);
      if (right > left) artRect(x + left, y + r * 6, right - left, rowH - 1, shade(color, (tileSeed(r, sx + 9, 4) - 0.5) * 0.18));
    }
    artRect(x, y + r * 6 + rowH - 1, w, 1, 'rgba(30,14,10,0.35)');
  }
}

function drawHouseWindow(x, y, w, h, shutter) {
  if (shutter) {
    [x - 7, x + w + 1].forEach(function (sx) {
      artRect(sx, y - 1, 6, h + 2, shutter);
      for (let k = 2; k < h; k += 3) artRect(sx + 1, y + k, 4, 1, 'rgba(0,0,0,0.25)');
    });
  }
  artRect(x - 1, y - 2, w + 2, h + 4, '#f5ecdc');
  const glass = ctx.createLinearGradient(0, y, 0, y + h);
  glass.addColorStop(0, '#5f83a0');
  glass.addColorStop(1, '#a9c8d6');
  ctx.fillStyle = glass;
  ctx.fillRect(x + 1, y, w - 2, h);
  catPoly([x + 3, y + h, x + w * 0.45, y, x + w * 0.65, y, x + w * 0.35, y + h], 'rgba(255,255,255,0.18)');
  artRect(x + w / 2 - 0.5, y, 1, h, '#f5ecdc');
  artRect(x + 1, y + h / 2 - 0.5, w - 2, 1, '#f5ecdc');
  artRect(x - 2, y + h + 2, w + 4, 2, '#d9cdb8');
}

function drawBush(x, y, r, bloom) {
  artShadow(x, y + r * 0.6, r * 1.15, r * 0.4, 0.25);
  const lumps = [[-0.6, 0.1, 0.62], [0.6, 0.1, 0.62], [0, -0.3, 0.75], [0, 0.2, 0.7]];
  lumps.forEach(function (l) { artEllipse(x + l[0] * r, y + l[1] * r + 1, l[2] * r, l[2] * r * 0.85, '#2f5f36'); });
  lumps.forEach(function (l) { artEllipse(x + l[0] * r, y + l[1] * r, l[2] * r * 0.92, l[2] * r * 0.76, '#43803f'); });
  artEllipse(x - r * 0.3, y - r * 0.45, r * 0.42, r * 0.3, '#64a352');
  if (!bloom) return;
  for (let i = 0; i < 6; i++) {
    drawBloom(x + (tileSeed(i, Math.round(x), 1) - 0.5) * r * 1.9, y + (tileSeed(i, Math.round(y), 2) - 0.6) * r * 1.1, 1, bloom);
  }
}

function drawTree(x, y, r, leaf) {
  artShadow(x + 2, y, r * 0.95, r * 0.34, 0.28);
  catPoly([x - 4, y, x - 2.5, y - r, x + 2.5, y - r, x + 4.5, y], '#6b4a30');
  artRect(x - 2, y - r, 1.5, r - 1, 'rgba(255,225,180,0.25)');
  const top = y - r * 1.35;
  const puffs = [[-0.62, 0.22, 0.52], [0.62, 0.2, 0.54], [0, 0.34, 0.6], [-0.34, -0.3, 0.56], [0.36, -0.28, 0.54], [0, -0.1, 0.7]];
  puffs.forEach(function (p) { artEllipse(x + p[0] * r, top + p[1] * r + 2, p[2] * r, p[2] * r * 0.9, shade(leaf, -0.38)); });
  puffs.forEach(function (p) { artEllipse(x + p[0] * r, top + p[1] * r, p[2] * r * 0.94, p[2] * r * 0.82, leaf); });
  for (let i = 0; i < 16; i++) {
    const a = tileSeed(i, 1, Math.round(x)) * 6.28, d = Math.sqrt(tileSeed(i, 2, Math.round(x))) * r * 0.75;
    const lx = x + Math.cos(a) * d - r * 0.12, ly = top + Math.sin(a) * d * 0.7 - r * 0.1;
    artEllipse(lx, ly, r * 0.15, r * 0.1, shade(leaf, ly < top ? 0.24 : 0.08));
  }
}

function drawHedge(x, y, w) {
  artShadow(x + w / 2, y + 21, w / 2, 3, 0.25);
  artRound(x, y + 3, w, 18, 5, '#2c5a33');
  artRound(x, y + 1, w, 13, 5, '#43803f');
  for (let i = 0; i < w / 5; i++) {
    artEllipse(x + 3 + i * 5, y + 4 + tileSeed(i, 5, Math.round(y)) * 8, 2.4, 1.6, i % 2 ? '#5b9a4b' : '#38703a');
  }
}

// The family car, parked with her nose to the garage.
function drawParkedCar(x, y) {
  artShadow(x + 26, y + 62, 27, 7, 0.35);
  [[0, 10], [46, 10], [0, 42], [46, 42]].forEach(function (w) { artRound(x + w[0], y + w[1], 6, 13, 2, '#25222a'); });
  artRound(x + 3, y, 46, 64, 11, '#8f3a3c');
  artRound(x + 4, y, 44, 60, 11, '#b94f4d');
  artRound(x + 9, y + 13, 34, 34, 6, '#3a4a58');
  artRound(x + 11, y + 19, 30, 21, 4, '#c65c58');
  catPoly([x + 13, y + 18, x + 16, y + 14, x + 25, y + 14, x + 20, y + 18], 'rgba(255,255,255,0.25)');
  artRect(x + 12, y + 3, 28, 1, 'rgba(255,255,255,0.35)');
  artRound(x + 6, y + 55, 8, 4, 1.5, '#ffb3a0');
  artRound(x + 38, y + 55, 8, 4, 1.5, '#ffb3a0');
  artRect(x + 20, y + 55, 12, 4, '#f4eee2');
  // A cat-shaped sticker, naturally
  artEllipse(x + 30, y + 50.5, 2, 1.7, '#ffffff');
  catPoly([x + 28.2, y + 50, x + 28.5, y + 47.6, x + 30, y + 49.2], '#ffffff');
  catPoly([x + 31.8, y + 50, x + 31.5, y + 47.6, x + 30, y + 49.2], '#ffffff');
}

function drawFrontYard() {
  // Driveway and garage
  artRect(390, 72, 84, 216, '#bcb5a8');
  for (let dy = 108; dy < 288; dy += 36) artRect(390, dy, 84, 1, 'rgba(0,0,0,0.16)');
  artRect(389, 72, 1, 216, 'rgba(50,70,40,0.5)');
  drawSiding(384, 26, 96, 46, '#d8bd93');
  drawShingles(380, 0, 100, 28, '#7a4a3a');
  artRect(380, 27, 100, 3, '#f1e5cf');
  artRect(394, 38, 76, 34, '#f5ecdc');
  for (let g = 0; g < 4; g++) {
    artRect(396, 40 + g * 8, 72, 7, '#e3d6bf');
    artRect(396, 46 + g * 8, 72, 1, 'rgba(0,0,0,0.2)');
  }
  drawParkedCar(406, 206);

  // House front
  artRect(92, 72, 296, 24, 'rgba(30,20,12,0.18)');
  drawSiding(96, 26, 288, 70, '#e0c79f');
  drawDeckStrip();
  drawShingles(90, 0, 300, 28, '#8a5240');
  // Gable over the door
  catPoly([176, 28, 228, -14, 280, 28], '#f1e5cf');
  catPoly([184, 28, 228, -8, 272, 28], '#d8bd93');
  artEllipse(228, 15, 7, 7, '#f5ecdc');
  artEllipse(228, 15, 5, 5, '#6e90a8');
  artRect(227.5, 10, 1, 10, '#f5ecdc');
  artRect(223, 14.5, 10, 1, '#f5ecdc');
  artRect(90, 27, 300, 3, '#f1e5cf');
  artRect(96, 30, 288, 4, 'rgba(50,28,16,0.22)');
  // Brick chimney
  artRect(326, -2, 20, 20, '#9a5a48');
  for (let b = 0; b < 4; b++) artRect(326, 2 + b * 5, 20, 1, 'rgba(255,230,210,0.25)');
  artRect(324, -2, 24, 3, '#6b3b30');
  [[112, 30], [146, 30], [300, 30], [340, 30]].forEach(function (w) { drawHouseWindow(w[0], 42, w[1] * 0.7, 22, '#4d6f5c'); });
  // House number beside the door
  artRound(193, 52, 16, 9, 2, '#4d6f5c');
  ctx.fillStyle = '#fff3dc';
  ctx.font = 'bold 7px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('742', 201, 59);
  ctx.textAlign = 'left';
  // Porch posts and planting either side
  [[164, 30], [286, 30]].forEach(function (c) {
    artRect(c[0], c[1], 6, 66, '#f5ecdc');
    artRect(c[0] + 4, c[1], 2, 66, '#d8ccb6');
    artRect(c[0] - 1, 92, 8, 5, '#e6dac4');
  });
  [106, 124, 142].forEach(function (bx, i) { drawBush(bx, 90, 10, i % 2 ? '#f6b8d2' : '#a9b8ee'); });
  [306, 326, 346, 366].forEach(function (bx, i) { drawBush(bx, 90, 10, i % 2 ? '#a9b8ee' : '#f6b8d2'); });
  // Steps down to the path
  for (let s = 0; s < 3; s++) {
    artRect(190 - s, 96 + s * 5, 76 + s * 2, 5, shade('#d6c9b0', -s * 0.06));
    artRect(190 - s, 100 + s * 5, 76 + s * 2, 1, 'rgba(50,34,20,0.35)');
  }

  // Path edging
  for (let e = 122; e < 262; e += 8) {
    if (e < 144) continue; // the flower beds are here
    artRound(212, e, 4, 6, 1.5, '#8e8371');
    artRound(264, e, 4, 6, 1.5, '#8e8371');
  }
  drawTree(42, 118, 36, '#4f8c46');
  drawTree(130, 212, 25, '#c98a45');
  drawTree(326, 196, 24, '#5d9a52');
  drawBush(24, 190, 11, '#ffe27a');
  drawBush(66, 226, 9);
  drawBush(352, 236, 10, '#f6b8d2');
  drawBush(178, 168, 8, '#ffffff');
  drawHedge(0, 264, 142);
  drawHedge(362, 264, 26);
  drawHedge(466, 264, 20);
}

function drawDeckStrip() {
  for (let c = 7; c <= 11; c++) drawDeckBoards(c * TILE_SIZE, 72, 3, c);
  artRect(168, 72, 120, 5, 'rgba(40,22,12,0.25)');
}

// A side fence seen edge-on, with climbing ivy.
function drawSideFence(x, left) {
  artRect(x, 72, 24, 264, '#3f7a3f');
  for (let i = 0; i < 42; i++) {
    artEllipse(x + 3 + tileSeed(i, 1, x) * 18, 76 + i * 6.2, 4.5, 3, i % 3 ? '#4c8b46' : '#356a38');
  }
  const fx = left ? x + 16 : x;
  artRect(fx, 72, 8, 264, '#8c6540');
  artRect(fx + (left ? 0 : 6), 72, 2, 264, '#b1845a');
  for (let y = 84; y < 336; y += 12) artRect(fx, y, 8, 1, 'rgba(50,28,14,0.35)');
  artRect(left ? fx + 8 : fx - 4, 72, 4, 264, 'rgba(20,30,10,0.2)');
}

function drawBackyard() {
  // Back of the house
  drawSiding(0, 20, 480, 52, '#e0c79f');
  drawShingles(0, 0, 480, 22, '#8a5240');
  artRect(0, 21, 480, 3, '#f1e5cf');
  artRect(0, 24, 480, 4, 'rgba(50,28,16,0.22)');
  [40, 100, 160, 284, 344, 404].forEach(function (wx) { drawHouseWindow(wx, 34, 26, 20, '#4d6f5c'); });
  artRect(0, 66, 480, 6, '#a3917c');
  artRect(0, 72, 480, 5, 'rgba(20,24,10,0.25)');
  [34, 62, 400, 430].forEach(function (bx, i) { drawBush(bx, 78, 9, i % 2 ? '#f6b8d2' : '#ffffff'); });

  drawSideFence(0, true);
  drawSideFence(456, false);
  // Deck edge and its posts for the string lights
  artRect(120, 120, 240, 4, '#7d5a3a');
  artRect(120, 124, 240, 4, 'rgba(20,30,10,0.28)');
  [122, 352].forEach(function (px) {
    artRect(px, 76, 5, 46, '#7d5a3a');
    artRect(px, 76, 2, 46, '#a57b53');
  });

  // Stepping stones from the deck to the shed, past the gnome
  [[236, 136], [232, 154], [224, 173], [214, 192], [202, 210], [186, 226], [168, 240], [150, 254], [136, 270], [126, 288], [122, 304]].forEach(function (p, i) {
    artEllipse(p[0], p[1] + 1, 8, 5, 'rgba(25,45,20,0.4)');
    artEllipse(p[0], p[1], 7.5, 4.6, i % 2 ? '#bdb29d' : '#cabfaa');
    artEllipse(p[0] - 2, p[1] - 1.3, 3, 1.2, 'rgba(255,255,255,0.25)');
  });

  // Raised vegetable beds
  artShadow(84, 192, 38, 4, 0.3);
  artRect(46, 142, 76, 50, '#7d5a3a');
  artRect(46, 142, 76, 2, '#b58a5e');
  artRect(50, 146, 68, 41, '#5a3d29');
  for (let f = 151; f < 186; f += 8) artRect(51, f, 66, 2, '#6f4d34');
  [[54, 172, '#8fc35a'], [66, 172, '#8fc35a'], [78, 172, '#8fc35a'], [54, 184, '#e0703a'], [66, 184, '#e0703a'], [78, 184, '#e0703a']].forEach(function (v) {
    if (v[2] === '#8fc35a') {
      artEllipse(v[0] + 2, v[1] - 2, 4.5, 3.2, '#6aa344');
      artEllipse(v[0] + 2, v[1] - 2.8, 2.6, 1.8, '#b6dc7c');
    } else {
      artEllipse(v[0] + 2, v[1] - 1, 1.8, 1.4, v[2]);
      catPoly([v[0], v[1] - 7, v[0] + 2, v[1] - 2, v[0] + 4, v[1] - 7, v[0] + 2, v[1] - 5], '#5fa04a');
    }
  });
  // Tomatoes on canes
  [94, 104, 113].forEach(function (tx) {
    artRect(tx, 154, 1, 31, '#c9a878');
    for (let t = 0; t < 4; t++) {
      artEllipse(tx + (t % 2 ? 2 : -2), 158 + t * 7, 3.2, 2.6, '#4f8f45');
      artEllipse(tx + (t % 2 ? -1.5 : 2), 161 + t * 7, 1.6, 1.6, '#d9483b');
    }
  });

  drawShed();
  drawCatio();
  drawTree(408, 200, 27, '#5d9a52');
  drawBush(440, 300, 11, '#ffe27a');
  drawBush(400, 318, 9, '#a9b8ee');
  drawBush(36, 232, 9, '#ffffff');

  // Back fence, seen from the lawn side
  artRect(0, 331, 480, 5, 'rgba(20,30,10,0.22)');
  for (let p = 0; p < 480; p += 12) {
    const tone = shade('#a57b53', (tileSeed(p, 2, 6) - 0.5) * 0.14);
    artRound(p + 0.5, 334, 11, 30, 3, tone);
    artRect(p + 1.5, 336, 1, 24, 'rgba(255,235,205,0.25)');
  }
  artRect(0, 342, 480, 3, '#7d5a3a');
  artRect(0, 354, 480, 3, '#7d5a3a');
}

function drawShed() {
  artShadow(86, 312, 42, 5, 0.3);
  artRect(48, 276, 72, 36, '#6f8f86');
  for (let p = 54; p < 120; p += 8) artRect(p, 276, 1, 36, 'rgba(20,40,36,0.25)');
  drawShingles(43, 250, 82, 28, '#7a4a3a');
  artRect(43, 277, 82, 2, '#f1e5cf');
  // Door and window
  artRect(73, 283, 22, 29, '#f1e5cf');
  artRect(75, 285, 18, 27, '#8c5a3a');
  ctx.strokeStyle = '#6b4128';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(76, 311); ctx.lineTo(92, 286);
  ctx.stroke();
  artEllipse(90, 299, 1.3, 1.3, '#f0d59a');
  artRect(53, 285, 14, 12, '#f1e5cf');
  artRect(54.5, 286.5, 11, 9, '#4e6e80');
  artRect(59.5, 286.5, 1, 9, '#f1e5cf');
  // Watering can and pots
  artRound(101, 303, 10, 9, 2, '#8fa9b8');
  catPoly([111, 307, 117, 301, 117.5, 303, 111, 310], '#8fa9b8');
  artRound(50, 305, 8, 7, 1.5, '#c0673f');
  artEllipse(54, 303, 4, 3, '#5b9a4b');
}

function drawCatio() {
  artShadow(421, 264, 38, 5, 0.3);
  artRect(384, 216, 72, 48, 'rgba(90,70,50,0.45)');
  artRect(384, 250, 72, 14, '#b58a5e');
  // Climbing shelves, hammock and a very good cushion
  artRound(390, 234, 18, 4, 1.5, '#a57b53');
  artRound(430, 228, 20, 4, 1.5, '#a57b53');
  artRect(397, 238, 3, 14, '#c9b48a');
  ctx.strokeStyle = '#d98c8c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(430, 244); ctx.quadraticCurveTo(440, 252, 451, 244);
  ctx.stroke();
  artEllipse(414, 256, 9, 4, '#7d6bb5');
  artEllipse(414, 255, 6, 2.4, '#a99ad6');
  // Mesh, then the frame in front
  ctx.strokeStyle = 'rgba(240,240,235,0.28)';
  ctx.lineWidth = 0.5;
  ctx.beginPath();
  for (let m = 388; m < 456; m += 4) { ctx.moveTo(m, 216); ctx.lineTo(m, 264); }
  for (let n = 220; n < 264; n += 4) { ctx.moveTo(384, n); ctx.lineTo(456, n); }
  ctx.stroke();
  [384, 407, 430, 453].forEach(function (px) {
    artRect(px, 212, 3, 52, '#e9ddc6');
    artRect(px + 2, 212, 1, 52, '#bfb19a');
  });
  artRect(382, 210, 76, 4, '#f5ecdc');
  artRect(382, 213, 76, 1, '#bfb19a');
  artRect(384, 261, 72, 3, '#e9ddc6');
  // Cat flap in the door panel
  artRound(414, 251, 11, 10, 4, '#7a5234');
  artRound(415.5, 252.5, 8, 8, 3, '#31231c');
}

function drawOutdoorObjects(floorId) {
  if (floorId === FLOOR_IDS.OUTSIDE) drawFrontYard();
  else drawBackyard();
}

// ======================== AMBIENT LIFE (per frame) ========================

const OUTDOOR_WINDOWS = {
  outside: [[112, 42, 21, 22], [146, 42, 21, 22], [300, 42, 21, 22], [340, 42, 21, 22]],
  garden: [[40, 34, 26, 20], [100, 34, 26, 20], [160, 34, 26, 20], [284, 34, 26, 20], [344, 34, 26, 20], [404, 34, 26, 20]]
};

function drawOutdoorLife(floorId) {
  const windows = OUTDOOR_WINDOWS[floorId];
  if (!windows) return;
  const daypart = getDaypart();
  const dusk = daypart === 'evening' || daypart === 'night';
  if (dusk) {
    const glow = daypart === 'night' ? 0.55 : 0.3;
    windows.forEach(function (w) { artRect(w[0] + 1, w[1], w[2] - 2, w[3], 'rgba(255,206,110,' + glow + ')'); });
  }
  if (floorId === FLOOR_IDS.GARDEN) {
    drawStringLights(dusk);
    if (gameState.flags.catnip_solved) drawSquirrel(206, 282);
  }
  const effects = document.getElementById('particle-effects');
  if (effects && !effects.checked) return;
  for (let i = 0; i < (dusk ? 14 : 4); i++) {
    const t = animTimer * (dusk ? 0.006 : 0.011) + i * 41.7;
    const x = 240 + Math.sin(t * 0.7 + i) * 190 + Math.sin(t * 2.3) * 18;
    const y = 200 + Math.cos(t * 0.5 + i * 2.1) * 84 + Math.sin(t * 3.1) * 9;
    if (dusk) {
      const a = Math.max(0, Math.sin(t * 7 + i * 3));
      artEllipse(x, y, 4, 4, 'rgba(214,255,130,' + a * 0.16 + ')');
      artEllipse(x, y, 1.1, 1.1, 'rgba(236,255,170,' + a * 0.95 + ')');
    } else {
      drawButterfly(x, y, ['#f4a63c', '#f7f3e4', '#8fb6ee', '#f2a0c0'][i], i);
    }
  }
}

function drawButterfly(x, y, color, i) {
  const flap = 0.35 + Math.abs(Math.sin(animTimer * 0.28 + i)) * 0.75;
  artEllipse(x, y + 9, 2, 0.8, 'rgba(20,40,20,0.18)');
  [-1, 1].forEach(function (d) {
    artEllipse(x + d * 1.7 * flap, y - 0.8, 1.8 * flap, 1.9, color);
    artEllipse(x + d * 1.3 * flap, y + 1.1, 1.3 * flap, 1.3, shade(color, -0.15));
  });
  artRect(x - 0.35, y - 1.8, 0.7, 3.6, '#3a2a24');
}

function drawStringLights(lit) {
  const y0 = 74, sag = 9;
  ctx.strokeStyle = 'rgba(40,28,20,0.8)';
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  // One string either side of the sliding door
  [125, 270].forEach(function (sx) {
    ctx.moveTo(sx, y0);
    ctx.quadraticCurveTo(sx + 42.5, y0 + sag * 2, sx + 85, y0);
  });
  ctx.stroke();
  for (let i = 0; i < 14; i++) {
    const t = (i % 7 + 0.5) / 7;
    const x = (i < 7 ? 125 : 270) + t * 85;
    const y = y0 + 4 * sag * t * (1 - t) + 2;
    const colour = ['255,214,120', '255,150,120', '150,215,255', '190,240,150'][i % 4];
    if (lit) artEllipse(x, y, 6, 6, 'rgba(' + colour + ',' + (0.2 + Math.sin(animTimer * 0.05 + i * 2) * 0.07) + ')');
    artEllipse(x, y, 1.5, 1.9, 'rgba(' + colour + ',' + (lit ? 1 : 0.75) + ')');
  }
}

// The tenant of the garden gnome, peeking out once the case is solved.
function drawSquirrel(x, y) {
  const peek = Math.min(1, Math.max(0, Math.sin(animTimer * 0.012) * 2 + 0.8));
  ctx.save();
  ctx.translate(x + 9, y + 4 - peek);
  artEllipse(0, 4, 5, 1.6, 'rgba(20,30,10,0.25)');
  ctx.strokeStyle = '#a9542c';
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(3, 2); ctx.quadraticCurveTo(8, 1, 6, -5); ctx.quadraticCurveTo(5, -8, 8, -8);
  ctx.stroke();
  artEllipse(0.5, 0.8, 3, 3.3, '#b9632f');
  artEllipse(-0.6, 1.4, 1.5, 2.2, '#f3dcc0');
  artEllipse(-1, -3.4, 2.5, 2.2, '#b9632f');
  artEllipse(0.2, -5.7, 0.8, 1.2, '#b9632f');
  artEllipse(-1.9, -3.7, 0.55, 0.6, '#1d1512');
  artEllipse(-3.3, -3, 0.4, 0.4, '#1d1512');
  artEllipse(-2.4, 0.3, 1.1, 1.2, '#8a5a2c');
  ctx.restore();
}

// ======================== PROPS ========================

// Panelled door with a small window; used from both sides of the front wall.
function drawFrontDoorProp(x, y, locked) {
  artRect(x, y - 6, 24, 30, '#f5ecdc');
  artRect(x + 3, y - 3, 18, 27, '#356a63');
  artRect(x + 3, y - 3, 18, 1, '#5b958c');
  artRound(x + 6, y, 12, 7, 2, '#a9c8d6');
  artRect(x + 11.5, y, 1, 7, '#356a63');
  artRect(x + 6, y + 10, 5, 10, '#2a564f');
  artRect(x + 13, y + 10, 5, 10, '#2a564f');
  artEllipse(x + 18.6, y + 13, 1.3, 1.3, '#f0d59a');
  if (!locked) return;
  // Keypad, blinking red until the riddle is solved
  artRound(x + 24.5, y + 4, 5, 9, 1, '#3a3a42');
  for (let k = 0; k < 6; k++) artPx(x + 25.5 + (k % 2) * 2, y + 7 + Math.floor(k / 2) * 2, '#d8d4cc');
  artEllipse(x + 27, y + 5.5, 0.9, 0.9, animTimer % 60 < 30 ? '#ff5a4d' : '#7c2a26');
}

function drawSlidingDoorProp(x, y) {
  artRect(x - 8, y - 12, 40, 36, '#f5ecdc');
  const glass = ctx.createLinearGradient(0, y - 10, 0, y + 24);
  glass.addColorStop(0, '#7fa3b6');
  glass.addColorStop(1, '#c6dde2');
  ctx.fillStyle = glass;
  ctx.fillRect(x - 6, y - 10, 36, 32);
  artRect(x + 11, y - 10, 2, 32, '#f5ecdc');
  catPoly([x - 3, y + 20, x + 5, y - 10, x + 8, y - 10, x, y + 20], 'rgba(255,255,255,0.25)');
  artRect(x + 14, y + 3, 1.5, 7, '#6b5a48');
  // Three cat bowls waiting just inside
  [0, 8, 16].forEach(function (d, i) { artEllipse(x - 1 + d + (i > 1 ? 2 : 0), y + 19, 2.6, 1.3, ['#e8a0c0', '#8fb6ee', '#f0d59a'][i]); });
}

Object.assign(ART.props, {
  // ---------- Front yard ----------
  front_door: function (x, y) { drawFrontDoorProp(x, y, !gameState.flags.front_door_unlocked); },
  house_front_door: function (x, y) {
    // Seen from inside, in the bottom wall
    drawFrontDoorProp(x, y, false);
    artRound(x + 1, y - 15, 22, 8, 2, '#8a6f50');
    artRound(x + 3, y - 13.5, 18, 5, 1.5, '#a98b67');
  },
  riddle_board: function (x, y) {
    artShadow(x + 12, y + 20, 8, 2, 0.25);
    artRect(x + 6, y + 10, 2, 11, '#7a5236');
    artRect(x + 16, y + 10, 2, 11, '#7a5236');
    artRound(x + 2, y + 0, 20, 13, 2, '#6b4526');
    artRound(x + 3.5, y + 1.5, 17, 10, 1.5, '#f1e0b8');
    [[4, 12], [6.3, 10], [8.6, 7]].forEach(function (l) { artRect(x + 6, y + l[0] - 0.4, l[1], 0.8, '#8a6a48'); });
    // Paw print seal
    artEllipse(x + 17, y + 9, 1.2, 1, '#c0504d');
    [-1.3, 0, 1.3].forEach(function (d) { artEllipse(x + 17 + d, y + 7.4 + Math.abs(d) * 0.3, 0.5, 0.5, '#c0504d'); });
  },
  welcome_mat: function (x, y) {
    artRound(x + 1, y + 7, 22, 13, 2, '#7a5a3c');
    artRound(x + 2.5, y + 8.5, 19, 10, 1.5, '#b08d62');
    // A cat's face, woven in
    artEllipse(x + 12, y + 14, 3.6, 3, '#4a3728');
    catPoly([x + 8.6, y + 13.4, x + 8.8, y + 9.6, x + 11.4, y + 11.6], '#4a3728');
    catPoly([x + 15.4, y + 13.4, x + 15.2, y + 9.6, x + 12.6, y + 11.6], '#4a3728');
    artRect(x + 10.3, y + 13, 1, 1.3, '#f1e0b8');
    artRect(x + 12.8, y + 13, 1, 1.3, '#f1e0b8');
  },
  porch_light: function (x, y) {
    const on = getDaypart() !== 'day';
    artRect(x + 11, y + 4, 2, 17, '#3f3b40');
    artEllipse(x + 12, y + 21, 5, 1.8, '#3f3b40');
    if (on) artEllipse(x + 12, y + 1, 10, 10, 'rgba(255,220,130,0.25)');
    artRound(x + 8, y - 4, 8, 9, 2, '#3f3b40');
    artRound(x + 9.5, y - 2.5, 5, 6, 1, on ? '#ffe6a0' : '#d9d2c0');
  },
  flower_bed: function (x, y) {
    artShadow(x + 12, y + 20, 11, 3, 0.25);
    artRound(x + 1, y + 10, 22, 11, 4, '#8e8371');
    artRound(x + 2.5, y + 11, 19, 8, 3, '#5a3d29');
    const sway = Math.sin(animTimer * 0.035 + x) * 0.7;
    [[5, 6, '#f2679a'], [10, 3, '#ffd25a'], [15, 5, '#a98be8'], [19, 8, '#ff8a5c'], [8, 10, '#ffffff'], [16, 11, '#f2679a']].forEach(function (f) {
      ctx.strokeStyle = '#4f8f45';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(x + f[0], y + 15); ctx.lineTo(x + f[0] + sway, y + f[1]);
      ctx.stroke();
      artEllipse(x + f[0] + 1.3, y + 13, 1.8, 0.9, '#5fa04a');
      drawBloom(x + f[0] + sway, y + f[1], 1.5, f[2]);
    });
  },
  mailbox: function (x, y) {
    artShadow(x + 12, y + 22, 5, 1.8, 0.28);
    artRect(x + 10.5, y + 9, 3, 13, '#7a5236');
    artRound(x + 4, y + 0, 16, 10, 4, '#3d6f8e');
    artRect(x + 4, y + 5, 16, 5, '#3d6f8e');
    artRect(x + 6, y + 1.3, 12, 1, 'rgba(255,255,255,0.35)');
    artRound(x + 4.5, y + 2, 6, 7.5, 2.5, '#2c556f');
    artRect(x + 17, y - 3, 1.2, 6, '#d9483b');
    artRect(x + 17, y - 3, 4, 2.6, '#d9483b');
  },

  // ---------- Garden ----------
  garden_house_door: drawSlidingDoorProp,
  patio_table: function (x, y) {
    artShadow(x + 12, y + 20, 12, 3, 0.28);
    [[-4, 10], [20, 10]].forEach(function (c) {
      artRound(x + c[0], y + c[1], 8, 9, 2, '#7a5236');
      artRound(x + c[0] + 1, y + c[1], 6, 6, 1.5, '#e9ddc6');
    });
    artRect(x + 11, y + 11, 2, 9, '#5a5f66');
    artEllipse(x + 12, y + 11, 10, 6, '#8a9199');
    artEllipse(x + 12, y + 10, 10, 5.6, '#dfe6e6');
    artEllipse(x + 9, y + 8.6, 4, 1.4, 'rgba(255,255,255,0.7)');
    artRound(x + 14, y + 6, 4, 4.5, 1, '#c0673f');
    artEllipse(x + 16, y + 6.3, 1.8, 0.7, '#4a2c1c');
    artRound(x + 8, y + 5, 4, 5.5, 1.5, 'rgba(255,214,120,0.9)');
    artRect(x + 9.5, y + 6.5, 1, 2.5, '#ff9a3c');
  },
  garden_bench: function (x, y) {
    artShadow(x + 12, y + 20, 13, 2.6, 0.28);
    artRect(x + 1, y + 12, 2, 8, '#5a3c26');
    artRect(x + 21, y + 12, 2, 8, '#5a3c26');
    [1, 5, 11].forEach(function (b, i) {
      artRound(x - 1, y + b, 26, i === 2 ? 5 : 3, 1, '#a57b53');
      artRect(x, y + b, 24, 1, '#c99d70');
    });
    artRound(x + 14, y + 4, 8, 7, 2, '#c66a7e');
  },
  compost_bin: function (x, y) {
    artShadow(x + 12, y + 21, 10, 2.5, 0.28);
    artRect(x + 3, y + 3, 18, 18, '#4f7a4a');
    for (let s = 0; s < 4; s++) {
      artRect(x + 3, y + 7 + s * 4, 18, 1, 'rgba(0,0,0,0.3)');
      artRect(x + 3, y + 8 + s * 4, 18, 1, 'rgba(255,255,255,0.12)');
    }
    artRound(x + 1.5, y + 0, 21, 5, 2, '#3a5f38');
    artEllipse(x + 8, y - 0.5, 3, 1.4, '#c98a45');
    artEllipse(x + 15, y - 0.2, 2.4, 1.2, '#7fb24f');
    if (gameState.flags.catnip_started && !gameState.flags.catnip_solved) {
      // Small muddy prints across the lid
      [[6, 2], [11, 3], [16, 2]].forEach(function (p) { artEllipse(x + p[0], y + p[1], 1, 0.8, '#5a3d29'); });
    }
  },
  bird_feeder: function (x, y) {
    artShadow(x + 12, y + 22, 5, 1.8, 0.28);
    artRect(x + 11, y + 4, 2, 18, '#7a5236');
    artRect(x + 5, y + 4, 14, 2, '#a57b53');
    artRect(x + 7, y - 3, 10, 7, 'rgba(210,230,235,0.7)');
    artRect(x + 7, y + 0, 10, 4, '#d9a95a');
    catPoly([x + 3, y - 3, x + 12, y - 10, x + 21, y - 3], '#b94f4d');
    catPoly([x + 5, y - 3.6, x + 12, y - 9, x + 12, y - 7.6, x + 8, y - 3.6], 'rgba(255,255,255,0.25)');
    // A chickadee drops by now and then
    if (animTimer % 900 < 620) {
      const peck = animTimer % 60 < 14 ? 1 : 0;
      artEllipse(x + 17.5, y + 1.6 + peck * 0.4, 2.3, 1.9, '#9a948a');
      artEllipse(x + 15.9, y + 0 + peck, 1.5, 1.4, '#2a262b');
      artEllipse(x + 15.6, y + 0.5 + peck, 0.7, 0.5, '#ffffff');
      artRect(x + 19, y + 1, 2.6, 1, '#6b655d');
    }
  },
  bird_bath: function (x, y) {
    artShadow(x + 12, y + 21, 8, 2.4, 0.28);
    artEllipse(x + 12, y + 20, 6, 2.2, '#9b948a');
    artRect(x + 10, y + 10, 4, 10, '#bab2a6');
    artEllipse(x + 12, y + 9, 10.5, 5, '#9b948a');
    artEllipse(x + 12, y + 7.8, 10.5, 4.8, '#d3ccc0');
    artEllipse(x + 12, y + 7.8, 8.4, 3.5, '#6fb0cc');
    const ring = (animTimer % 120) / 120;
    ctx.strokeStyle = 'rgba(255,255,255,' + (0.7 - ring * 0.7) + ')';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.ellipse(x + 13, y + 8, 1 + ring * 6, 0.5 + ring * 2.4, 0, 0, Math.PI * 2);
    ctx.stroke();
  },
  garden_gnome: function (x, y) {
    artShadow(x + 12, y + 21, 6, 2, 0.28);
    artRound(x + 7, y + 17, 4.5, 4, 1.5, '#4a3226');
    artRound(x + 12.5, y + 17, 4.5, 4, 1.5, '#4a3226');
    artRound(x + 6.5, y + 9, 11, 9.5, 3, '#4773a8');
    artRect(x + 6.5, y + 14, 11, 1.6, '#6b4526');
    artRect(x + 11, y + 13.8, 2, 2, '#f0d59a');
    artEllipse(x + 12, y + 7, 4, 3.4, '#f0c6a4');
    catPoly([x + 7.6, y + 7.6, x + 16.4, y + 7.6, x + 14.5, y + 12.4, x + 12, y + 14.4, x + 9.5, y + 12.4], '#f7f3ea');
    artEllipse(x + 12, y + 7.9, 1.2, 1, '#e39a82');
    artEllipse(x + 10.3, y + 6.3, 0.55, 0.6, '#2a1d16');
    artEllipse(x + 13.7, y + 6.3, 0.55, 0.6, '#2a1d16');
    catPoly([x + 6.6, y + 5.4, x + 17.4, y + 5.4, x + 13.6, y - 2, x + 10.6, y - 7], '#c8403c');
    artRound(x + 6.4, y + 4.2, 11.2, 2, 1, '#a8302e');
  },
  vegetable_patch: function (x, y) {
    // The catnip row: nibbled short, then thriving once the thief is found
    const healthy = !gameState.flags.game_complete || gameState.flags.catnip_solved;
    for (let i = 0; i < 4; i++) {
      const cx = x - 15 + i * 9, h = healthy || i === 3 ? 11 : 4;
      const sway = Math.sin(animTimer * 0.04 + i) * 0.6;
      ctx.strokeStyle = '#4f8f45';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(cx, y + 19); ctx.lineTo(cx + sway, y + 19 - h);
      ctx.stroke();
      for (let l = 3; l <= h; l += 3) {
        artEllipse(cx - 2 + sway * l / h, y + 19 - l, 2, 1.1, '#86bb7c');
        artEllipse(cx + 2 + sway * l / h, y + 18 - l, 2, 1.1, '#72aa69');
      }
      if (h > 5) artEllipse(cx + sway, y + 18 - h, 1.2, 1.9, '#b39ae0');
    }
  },
  // These two are painted whole in the static pass
  catio: function () {},
  garden_shed: function () {}
});
