/*
 * game-play.js — Marice & Cats: The Great Treat Heist — things to do
 *
 *   - Tap-to-walk: tap a spot, a cat or a clue and Marice goes there
 *   - The laser pointer: play with whichever cats are following
 *   - The Catnip Caper: a small second case in the backyard
 *   - The piano, and the detective rank on the ending screen
 *
 * Loaded after game-engine.js, which calls into it from the input handlers,
 * the update step and render().
 */

// ======================== TAP TO WALK ========================

const STEP_DIRS = { up: [-1, 0], down: [1, 0], left: [0, -1], right: [0, 1] };

// Where Marice is headed: { steps: [dir], dir, interact, row, col }.
// dir is the way to turn on arrival, if there is something to face there.
let walkPlan = null;

function cancelWalkPath() {
  walkPlan = null;
}

// Shortest route from Marice to the nearest tile where isGoal(row, col) holds,
// as a list of directions, or null. Stairs are never used as a thoroughfare.
function findWalkPath(isGoal) {
  const floor = getCurrentFloor();
  const start = gameState.moving ? gameState.moveTo : gameState.player;
  const queue = [{ row: start.row, col: start.col, steps: [] }];
  const seen = {};
  seen[start.row + ',' + start.col] = true;
  while (queue.length) {
    const at = queue.shift();
    if (isGoal(at.row, at.col)) return at;
    for (const dir of Object.keys(STEP_DIRS)) {
      const row = at.row + STEP_DIRS[dir][0], col = at.col + STEP_DIRS[dir][1];
      const key = row + ',' + col;
      if (seen[key] || isTileBlocked(floor, row, col) || floor.grid[row][col] === T.STAIRS) continue;
      seen[key] = true;
      queue.push({ row: row, col: col, steps: at.steps.concat(dir) });
    }
  }
  return null;
}

function directionTo(fromRow, fromCol, row, col) {
  return Object.keys(STEP_DIRS).find(function (dir) {
    return fromRow + STEP_DIRS[dir][0] === row && fromCol + STEP_DIRS[dir][1] === col;
  }) || null;
}

// Walk to a tile, or beside it when it holds something solid. Returns false if
// there is no way there.
function walkTo(row, col, beside) {
  const route = findWalkPath(function (r, c) {
    return beside ? directionTo(r, c, row, col) !== null : r === row && c === col;
  });
  if (!route) return false;
  walkPlan = {
    steps: route.steps, row: row, col: col, interact: !!beside,
    dir: beside ? directionTo(route.row, route.col, row, col) : null
  };
  if (!gameState.moving) followWalkPath();
  return true;
}

// Take the next step of the plan. The engine calls this between steps.
function followWalkPath() {
  if (!walkPlan) return;
  const plan = walkPlan;
  if (plan.steps.length) {
    tryMove(plan.steps.shift());
    if (!gameState.moving) cancelWalkPath();
    return;
  }
  cancelWalkPath();
  if (!plan.interact) return;
  gameState.player.facing = plan.dir;
  const floor = getCurrentFloor();
  if (floor.grid[plan.row][plan.col] === T.STAIRS) tryMove(plan.dir);
  else tryInteract();
}

function handleWorldTap(clientX, clientY) {
  const at = clientToWorld(clientX, clientY);
  const row = Math.floor(at.y / TILE_SIZE), col = Math.floor(at.x / TILE_SIZE);
  const floor = getCurrentFloor();
  const tile = gridAt(floor, row, col);
  let target = getInteractableAt(row, col);
  // The far end of a bed or table belongs to the clue beside it.
  if (!target && tile === T.FURNITURE) {
    target = getInteractableAt(row, col + 1) || getInteractableAt(row, col - 1);
  }
  if (target) {
    if (walkTo(target.row, target.col, true)) return;
  } else {
    const cat = gameState.moving ? null : findPettableFollower();
    const p = gameState.player;
    if (cat && (Math.hypot(at.x - cat.x, at.y - cat.y) < TILE_SIZE * 0.75 || (row === p.row && col === p.col))) {
      petNearbyFollower();
      return;
    }
    if (tile === T.STAIRS ? walkTo(row, col, true) : !isTileBlocked(floor, row, col) && walkTo(row, col)) return;
  }
  // Nowhere to go: treat it as a tap on whatever Marice is already facing.
  if (!checkLaundryInteraction()) tryInteract();
}

function drawWalkMarker() {
  if (!walkPlan || walkPlan.interact) return;
  const pulse = (animTimer % 40) / 40;
  ctx.strokeStyle = 'rgba(255,240,200,' + (0.9 - pulse * 0.7) + ')';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse((walkPlan.col + 0.5) * TILE_SIZE, (walkPlan.row + 0.6) * TILE_SIZE, 4 + pulse * 5, 2.5 + pulse * 3, 0, 0, Math.PI * 2);
  ctx.stroke();
}

