/*
 * game-main.js — Marice & Cats: The Great Treat Heist — UI and entry
 * Numpad, title screen, ending, init. Depends on game-engine.js.
 */

// ======================== NUMPAD ========================

let numpadCallback = null;

function showNumpad(onSubmit) {
  resetGameInput();
  numpadCallback = onSubmit;
  const input = document.getElementById('numpad-input');
  input.value = '';
  document.getElementById('numpad-error').textContent = '';
  document.getElementById('numpad-overlay').classList.add('active');
  syncScreenAccessibility();
}

function hideNumpad() {
  resetGameInput();
  document.getElementById('numpad-overlay').classList.remove('active');
  numpadCallback = null;
  document.getElementById('numpad-input').value = '';
  syncScreenAccessibility();
}

function numpadSubmit() {
  const code = document.getElementById('numpad-input').value.trim();
  if (code.length < 4) {
    document.getElementById('numpad-error').textContent = 'Enter all 4 digits.';
    return;
  }
  const cb = numpadCallback;
  hideNumpad();
  if (cb) {
    cb(code);
  }
}

function setupNumpad() {
  const overlay = document.getElementById('numpad-overlay');
  const input = document.getElementById('numpad-input');

  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) hideNumpad();
  });

  input.addEventListener('input', function () {
    input.value = input.value.replace(/[^0-9]/g, '');
    document.getElementById('numpad-error').textContent = '';
    if (input.value.length > 0) {
      playSfx('numpad_beep');
    }
    if (input.value.length === 4) {
      numpadSubmit();
    }
  });

  input.addEventListener('keydown', function (e) {
    if (e.code === 'Enter') {
      e.preventDefault();
      numpadSubmit();
    } else if (e.code === 'Escape') {
      e.preventDefault();
      hideNumpad();
    }
  });

  document.getElementById('numpad-btn-enter').addEventListener('click', numpadSubmit);
  document.getElementById('numpad-btn-cancel').addEventListener('click', hideNumpad);
}

// ======================== TITLE SCREEN ========================

function hasSavedGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    return !!raw && raw.trim().length > 0;
  } catch (e) {
    return false;
  }
}

let saveRecoveryRequest = null;

function refreshSaveRecovery() {
  const option = getSaveRecoveryOption();
  document.getElementById('btn-recover-save').style.display = option ? 'inline-block' : 'none';
  return option;
}

function requestSaveRecovery() {
  if (newCaseRequest || saveRecoveryRequest || document.getElementById('title-screen').style.display === 'none') return;
  saveRecoveryRequest = refreshSaveRecovery();
  if (!saveRecoveryRequest) {
    showTitleScreen();
    focusActivePanel();
    document.getElementById('save-load-error').textContent = 'No usable previous save is available.';
    return;
  }
  document.getElementById('save-recovery-overlay').classList.add('active');
  syncScreenAccessibility();
}

function cancelSaveRecovery() {
  if (!saveRecoveryRequest) return;
  saveRecoveryRequest = null;
  document.getElementById('save-recovery-overlay').classList.remove('active');
  syncScreenAccessibility();
  document.getElementById('btn-recover-save').focus({ preventScroll: true });
}

function confirmSaveRecovery() {
  if (!saveRecoveryRequest) return;
  const option = saveRecoveryRequest;
  cancelSaveRecovery();
  if (!recoverSavedGame(option)) {
    showTitleScreen();
    focusActivePanel();
    document.getElementById('save-load-error').textContent = lastLoadError;
    return;
  }
  continueGame();
}

// Only the explicit confirmation action may replace an existing case.
let newCaseRequest = null;

function requestNewCase(source) {
  if (newCaseRequest || saveRecoveryRequest) return;
  const fromEnding = source === 'ending';
  if (fromEnding ? !document.getElementById('ending-overlay').classList.contains('active')
    : document.getElementById('title-screen').style.display === 'none') return;
  let needsConfirmation = fromEnding;
  try {
    // Even an unreadable save should not be discarded without a choice.
    needsConfirmation = needsConfirmation || !!localStorage.getItem(SAVE_KEY) ||
      !!localStorage.getItem(SAVE_BACKUP_KEY) || !!localStorage.getItem(SAVE_REJECTED_KEY);
  } catch (e) {
    needsConfirmation = true;
  }
  if (!needsConfirmation) {
    startNewGame();
    return;
  }
  newCaseRequest = source;
  resetGameInput();
  document.getElementById('new-case-overlay').classList.add('active');
  syncScreenAccessibility();
}

