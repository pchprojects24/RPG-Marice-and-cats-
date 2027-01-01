const test = require('node:test');
const assert = require('node:assert/strict');
const { setup } = require('./game-harness.cjs');
const SAVE_KEY = 'marice_cats_adventure_save';

// A free-roaming game on a floor, with every cat following unless told not to.
function game(floor = 'main', row = 7, col = 9) {
  const g = setup();
  g.run(`
    gameSessionActive = true;
    document.getElementById('title-screen').style.display = 'none';
    Object.assign(gameState.flags, {
      front_door_unlocked: true, basement_unlocked: true, laundry_cleared: true,
      alice_fed: true, olive_fed: true, beatrice_fed: true
    });
    gameState.currentFloor = '${floor}';
    gameState.player = { row: ${row}, col: ${col}, facing: 'down' };
    trailReset();
    function finishScene() {
      let steps = 0;
      while (dialogueActive && !dialogueChoices && steps++ < 100) {
        finishTypewriter();
        advanceDialogue();
      }
      if (dialogueChoices) finishTypewriter();
    }
    function steps(n) { for (let i = 0; i < n; i++) updateStep(); }
    // Tap the middle of a tile, whatever the camera is showing.
    function tapTile(row, col) {
      clientToWorld = () => ({ x: (col + 0.5) * TILE_SIZE, y: (row + 0.5) * TILE_SIZE });
      handleWorldTap(0, 0);
    }
  `);
  return g;
}

function fireTimers(g, ms) {
  for (const [id, timer] of [...g.timers]) {
    if (timer.ms === ms && g.timers.delete(id)) timer.fn();
  }
}

test('every interactable that should be reachable has open floor beside it', () => {
  const g = game();
  const stranded = g.run(`
    Object.keys(FLOORS).flatMap(id => {
      gameState.currentFloor = id;
      gameState.moving = false;
      gameState.player = { row: FLOORS[id].start.row, col: FLOORS[id].start.col, facing: 'down' };
      return FLOORS[id].interactables
        .filter(o => !o.unreachable && !findWalkPath((r, c) => directionTo(r, c, o.row, o.col) !== null))
        .map(o => id + ':' + o.type);
    }).join(',')
  `);
  assert.equal(stranded, '');
});

test('every prop has something to say or something to do', () => {
  const silent = game().run(`
    Object.keys(FLOORS).flatMap(id => FLOORS[id].interactables.map(o => ({ id, o })))
      .filter(({ id, o }) => {
        gameState.currentFloor = id;
        dialogueActive = false; dialogueQueue = [];
        const before = JSON.stringify(gameState.flags);
        const toast = document.getElementById('toast').textContent = '';
        handleInteraction(o);
        const spoke = dialogueActive || floorTransition || document.getElementById('toast').textContent !== toast ||
          document.getElementById('numpad-overlay').classList.contains('active') || JSON.stringify(gameState.flags) !== before;
        return !spoke && !o.unreachable;
      }).map(({ id, o }) => id + ':' + o.type).join(',')
  `.replace('floorTransition ||', "document.getElementById('transition-overlay').classList.contains('active') ||"));
  assert.equal(silent, '');
});

test('the front door leads back outside, and in again', () => {
  const g = game('main', 13, 9);
  g.run("handleInteraction(findInteractableByType('main', 'house_front_door')); finishScene()");
  fireTimers(g, 350);
  fireTimers(g, 400);
  assert.equal(g.run('gameState.currentFloor'), 'outside');
  assert.equal(g.run('isTileBlocked(getCurrentFloor(), gameState.player.row, gameState.player.col)'), false);
  g.run("handleInteraction(findInteractableByType('outside', 'front_door')); finishScene()");
  fireTimers(g, 350);
  assert.equal(g.run('gameState.currentFloor'), 'main');
});