// ======================== LASER POINTER ========================

// speed: pixels per step. wait: steps of staring before she commits.
// side: which side of the dot she lands on, so they don't pile up.
const LASER_HUNTERS = {
  alice: { side: [-13, -5], speed: 1.7, wait: 24, rest: 46, leap: 9, line: 'Alice is tracking the dot. For research.' },
  olive: { side: [4, 0], speed: 2.5, wait: 4, rest: 22, leap: 11, line: 'Olive has NEVER wanted anything more than this dot.' },
  beatrice: { side: [-2, 12], speed: 1.2, wait: 120, rest: 90, leap: 7, line: 'Beatrice is NOT chasing the dot. She happens to be walking this way.' }
};
const LASER_POUNCE_STEPS = 20;
const LASER_STEER_SPEED = 3;
const LASER_RANGE = TILE_SIZE * 7;

// { x, y, out, cats: { name: { x, y, hop, facing, wait, leap, pounces } } }
// out is false while the cats amble back to their places.
let laser = null;

function isLaserOn() {
  return !!laser && laser.out;
}

function canUseLaser() {
  return gameState.flags.cat_toys_found.includes('laser_pointer') && getFollowers().length > 0;
}

function toggleLaser() {
  if (isLaserOn()) {
    stopLaser();
    return;
  }
  if (!gameState.flags.cat_toys_found.includes('laser_pointer')) {
    showToast('You need a toy for that. Somebody has stashed the laser pointer...', 2500);
    return;
  }
  if (!canUseLaser()) {
    showToast('The laser pointer works better with a cat.', 2200);
    return;
  }
  cancelWalkPath();
  markPlayerActivity();
  const p = getPlayerPixel();
  const cats = laser ? laser.cats : {};
  getFollowers().forEach(function (name, i) {
    const spot = playerTrail[Math.min((i + 1) * FOLLOWER_GAP, playerTrail.length - 1)];
    if (!cats[name]) cats[name] = { x: spot.x, y: spot.y, facing: spot.facing, pounces: 0 };
    Object.assign(cats[name], { hop: 0, leap: 0, wait: LASER_HUNTERS[name].wait });
  });
  laser = { x: p.x + TILE_SIZE / 2, y: p.y + TILE_SIZE / 2, out: true, cats: cats };
  const ahead = STEP_DIRS[gameState.player.facing];
  moveLaserDot(laser.x + ahead[1] * TILE_SIZE * 2.5, laser.y + ahead[0] * TILE_SIZE * 2.5);
  playSfx('interact');
  showToast('Laser out! Steer the dot with the arrows, or point.', 2600);
}

// Put the laser away. The cats walk back, unless the scene is changing.
function stopLaser(immediate) {
  if (!laser) return;
  if (immediate) laser = null;
  else laser.out = false;
}

// Move the dot, stopping the beam at the first wall between it and Marice.
function moveLaserDot(x, y) {
  const floor = getCurrentFloor();
  const p = getPlayerPixel();
  const x0 = p.x + TILE_SIZE / 2, y0 = p.y + TILE_SIZE / 2;
  const reach = Math.min(Math.hypot(x - x0, y - y0), LASER_RANGE);
  const angle = Math.atan2(y - y0, x - x0);
  laser.x = x0;
  laser.y = y0;
  for (let d = 0; d <= reach; d += 2) {
    const nx = x0 + Math.cos(angle) * d, ny = y0 + Math.sin(angle) * d;
    if (gridAt(floor, Math.floor(ny / TILE_SIZE), Math.floor(nx / TILE_SIZE)) === T.WALL) return;
    laser.x = nx;
    laser.y = ny;
  }
}

function aimLaserAt(clientX, clientY) {
  if (!isLaserOn()) return;
  markPlayerActivity();
  const at = clientToWorld(clientX, clientY);
  moveLaserDot(at.x, at.y);
}

// Step a cat towards a point, sliding along walls. Furniture is no obstacle to
// a cat. Returns the distance that was left before the step.
function stepCatTowards(cat, x, y, speed) {
  const floor = getCurrentFloor();
  const dx = x - cat.x, dy = y - cat.y;
  const dist = Math.hypot(dx, dy);
  if (dist < 0.5) return dist;
  const go = Math.min(1, speed / dist);
  const nx = cat.x + dx * go, ny = cat.y + dy * go;
  const open = function (px, py) {
    return gridAt(floor, Math.floor(py / TILE_SIZE), Math.floor(px / TILE_SIZE)) !== T.WALL;
  };
  if (open(nx, cat.y)) cat.x = nx;
  if (open(cat.x, ny)) cat.y = ny;
  cat.facing = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
  return dist;
}