function cancelNewCase() {
  if (!newCaseRequest) return;
  const opener = newCaseRequest === 'ending' ? 'btn-restart' : 'btn-new-game';
  newCaseRequest = null;
  document.getElementById('new-case-overlay').classList.remove('active');
  syncScreenAccessibility();
  document.getElementById(opener).focus({ preventScroll: true });
}

function confirmNewCase() {
  if (!newCaseRequest || !document.getElementById('new-case-overlay').classList.contains('active')) return;
  newCaseRequest = null;
  document.getElementById('new-case-overlay').classList.remove('active');
  startNewGame();
}

function showTitleScreen() {
  saveRecoveryRequest = null;
  document.getElementById('save-recovery-overlay').classList.remove('active');
  document.getElementById('save-load-error').textContent = '';
  newCaseRequest = null;
  document.getElementById('new-case-overlay').classList.remove('active');
  resetFrameClock();
  cancelFloorTransition();
  resetGameInput();
  gameSessionActive = false;
  newGameSession++;
  pendingIntroSession = null;
  if (saveDebounceTimer) clearTimeout(saveDebounceTimer);
  document.getElementById('title-screen').style.display = 'flex';
  // Re-evaluate whether a save exists without mutating the live game state.
  var continueBtn = document.getElementById('btn-continue');
  if (continueBtn) {
    const saved = hasSavedGame();
    const recovery = refreshSaveRecovery();
    continueBtn.style.display = saved ? 'inline-block' : 'none';
    const newButton = document.getElementById('btn-new-game');
    newButton.classList.toggle('secondary', saved || !!recovery);
    newButton.textContent = saved || recovery ? 'Start New Case' : 'Begin the Investigation';
    PANEL_INITIAL_FOCUS['title-screen'] = saved ? 'btn-continue' : recovery ? 'btn-recover-save' : 'btn-new-game';
  }
  syncScreenAccessibility();
}

function hideTitleScreen() {
  document.getElementById('save-load-error').textContent = '';
  resetFrameClock();
  document.getElementById('title-screen').style.display = 'none';
  syncScreenAccessibility();
}

function startNewGame() {
  if (!clearSave()) {
    syncScreenAccessibility();
    document.getElementById('save-load-error').textContent = 'Could not start a new case. Check browser storage and try again.';
    showToast('Could not replace the saved case; check browser storage.');
    return false;
  }
  saveRecoveryRequest = null;
  document.getElementById('save-recovery-overlay').classList.remove('active');
  hideEnding();
  newCaseRequest = null;
  document.getElementById('new-case-overlay').classList.remove('active');
  cancelFloorTransition();
  gameSessionActive = false;
  pendingIntroSession = null;
  if (saveDebounceTimer) clearTimeout(saveDebounceTimer);
  resetGameInput();
  gamePaused = false;
  document.getElementById('pause-overlay').classList.remove('active');
  initAudio();
  markPlayerActivity();
  // Reset transient runtime state so restart/new game is always clean.
  moveCount = 0;
  dialogueActive = false;
  dialogueQueue = [];
  gameState.moving = false;
  gameState.moveProgress = 0;
  gameState.moveFrom = null;
  gameState.moveTo = null;
  Object.keys(keysDown).forEach(function (key) { keysDown[key] = false; });
  hideNumpad();
  hideDialogue();
  document.getElementById('quest-panel').classList.remove('active');
  document.getElementById('settings-panel').classList.remove('active');

  freeRoam = false;
  gameState.currentFloor = FLOOR_IDS.OUTSIDE;
  gameState.player = { row: outsideStart.row, col: outsideStart.col, facing: 'down' };
  gameState.inventory = [];
  gameState.flags = freshFlags();
  trailReset();
  objectivePing = null;
  objectivePingUntil = 0;
  particles.length = 0;
  renderInventory();
  playTimeOffsetMs = 0;
  gameStartTime = Date.now();
  updateFloorLabel();
  updateQuestCounter();
  updateQuestList();
  hideTitleScreen();
  gameSessionActive = true;
  startMusic(FLOOR_IDS.OUTSIDE);
  startAmbient(FLOOR_IDS.OUTSIDE);

  // Show controls hint
  var hint = document.getElementById('controls-hint');
  if (hint) hint.classList.remove('hidden');

  // Prologue title card, then the intro once it has had a moment to land
  showChapterCard('prologue');
  var session = ++newGameSession;
  setTimeout(function () {
    // Skip if the player already quit or restarted in the meantime
    if (session !== newGameSession || !isGamePlayActive()) return;
    pendingIntroSession = session;
  }, 2600);
}