test('tapping open floor walks there, and a key press takes over', () => {
  const g = game();
  g.run('tapTile(11, 8); steps(200)');
  assert.equal(g.run('gameState.player.row + "," + gameState.player.col'), '11,8');
  assert.equal(g.run('walkPlan'), null);
  g.run('tapTile(7, 9); steps(3); cancelWalkPath(); steps(60)');
  assert.notEqual(g.run('gameState.player.row + "," + gameState.player.col'), '7,9');
});

test('tapping an object walks over, faces it and investigates', () => {
  const g = game();
  g.run('tapTile(10, 13); steps(300)');
  assert.equal(g.run('dialogueQueue[0].text'), g.run('DIALOGUE.piano_cats[0].text'));
  const faced = g.run(`
    const d = STEP_DIRS[gameState.player.facing];
    getInteractableAt(gameState.player.row + d[0], gameState.player.col + d[1]).type
  `);
  assert.equal(faced, 'piano');
});

test('tapping somewhere unreachable leaves Marice where she is', () => {
  const g = game();
  g.run('tapTile(0, 0); steps(60)');
  assert.equal(g.run('gameState.player.row + "," + gameState.player.col'), '7,9');
  assert.equal(g.run('walkPlan'), null);
});

test('the laser needs the toy and a cat', () => {
  const g = game();
  g.run('toggleLaser()');
  assert.equal(g.run('isLaserOn()'), false);
  g.run("gameState.flags.cat_toys_found = ['laser_pointer']; gameState.flags.alice_fed = gameState.flags.olive_fed = gameState.flags.beatrice_fed = false; toggleLaser()");
  assert.equal(g.run('isLaserOn()'), false);
});

test('cats chase the laser, stay off the walls, and come back', () => {
  const g = game('main', 11, 10);
  g.run("gameState.flags.cat_toys_found = ['laser_pointer']; toggleLaser(); keysDown.ArrowRight = true; steps(40); keysDown.ArrowRight = false");
  assert.equal(g.run('gameState.player.col'), 10, 'arrows steer the dot, not Marice');
  assert.equal(g.run('laser.x > 11 * TILE_SIZE'), true);
  const strays = g.run(`
    let strays = 0;
    for (let i = 0; i < 500; i++) {
      updateStep();
      for (const c of Object.values(laser.cats)) {
        if (getCurrentFloor().grid[Math.floor(c.y / TILE_SIZE)][Math.floor(c.x / TILE_SIZE)] === T.WALL) strays++;
      }
    }
    strays
  `);
  assert.equal(strays, 0);
  assert.equal(g.run("CAT_ORDER.every(n => laser.cats[n].pounces > 0)"), true);
  assert.equal(g.run("laser.cats.olive.pounces > laser.cats.beatrice.pounces"), true);
  g.run('toggleLaser(); steps(260)');
  assert.equal(g.run('laser'), null);
});

test('changing floors puts the laser away at once', () => {
  const g = game('main', 11, 10);
  g.run("gameState.flags.cat_toys_found = ['laser_pointer']; toggleLaser(); steps(5); changeFloorTo('upstairs', 11, 8, 'down')");
  fireTimers(g, 350);
  assert.equal(g.run('laser'), null);
});

test('Beatrice has an answer for every exhibit, and only good proof moves the case on', () => {
  const g = game();
  const gaps = g.run(`
    DEDUCTION.flatMap((q, i) => EVIDENCE.filter(ev => ev.id !== 'confession')
      .filter(ev => !q.proof.right[ev.id] === !q.proof.wrong[ev.id])
      .map(ev => i + ':' + ev.id)).join(',')
  `);
  assert.equal(gaps, '');
  g.run(`
    gameState.flags.evidence = ['jar', 'testimony'];
    let solved = false;
    runDeduction(() => { solved = true; });
    finishScene();
    const choose = test => pickDialogueChoice(dialogueChoices.options.findIndex(test));
    choose(o => o.portrait === DEDUCTION[0].answer);
    finishScene();
  `);
  assert.equal(g.run('dialogueText.textContent'), g.run('DEDUCTION[0].proof.question'));
  assert.equal(g.run('dialogueChoices.options.length'), 2);
  g.run("choose(o => o.label === EVIDENCE.find(e => e.id === 'jar').title); finishScene()");
  assert.equal(g.run('gameState.flags.wrong_guesses'), 1);
  assert.equal(g.run('dialogueText.textContent'), g.run('DEDUCTION[0].proof.question'), 'asks again');
  g.run("choose(o => o.label === EVIDENCE.find(e => e.id === 'testimony').title); finishScene()");
  assert.equal(g.run('dialogueText.textContent'), g.run('DEDUCTION[1].question'));
  assert.equal(g.run('solved'), false);
});

