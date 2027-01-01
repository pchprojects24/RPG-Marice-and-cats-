# Marice & Cats — The Great Treat Heist

A cozy Zelda-style 2D top-down **detective adventure**.

**The premise:** Marice was gone for twenty minutes. She came home to a crime scene — the treat jar knocked on its side, empty, a trail of crumbs... and all three cats mysteriously "hiding" in different corners of the house, each acting *very* innocent. Put on your detective coat and crack the case:

- **Alice** — *the Witness.* White, with a black mask over one eye and a smudge down her nose. Saw everything from her cat tree. Bills by the Purrpop.
- **Olive** — *the Muscle.* A big fluffy white girl with a brown tabby cap, a pink nose and a dark bushy tail. Found on the treadmill at the end of the crumb trail. Claims she was "doing zoomies."
- **Beatrice** — *the Mastermind.* A long-haired black cat with enormous whiskers and a huge white bib, currently disguised as a blanket. Will trade a full confession for a Shrimp & Salmon Feast — if you can prove you've cracked the case.

Interrogate the suspects, follow the clues floor by floor, and deliver the only possible verdict: **guilty of being adorable** — sentenced to dinner on time and a lifetime of snuggles.

## How to run

- **Option 1:** Open `index.html` in a modern browser (Chrome, Firefox, Safari, Edge).
- **Option 2:** Serve the folder with a local server (e.g. `npx serve .` or `python -m http.server`) and open the URL in your browser.

## Controls

- **Mouse or touch:** tap or click anywhere to walk there. Tap a clue, a door or a cat and Marice walks over and investigates.
- **Keyboard:** WASD or Arrow keys to move (grid-based). **E** / **Space** / **Enter** to interact, pet a cat, or advance dialogue.
- **Helpful keys:** **H** for hint + objective ping, **Q** for the Case Log, **P** to pause, **L** for the laser pointer once you've found it.
- **Mobile:** Swipe/drag anywhere on the game to move (touch joystick), or use the on-screen D-pad. On small screens the camera follows Marice so everything is big enough to see; **Settings → Follow Camera on Small Screens** turns that off. In landscape the controls move to the side gutters so the game fills the screen height.
- **Choices:** when a question appears, pick with the number keys, the arrow keys + **Enter**, or tap an answer.

## How to crack the case

1. Start outside. The front door code is hidden in the house plaque riddle.
2. Survey the kitchen crime scene, then interview **Alice** the witness on her cat tree. Her consulting fee: **Purrpops** from the kitchen cupboards.
3. Alice's tip leads to the **Basement Key** under the sofa blanket. The trail leads down.
4. Confront **Olive** under the treadmill — caught red-pawed in a pile of crumbs. Interrogation snacks (more Purrpops) make her talk.
5. Olive flips on the mastermind and hands over a **Laundry Basket** — use it to clear the staged laundry avalanche blocking the stairs.
6. Upstairs, follow the trail of long black fur to the mastermind **Beatrice** ("I am a blanket") and bring her a **Shrimp & Salmon Feast** from the kitchen.
7. **Lay out the case:** Beatrice won't confess until you name the lookout, the muscle, and the brains. Then she asks for proof, and you have to present the right exhibit from your Case Log. Wrong guesses earn some sass and another try.
8. Hear the confession (and what they left on your pillow), then **choose the verdict** — each sentence changes the **Case Closed** ending. Hit **Keep Playing** to free-roam with your three convicted felons.

The case unfolds in chapters — *Prologue: Twenty Minutes*, *The Scene of the Crime*, *The Muscle*, *The Blanket*, and an *Epilogue* in the garden.

### Evidence board

Seven pieces of evidence fill the **Case Log** (Q) as you investigate: the tipped treat jar on the kitchen island, the pet cam someone turned to face the wall, the crumb trail to the basement, both suspects' statements, the staged laundry avalanche, and the signed confession. Inspecting the crime scene is optional, but every exhibit you collect is one you can present when Beatrice demands proof.

Every cat you win over **joins you and trails behind Marice** through the whole house. Walk up to one of your followers and press **INTERACT** (or tap) to **pet it** — purrs, hearts, and an affection counter tallied on the ending screen.

Optional side cases:

- Recover the heist crew's **stashed toy loot** — three "confiscated" toys (jingle ball, feather wand, laser pointer) hidden around the house from previous, unprosecuted crimes.
- Find the four pages of **Marice's diary** — one softly glowing page on each floor, each with a bit of backstory about how the girls came home.

- **Play with the laser pointer.** With the laser pointer in hand and a cat in tow, press **L** (or 🔴) and steer the dot. Olive sprints, Alice stalks, and Beatrice is definitely not interested.
- Solve **The Catnip Caper**, a second little mystery waiting in the garden after the ending. One clue per cat, one unexpected culprit.

The ending screen awards a **detective rank** for the evidence, toys and diary pages you found, less a point for every wrong accusation.

The cats have lives of their own: leave Marice standing still and they sit, wash, loaf and nap, each at her own pace.

Each cat also has her own **voice**: Alice's prim meow, Olive's excited double chirp, and Beatrice's low dramatic drawl.

## True-to-life details

- **Real time of day:** the front yard and garden follow your actual clock — cool morning light, bright noon, golden-hour evenings, and deep-blue nights when the porch lights glow and outdoor fixtures switch on. During the day the sun does the work and the fixtures stay off.
- **Wildlife by the clock:** birdsong outside during the day, crickets after dark.
- **Footsteps match the surface:** grass swishes, the porch deck knocks like wood, the walkway and basement click like concrete, and upstairs carpet muffles your steps.
- **Hungry cats call out:** a cat you haven't won over yet meows now and then on your floor (louder when you're close) with a little ♪ over her head — suspects getting impatient for their snack bribes.
- **Pet responsibly:** cats love pets, but pet the same girl too fast and she gets overstimulated — a playful nip and a tail flick, then she needs a moment before purring again.
- **Auto-pause:** switching apps or locking your phone pauses the game and silences audio.

## Deploy to GitHub Pages

1. Push this repo to GitHub.
2. Go to **Settings → Pages**.
3. Set source to the branch that contains these files (e.g. `main`), root `/`.
4. Save. The site will be at `https://<username>.github.io/<repo>/`.

## Required assets

- **Portraits (optional):** 512×512 dialogue portraits in `assets/portraits/`:
  - `marice_portrait_512.png`
  - `alice_portrait_512.webp`
  - `olive_portrait_512.webp`
  - `beatrice_portrait_512.webp`
- **Ending:** The ending screen uses the same portraits shown above.

If portrait files are missing, dialogue still works; the portrait area is hidden.

## Install on your phone

The game ships a web-app manifest, so you can **Add to Home Screen** (Safari share menu on iOS, Chrome menu on Android) and it launches fullscreen like a native app.

## Tech