var newGameSession = 0;
var pendingIntroSession = null;

// Hide controls hint after first few movements
var moveCount = 0;
function checkHideControlsHint() {
  moveCount++;
  if (moveCount === 5) {
    var hint = document.getElementById('controls-hint');
    if (hint) hint.classList.add('hidden');
  }
}

function continueGame() {
  if (newCaseRequest || saveRecoveryRequest) return;
  if (!loadGame()) {
    document.getElementById('save-load-error').textContent = lastLoadError;
    refreshSaveRecovery();
    return;
  }

  resetGameInput();
  gamePaused = false;
  pendingIntroSession = null;
  ['pause-overlay', 'quest-panel', 'settings-panel'].forEach(function (id) {
    document.getElementById(id).classList.remove('active');
  });
  gameSessionActive = true;
  initAudio();
  markPlayerActivity();
  gameStartTime = Date.now();
  // A finished save drops you into free-roam with the whole cat parade.
  freeRoam = !!gameState.flags.game_complete;
  trailReset();
  renderInventory();
  updateFloorLabel();
  updateQuestCounter();
  updateQuestList();
  hideTitleScreen();
  startMusic(gameState.currentFloor);
  startAmbient(gameState.currentFloor);

  // Hide controls hint for returning players
  var hint = document.getElementById('controls-hint');
  if (hint) hint.classList.add('hidden');

  // Persist any repaired legacy rewards before resuming an interrupted ending.
  saveGameImmediate();
  resumePendingEnding();
}

// ======================== ENDING SCREEN ========================

function showEnding() {
  cancelFloorTransition();
  resetGameInput();
  // Populate stats (total play time across sessions, not just this one)
  var elapsed = Math.floor(getTotalPlayTimeMs() / 1000);
  if (elapsed > 0) {
    var mins = Math.floor(elapsed / 60);
    var secs = elapsed % 60;
    var timeEl = document.getElementById('stat-time');
    if (timeEl) timeEl.textContent = '⏱ ' + mins + ':' + (secs < 10 ? '0' : '') + secs;
  }
  var verdict = (typeof VERDICTS !== 'undefined') && VERDICTS.find(function (v) { return v.id === gameState.flags.verdict; });
  var lineEl = document.getElementById('ending-line');
  if (lineEl) lineEl.textContent = (verdict || VERDICTS[0]).ending;
  document.getElementById('stat-rank').textContent = '🎖 ' + getDetectiveRank();
  var evidenceEl = document.getElementById('stat-evidence');
  if (evidenceEl) {
    var evCount = Array.isArray(gameState.flags.evidence) ? gameState.flags.evidence.length : 0;
    evidenceEl.textContent = '🔎 Evidence: ' + evCount + '/' + EVIDENCE.length + (evCount === EVIDENCE.length ? ' ✨' : '');
  }
  var toysEl = document.getElementById('stat-toys');
  if (toysEl) {
    var toysCount = gameState.flags.cat_toys_found ? gameState.flags.cat_toys_found.length : 0;
    var toyText = '🐾 Toys: ' + toysCount + '/3';
    if (toysCount === 3) toyText += ' ✨';
    toysEl.textContent = toyText;
  }
  var diaryEl = document.getElementById('stat-diary');
  if (diaryEl) {
    var pagesCount = gameState.flags.diary_pages_found ? gameState.flags.diary_pages_found.length : 0;
    var diaryText = '📖 Diary: ' + pagesCount + '/4';
    if (pagesCount === 4) diaryText += ' ✨';
    diaryEl.textContent = diaryText;
  }
  var petsEl = document.getElementById('stat-pets');
  if (petsEl) petsEl.textContent = '❤ Pets: ' + (gameState.flags.pet_count || 0);
  document.getElementById('ending-overlay').classList.add('active');
  syncScreenAccessibility();
}