function updateLaser() {
  if (!laser) return;
  if (laser.out) {
    const dx = (keysDown.ArrowRight || keysDown.KeyD ? 1 : 0) - (keysDown.ArrowLeft || keysDown.KeyA ? 1 : 0);
    const dy = (keysDown.ArrowDown || keysDown.KeyS ? 1 : 0) - (keysDown.ArrowUp || keysDown.KeyW ? 1 : 0);
    if (dx || dy) {
      markPlayerActivity();
      moveLaserDot(laser.x + dx * LASER_STEER_SPEED, laser.y + dy * LASER_STEER_SPEED);
    }
    getFollowers().forEach(function (name) {
      if (laser.cats[name]) huntLaser(name, laser.cats[name]);
    });
    return;
  }
  // Heading back to their places behind Marice
  let home = true;
  getFollowers().forEach(function (name, i) {
    const cat = laser.cats[name];
    if (!cat) return;
    cat.hop = 0;
    cat.back = (cat.back || 0) + 1;
    const spot = playerTrail[Math.min((i + 1) * FOLLOWER_GAP, playerTrail.length - 1)];
    // Give up on a cat who is stuck behind a wall after a few seconds.
    if (cat.back < 240 && stepCatTowards(cat, spot.x, spot.y, 2.6) > 3) home = false;
  });
  if (home) laser = null;
}

function huntLaser(name, cat) {
  const style = LASER_HUNTERS[name];
  const x = laser.x + style.side[0], y = laser.y + style.side[1];
  cat.back = 0;
  if (cat.leap > 0) {
    cat.leap--;
    cat.hop = Math.sin((1 - cat.leap / LASER_POUNCE_STEPS) * Math.PI) * style.leap;
    stepCatTowards(cat, x, y, style.speed * 1.2);
    if (cat.leap === 0) landPounce(name, cat, style);
    return;
  }
  cat.hop = 0;
  const away = Math.hypot(x - cat.x, y - cat.y);
  if (cat.wait > 0) {
    cat.wait--;
    return;
  }
  // Creep up, then spring from a short way off.
  if (away < 30) cat.leap = LASER_POUNCE_STEPS;
  else stepCatTowards(cat, x, y, style.speed);
}

function landPounce(name, cat, style) {
  cat.pounces++;
  cat.wait = style.rest;
  spawnParticles(cat.x, cat.y + 8, 3, '#e8d9bd');
  if (cat.pounces === 1) {
    showToast(style.line, 2600);
    playSfx('cat_meow', { name: name, volume: 0.5 });
  } else if (cat.pounces % 5 === 0) {
    spawnTextParticle(cat.x, cat.y - 16, '❤', '#ff1493');
  }
}

// Where a cat is while the laser has her attention, or null.
function getPlayingCat(name) {
  return (laser && laser.cats[name]) || null;
}

function drawLaserDot() {
  if (!isLaserOn()) return;
  const jitter = Math.sin(animTimer * 0.9) * 0.5;
  artEllipse(laser.x + jitter, laser.y, 5.5, 5.5, 'rgba(255,40,50,0.22)');
  artEllipse(laser.x + jitter, laser.y, 2.4, 2.4, '#ff3440');
  artEllipse(laser.x + jitter, laser.y, 1, 1, '#ffd9dc');
}

// The HUD button appears once there is a laser to use and a cat to chase it.
function updateLaserButton() {
  const btn = document.getElementById('btn-laser');
  if (!btn) return;
  const display = canUseLaser() ? '' : 'none';
  if (btn.style.display === display) return;
  btn.style.display = display;
  resizeCanvas();
}

// ======================== PIANO ========================

const PIANO_TUNES = {
  piano: [330, 294, 262, 0, 330, 294, 262],
  piano_cats: [392, 330, 330, 349, 294, 294, 262, 294, 330, 349, 392, 392, 392]
};

function playPiano() {
  const key = getFollowers().length ? 'piano_cats' : 'piano';
  playSfx('piano', PIANO_TUNES[key]);
  startDialogue(key, null, null);
}

// ======================== THE CATNIP CAPER ========================

const CATNIP_SUSPECTS = [
  { label: 'Alice', value: 'alice', portrait: 'alice' },
  { label: 'Olive', value: 'olive', portrait: 'olive' },
  { label: 'Beatrice', value: 'beatrice', portrait: 'beatrice' },
  { label: 'None of my girls. A squirrel.', value: 'squirrel', icon: '🐿️' }
];