- Vanilla JavaScript, HTML5 Canvas, CSS. No build step.
- The title painting and Marice's sprite live in `assets/art/`; she falls back to a procedural sprite if the image cannot load.
- `game-cats.js` draws the three cats live on the canvas from their real markings, in every pose: walking, sitting, washing, loafing, sleeping and pouncing.
- `game-outdoors.js` paints the front yard and garden: lawn, paving, trees, the house, butterflies by day, fireflies and lit windows after dark.
- `game-play.js` holds tap-to-walk, the laser pointer, the garden case, the piano and the detective rank.
- `game-art.js` draws the interiors: room-aware floors (oak planks, checker tile, carpet, concrete), painted walls with depth, windows and picture frames, rugs, staircases, furniture and a sprite for every prop, plus story decals like the crumb trail and fur tufts that clear as the case is solved.
- The world renders at 2× resolution so the art stays crisp when scaled to fill the screen.
- Responsive investigation HUD, suspect portraits, redesigned dialogue staging, evidence satchel, and a mobile-specific title composition.
- **Fixed-timestep game loop** (60 logic updates/sec) — the game runs at the same speed on 60 Hz, 90 Hz, and 120 Hz displays.
- The frame loop skips world drawing and simulation behind the title, ending, and hidden page. Pause keeps one still frame, refreshing only for resize, character-art loading, or a pending floor arrival. Resume resets elapsed-frame timing to avoid catch-up movement. Visible gameplay, conversations, menus, and transitions retain normal rendering.
- **Offscreen-canvas caching** for the static tile layer, minimap, and vignette — instead of procedurally redrawing ~300 tiles every frame, cutting CPU/battery use dramatically on phones.
- Save/load via `localStorage`. Settings (volume, screen shake, particles) persist.
- Continue is the first, focused title action when saved data exists. Starting a replacement case or replaying from the ending requires a separate confirmation, with Keep Current Case focused by default. Cancelling or pressing Escape preserves the save. Unreadable saved data is also protected from accidental replacement.
- Save loading validates the entire candidate before changing the live game: supported floor and facing, integer walkable coordinates, known inventory and collection IDs, boolean progress flags, and nonnegative safe-integer counters/time. Missing optional legacy fields receive defaults and existing quest repairs still apply. Invalid supplied values are rejected without changing the save; a persistent title-screen alert explains the failure. The existing save format is retained.
- Each save retains a validated previous snapshot in a local backup slot. If the primary save is unreadable or missing, the title offers Recover Previous Save with an explicit confirmation. Recovery archives the rejected primary before replacing it; cancellation preserves all slots, and a changed save invalidates an open recovery decision. Backups and archives are stored in the same browser as the primary; clearing browser storage removes them. Starting a new case clears the old case slots after confirmation.
- Quest exchanges commit their item, progress, and evidence together after dialogue. Interrupted exchanges can be retried; older saves missing a required key or basket are repaired on Continue. An interrupted ending resumes the confession or selected verdict reply before free roam unlocks.
- Keyboard, D-pad, and swipe input share screen checks: exploration stops behind menus, code entry, transitions, pause, and the ending. Held input is cleared when a blocking screen opens. Only a started or successfully continued game can save, and returning to the title cancels pending autosaves.
- Floor changes allow one transition at a time. Restarting, loading, showing the ending, or returning to the title cancels both fade timers; already queued callbacks cannot affect a later game. Arrival positions are checked before the fade and again before arrival, and the new floor is saved immediately on arrival.
- Hidden screens are inert and excluded from the accessibility tree. The active title or dialog owns keyboard focus; Tab wraps within it, and closing a panel returns to its opener or the game. Dialogue has a keyboard-focusable Continue button and announces complete lines independently of its visual typewriter.
- Script load order: `data/maps.js` → `data/dialogue.js` → `game-engine.js` → `game-art.js` → `game-cats.js` → `game-outdoors.js` → `game-play.js` → `game-main.js`.
- Story data (dialogue, chapters, evidence, deduction questions, verdicts) lives in `data/dialogue.js`.

## Regression checks

With Node.js 20 or later, run `node --test tests/*.test.cjs`.
These dependency-free checks execute the game scripts with a minimal DOM and
controlled save timers. They cover interrupted exchanges, legacy-save recovery,
all three verdicts, and an uninterrupted complete case. Input checks cover
screen blocking, native controls, held keys, pointer and legacy touch gestures,
focus, and safe title/Continue behavior. Transition checks cover duplicate
requests, cancellation during either fade phase, stale callbacks, saved arrivals,
and all authored destination positions. Accessibility checks cover focus ownership,
Tab boundaries, native slider keys, Escape from code-entry buttons, stacked pause
and settings, dialogue choices, ending exits, and focus restoration. The minimal
DOM does not simulate layout, native Tab traversal, or screen-reader speech;
browser and assistive-technology checks remain necessary. Render-loop checks
cover idle draw counts, pause/resume timing, hidden pages, paused scene refreshes,
and fixed-step timing on 60 and 120 Hz displays. New-case checks cover safe
default focus, exact save preservation on cancellation, explicit replacement,
unreadable saves, storage-read failures, saves appearing after page load,
ending replay, and stale confirmation actions. Save-validation checks cover
malformed structures and values, unchanged stored bytes and live state on failure,
legacy defaults and repairs, valid destinations, and successful retry. Recovery
checks cover snapshot rotation, invalid save protection, explicit recovery,
archive preservation, storage-write failures, stale decisions, keyboard focus,
and clearing case slots on a confirmed new game. Play checks cover reachability
of every prop, the two-way front door, tap-to-walk, the laser, the evidence
questions, the garden case across a reload, and every cat pose.