test('the Catnip Caper can be solved across a reload', () => {
  const g = game('garden', 9, 9);
  g.run(`
    Object.assign(gameState.flags, { game_complete: true, garden_visited: true, verdict: VERDICTS[0].id });
    const look = type => { handleInteraction(findInteractableByType('garden', type)); finishScene(); };
    look('garden_gnome');
  `);
  assert.equal(g.run('gameState.flags.catnip_started'), false);
  g.run("look('vegetable_patch'); look('compost_bin'); look('compost_bin')");
  assert.equal(g.run("gameState.flags.catnip_clues.join(',')"), 'compost_bin');

  const again = game('garden', 9, 9);
  again.storage.set(SAVE_KEY, g.storage.get(SAVE_KEY));
  assert.equal(again.run('loadGame()'), true);
  assert.equal(again.run('getCatnipTarget().label'), again.run("findInteractableByType('garden', 'bird_feeder').label"));
  again.run(`
    const look = type => { handleInteraction(findInteractableByType('garden', type)); finishScene(); };
    look('garden_gnome');
  `);
  assert.equal(again.run('!!dialogueChoices'), false, 'the gnome waits for all three clues');
  again.run("look('bird_feeder'); look('garden_shed'); look('garden_gnome'); pickDialogueChoice(1); finishScene()");
  assert.equal(again.run('gameState.flags.catnip_solved'), false);
  again.run('pickDialogueChoice(3); finishScene()');
  assert.equal(again.run('gameState.flags.catnip_solved'), true);
  assert.equal(again.run('getCatnipTarget()'), null);
  const saved = JSON.parse(again.storage.get(SAVE_KEY));
  assert.equal(saved.flags.catnip_solved, true);
});

test('every cat can be drawn in every pose she uses', () => {
  const g = game();
  g.run(`
    for (const name of CAT_ORDER) {
      for (const pose of ['up', 'down', 'left', 'right', 'pounceLeft', 'pounceRight', 'sit', 'groom', 'loaf', 'sleep']) {
        drawCat(name, 100, 100, { pose, moving: true, turn: 0 });
      }
    }
  `);
});

test('the detective rank rewards clues and docks wrong guesses', () => {
  const g = game();
  const rank = flags => g.run(`Object.assign(gameState.flags, ${JSON.stringify(flags)}); getDetectiveRank()`);
  const all = g.run(`Object.assign(gameState.flags, {
    evidence: EVIDENCE.map(e => e.id), cat_toys_found: ['a', 'b', 'c'], diary_pages_found: ['a', 'b', 'c', 'd']
  }); getDetectiveRank()`);
  assert.equal(all, g.run('DETECTIVE_RANKS[0].title'));
  assert.equal(rank({ wrong_guesses: 2 }), g.run('DETECTIVE_RANKS[1].title'));
  assert.equal(rank({ wrong_guesses: 50 }), g.run('DETECTIVE_RANKS[3].title'));
});

test('nothing in the house is drawn as a plain placeholder box', () => {
  const boxes = game().run(`
    const seen = [];
    SPRITES.genericItem = () => seen.push(gameState.currentFloor);
    for (const id of Object.keys(FLOORS)) {
      gameState.currentFloor = id;
      drawInteractables(FLOORS[id]);
    }
    seen.join(',')
  `);
  assert.equal(boxes, '');
});