function hideEnding() {
  document.getElementById('ending-overlay').classList.remove('active');
  syncScreenAccessibility();
}

function restartGame() {
  hideEnding();
  startNewGame();
}

// ======================== INIT ========================

function init() {
  showTitleScreen();
  setupMobileControls();
  setupNumpad();
  setupIdleHints();
  loadSettings();

  // Title screen buttons
  document.getElementById('btn-new-game').addEventListener('click', function () {
    requestNewCase('title');
  });

  // Always wire Continue: a save can appear after page load (start a case,
  // quit to title) and the button must work then too.
  const continueBtn = document.getElementById('btn-continue');
  continueBtn.addEventListener('click', function () {
    if (!newCaseRequest && document.getElementById('title-screen').style.display !== 'none') continueGame();
  });

  document.getElementById('btn-recover-save').addEventListener('click', requestSaveRecovery);
  document.getElementById('btn-cancel-recovery').addEventListener('click', cancelSaveRecovery);
  document.getElementById('btn-confirm-recovery').addEventListener('click', confirmSaveRecovery);

  document.getElementById('btn-cancel-new-case').addEventListener('click', cancelNewCase);
  document.getElementById('btn-confirm-new-case').addEventListener('click', confirmNewCase);

  // Ending screen restart
  document.getElementById('btn-restart').addEventListener('click', function () {
    requestNewCase('ending');
  });

  // Ending screen — keep playing (free roam with the cat parade)
  var btnKeepPlaying = document.getElementById('btn-keep-playing');
  if (btnKeepPlaying) {
    btnKeepPlaying.addEventListener('click', function () {
      if (newCaseRequest || !document.getElementById('ending-overlay').classList.contains('active')) return;
      resetGameInput();
      hideEnding();
      freeRoam = true;
      markPlayerActivity();
      showToast('Case closed — free roam! Your three convicted felons are trailing behind you, and the backyard sliding door is open! 🐾', 4500);
    });
  }

  // Ending screen — back to title
  var btnEndingTitle = document.getElementById('btn-ending-title');
  if (btnEndingTitle) {
    btnEndingTitle.addEventListener('click', function () {
      if (newCaseRequest || !document.getElementById('ending-overlay').classList.contains('active')) return;
      hideEnding();
      stopMusic();
      stopAmbient();
      showTitleScreen();
    });
  }

  // Dialogue overlay click to advance
  dialogueOverlay.addEventListener('click', function () {
    if (getGameScreen() === 'dialogue') advanceDialogue();
  });

  // Resume AudioContext on any click (e.g. after tab background)
  document.addEventListener('click', function () {
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  });

  // Quest panel toggle
  const questPanel = document.getElementById('quest-panel');
  const btnToggleQuest = document.getElementById('btn-toggle-quest');
  const btnCloseQuest = document.getElementById('btn-close-quest');

  const btnHint = document.getElementById('btn-hint');
  if (btnHint) {
    btnHint.addEventListener('click', function () {
      if (typeof showHintAndPing === 'function') {
        showHintAndPing();
        return;
      }
      const hint = getNextTaskHint();
      showToast(hint ? ('Hint: ' + hint) : 'No hint right now.', hint ? 5000 : 2000);
    });
  }

  document.getElementById('btn-laser').addEventListener('click', function () {
    if (getGameScreen() === 'exploration') toggleLaser();
  });

  btnToggleQuest.addEventListener('click', function () {
    toggleGamePanel('quest-panel');
  });

  btnCloseQuest.addEventListener('click', function () {
    resetGameInput();
    questPanel.classList.remove('active');
    syncScreenAccessibility('btn-toggle-quest');
  });

  // Settings panel toggle
  const settingsPanel = document.getElementById('settings-panel');
  const btnToggleSettings = document.getElementById('btn-toggle-settings');
  const btnCloseSettings = document.getElementById('btn-close-settings');

  btnToggleSettings.addEventListener('click', function () {
    toggleGamePanel('settings-panel');
  });

  btnCloseSettings.addEventListener('click', function () {
    resetGameInput();
    settingsPanel.classList.remove('active');
    syncScreenAccessibility('btn-toggle-settings');
  });

  // Escape closes Quest/Settings panel, or toggles pause
  document.addEventListener('keydown', function (e) {
    if (e.code !== 'Escape' || e.repeat || e.defaultPrevented) return;
    if (saveRecoveryRequest) {
      cancelSaveRecovery();
      e.preventDefault();
      return;
    }
    if (newCaseRequest) {
      cancelNewCase();
      e.preventDefault();
      return;
    }
    if (getGameScreen() === 'inactive' || getGameScreen() === 'hidden' || getGameScreen() === 'transition') return;
    resetGameInput();
    if (document.getElementById('numpad-overlay').classList.contains('active')) {
      hideNumpad();
      e.preventDefault();
      return;
    }
    if (gamePaused) {
      togglePause();
      e.preventDefault();
      return;
    }
    if (dialogueOverlay.classList.contains('active')) return;
    if (questPanel.classList.contains('active')) {
      questPanel.classList.remove('active');
      syncScreenAccessibility('btn-toggle-quest');
      e.preventDefault();
    } else if (settingsPanel.classList.contains('active')) {
      settingsPanel.classList.remove('active');
      syncScreenAccessibility('btn-toggle-settings');
      e.preventDefault();
    } else {
      togglePause();
      e.preventDefault();
    }
  });

  // Pause overlay buttons
  var btnResume = document.getElementById('btn-resume');
  if (btnResume) btnResume.addEventListener('click', function () { togglePause(); });

  var btnQuitTitle = document.getElementById('btn-quit-title');
  if (btnQuitTitle) {
    btnQuitTitle.addEventListener('click', function () {
      if (getGameScreen() !== 'paused') return;
      resetGameInput();
      gamePaused = false;
      document.getElementById('pause-overlay').classList.remove('active');
      saveGameImmediate();
      hideDialogue();
      stopMusic();
      stopAmbient();
      showTitleScreen();
    });
  }

  // Settings volume sliders
  const sfxVolume = document.getElementById('sfx-volume');
  const sfxValue = document.getElementById('sfx-value');
  const musicVolume = document.getElementById('music-volume');
  const musicValue = document.getElementById('music-value');

  sfxVolume.addEventListener('input', function () {
    sfxValue.textContent = this.value + '%';
    updateAudioVolumes();
  });

  musicVolume.addEventListener('input', function () {
    musicValue.textContent = this.value + '%';
    updateAudioVolumes();
  });

  // Dragging a slider fires many inputs but only one change, on release.
  sfxVolume.addEventListener('change', saveSettings);
  musicVolume.addEventListener('change', saveSettings);

  document.getElementById('btn-save-settings').addEventListener('click', function () {
    saveSettings();
    showToast('Settings saved!', 1500);
    settingsPanel.classList.remove('active');
    resetGameInput();
    syncScreenAccessibility('btn-toggle-settings');
  });

  // Live-update toggles — also persist immediately so changes survive a reload
  document.getElementById('follow-camera').addEventListener('change', function () {
    resizeCanvas();
    saveSettings();
  });

  var musicMuteCheckbox = document.getElementById('music-mute');
  if (musicMuteCheckbox) musicMuteCheckbox.addEventListener('change', function () {
    updateAudioVolumes();
    saveSettings();
  });

  var screenShakeCheckbox = document.getElementById('screen-shake');
  if (screenShakeCheckbox) screenShakeCheckbox.addEventListener('change', saveSettings);

  var particleCheckbox = document.getElementById('particle-effects');
  if (particleCheckbox) particleCheckbox.addEventListener('change', saveSettings);

  var typewriterCheckbox = document.getElementById('typewriter-sound');
  if (typewriterCheckbox) typewriterCheckbox.addEventListener('change', saveSettings);

  var instantDialogueCheckbox = document.getElementById('instant-dialogue');
  if (instantDialogueCheckbox) instantDialogueCheckbox.addEventListener('change', saveSettings);

  // Re-measure once the stylesheet and HUD have laid out
  resizeCanvas();
  window.addEventListener('load', resizeCanvas);

  // Start game loop
  requestAnimationFrame(gameLoop);
}

// Wait for DOM
document.addEventListener('DOMContentLoaded', init);