// Runs the garden case. Returns true when it handled the interaction.
function handleCatnipCase(obj) {
  const flags = gameState.flags;
  if (gameState.currentFloor !== FLOOR_IDS.GARDEN || !flags.game_complete) return false;
  const patch = obj.type === 'vegetable_patch', gnome = obj.type === 'garden_gnome';

  if (flags.catnip_solved) {
    if (!patch && !gnome) return false;
    startDialogue(patch ? 'catnip_patch_done' : 'catnip_gnome_done', null, null);
    return true;
  }
  if (!flags.catnip_started) {
    if (!patch) return false;
    startDialogue('catnip_start', 'olive', function () {
      flags.catnip_started = true;
      updateQuestList();
      refreshObjective();
      showToast('New case: The Catnip Caper! 🌿', 3000);
      saveGameImmediate();
    });
    return true;
  }
  if (patch) {
    startDialogue('catnip_patch_again', null, null);
    return true;
  }
  if (gnome) {
    if (flags.catnip_clues.length < Object.keys(CATNIP_CLUES).length) startDialogue('catnip_gnome_early', null, null);
    else startDialogue('catnip_gnome_open', null, accuseCatnipThief);
    return true;
  }
  const clue = CATNIP_CLUES[obj.type];
  if (!clue || flags.catnip_clues.includes(obj.type)) return false;
  startDialogueLines(clue.lines, clue.cat, function () {
    flags.catnip_clues.push(obj.type);
    updateQuestList();
    refreshObjective();
    const found = flags.catnip_clues.length, total = Object.keys(CATNIP_CLUES).length;
    showToast('Clue ' + found + '/' + total + ': ' + clue.title + (found === total ? '. Now, about that gnome...' : ''), 3500);
    playSfx('item_pickup');
    saveGameImmediate();
  });
  return true;
}

function accuseCatnipThief() {
  startChoiceDialogue('Marice', 'Muddy paws, a nut, a tuft of red fur. So who has been raiding my catnip?', null, CATNIP_SUSPECTS, function (i) {
    const pick = CATNIP_SUSPECTS[i].value;
    if (pick !== 'squirrel') {
      playSfx('error');
      startDialogueLines(CATNIP_WRONG[pick], pick, accuseCatnipThief, { quiet: true });
      return;
    }
    startDialogue('catnip_solved', 'alice', function () {
      gameState.flags.catnip_solved = true;
      updateQuestList();
      refreshObjective();
      const p = getPlayerPixel();
      spawnParticles(p.x + 12, p.y + 12, 18, '#8fd16a');
      spawnTextParticle(p.x + 12, p.y - 14, '🐿️', '#ffd700');
      playSfx('cat_fed');
      showToast('The Catnip Caper: solved! 🌿✨', 4000);
      saveGameImmediate();
    });
  });
}

function getCatnipHint() {
  const flags = gameState.flags;
  if (!flags.garden_visited || flags.catnip_solved) return null;
  if (!flags.catnip_started) return 'Something has been at the catnip. Take a look at the vegetable patch.';
  const next = nextCatnipClue();
  return next ? CATNIP_CLUES[next].hint : 'All the clues point at one garden ornament. Question the gnome.';
}

function nextCatnipClue() {
  return Object.keys(CATNIP_CLUES).find(function (id) { return !gameState.flags.catnip_clues.includes(id); });
}

function getCatnipTarget() {
  const flags = gameState.flags;
  if (!flags.garden_visited || flags.catnip_solved) return null;
  const type = flags.catnip_started ? nextCatnipClue() || 'garden_gnome' : 'vegetable_patch';
  const obj = findInteractableByType(FLOOR_IDS.GARDEN, type);
  return { floorId: FLOOR_IDS.GARDEN, row: obj.row, col: obj.col, label: obj.label };
}

function updateCatnipQuest() {
  const item = document.getElementById('quest-item-catnip');
  if (!item) return;
  const flags = gameState.flags, total = Object.keys(CATNIP_CLUES).length;
  item.style.display = flags.catnip_started ? '' : 'none';
  const status = item.querySelector('.quest-status');
  status.textContent = flags.catnip_solved ? '✅' : flags.catnip_clues.length + '/' + total;
  status.classList.toggle('complete', flags.catnip_solved);
  status.classList.toggle('pending', !flags.catnip_solved);
}

// ======================== DETECTIVE RANK ========================

const DETECTIVE_RANKS = [
  { score: 14, title: 'Chief Inspector of Treats' },
  { score: 11, title: 'Senior Treat Detective' },
  { score: 7, title: 'Detective, Second Helping' },
  { score: -Infinity, title: 'Rookie with a Good Heart' }
];

// One point for every clue and keepsake, less one per wrong accusation.
function getDetectiveRank() {
  const flags = gameState.flags;
  const score = flags.evidence.length + flags.cat_toys_found.length + flags.diary_pages_found.length - flags.wrong_guesses;
  return DETECTIVE_RANKS.find(function (rank) { return score >= rank.score; }).title;
}
