/*
 * dialogue.js — Dialogue scripts for Marice & Cats: The Great Treat Heist
 *
 * THE PREMISE:
 *   Marice popped out for twenty minutes. She came home to a crime scene:
 *   the treat jar is on its side, empty, with a trail of crumbs — and all
 *   three cats have mysteriously vanished to different corners of the house,
 *   each one acting VERY innocent. Detective Marice is on the case.
 *
 *   Alice     — the Witness. Saw everything. Bills by the Purrpop.
 *   Olive     — the Muscle. Found at the scene of the crumbs.
 *   Beatrice  — the Mastermind. Currently disguised as a blanket.
 *
 * Each dialogue is an array of message objects:
 *   { speaker: "Marice"|"Alice"|"Olive"|"Beatrice", text: "..." }
 *
 * The case is told in chapters (CHAPTERS), collects EVIDENCE into the Case
 * Log, and ends with a deduction (DEDUCTION) and a verdict (VERDICTS) chosen
 * by the player.
 *
 * Cat dialogues show the cat and Marice portraits together.
 * Speaker names are shown as tags above the text.
 */

const DIALOGUE = {

  // ============================
  // TUTORIAL / INTRO
  // ============================
  intro: [
    { speaker: 'Marice', text: "Twenty minutes. I was gone for TWENTY MINUTES — one quick trip for oat milk — and my phone buzzes: 'PET CAM ALERT — MOTION DETECTED: KITCHEN.'" },
    { speaker: 'Marice', text: "One blurry photo. The treat jar, on its side. Empty. Then the feed cuts out. Cameras don't turn themselves to face the wall." },
    { speaker: 'Marice', text: "And the girls aren't in the front window to greet me. They are ALWAYS in the window. This wasn't an accident. This was a heist." },
    { speaker: 'Marice', text: "Deep breath. Detective Marice is on the case. Step one: get inside. The house plaque by the door hides my door code in a riddle..." }
  ],

  // ============================
  // ALICE — the Witness. Dining room, cat tree.
  // ============================

  // A) First interaction, before receiving Purrpops
  alice_before: [
    { speaker: 'Alice', text: "Ah. The detective arrives. Yes, I saw the whole thing from up here. Best vantage point in the house — I see EVERYTHING." },
    { speaker: 'Marice', text: "Alice! Perfect. You're my star witness. Who emptied the treat jar? Tell me everything." },
    { speaker: 'Alice', text: "Mmm, my memory is a delicate thing. It works best when fed. My consulting fee is one serving of Purrpops. Crunchy ones. Non-negotiable." }
  ],

  // Alice — wrong item offered (Shrimp & Salmon Feast)
  alice_wrong_item: [
    { speaker: 'Marice', text: "Would the witness accept payment in Shrimp & Salmon Feast?" },
    { speaker: 'Alice', text: "The witness would NOT. Wet food? Do I look like I testify for slop? My rates are posted: Purrpops." },
    { speaker: 'Alice', text: "Kitchen. Cupboards. The culprits couldn't reach the emergency stash. Unlike SOME cats, I don't do crime — I do commentary." }
  ],

  // B) After giving Purrpops
  alice_after: [
    { speaker: 'Marice', text: "One consulting fee, paid in full. Now spill it, Alice." },
    { speaker: 'Alice', text: "*crunch crunch* ...Very well. At approximately snack o'clock, a large, very FLUFFY white blur rolled the jar off the island and hauled it toward the basement door. I said nothing. I was on break." },
    { speaker: 'Alice', text: "One more thing, detective. The basement key was 'hidden' under the sofa blanket last week. By whom? I've already said too much. *grooms paw*" }
  ],

  // Alice — already helped
  alice_done: [
    { speaker: 'Alice', text: "*yawn* My testimony stands. Fluffy blur. Basement. Key under the sofa blanket. Case practically solves itself." },
    { speaker: 'Marice', text: "You know, for a witness, you knew an awful lot of specifics, Alice." },
    { speaker: 'Alice', text: "...This interview is over. I have a nap at three." }
  ],

  // ============================
  // OLIVE — the Muscle. Basement rec room, under treadmill.
  // ============================

  // C) First interaction, before receiving Purrpops
  olive_before: [
    { speaker: 'Marice', text: "Olive. Fancy finding you under the treadmill... surrounded by what appear to be TREAT CRUMBS." },
    { speaker: 'Olive', text: "*freezes mid-lick* Crumbs? What crumbs? These were here when I got here. I've been doing zoomies ALL day. Ask anyone. Ask the wall." },
    { speaker: 'Olive', text: "Look, I know how this works. I get interrogation snacks, THEN I talk. Purrpops. It's standard procedure. I watch cop shows with you." }
  ],

  // Olive — wrong item offered (Shrimp & Salmon Feast)
  olive_wrong_item: [
    { speaker: 'Marice', text: "Will the suspect talk for a Shrimp & Salmon Feast?" },
    { speaker: 'Olive', text: "*sniff sniff* Objection! That's BEATRICE food. You can't flip me with the boss's snack. I'm a Purrpops girl, everyone knows this." },
    { speaker: 'Olive', text: "...Wait. Forget I said 'boss.' There is no boss. Zoomies! I was doing zoomies! *tail swish*" }
  ],

  // D) After giving Purrpops
  olive_after: [
    { speaker: 'Olive', text: "*ZOOM* GIMME GIMME— *cronch cronch* ...Okay. OKAY. I'll talk. But I want it on the record that I'm adorable." },
    { speaker: 'Olive', text: "I carried the jar. But I'm just the muscle! The PLAN came from upstairs. From... The Blanket. She watched the whole job from the stairs. She hears everything." },
    { speaker: 'Olive', text: "She triggered the laundry avalanche on the stairs to cover the escape route. Take this basket — you'll never make it up there without it. Good luck, detective. You never saw me." }
  ],

  // Olive — already helped
  olive_done: [
    { speaker: 'Olive', text: "*rolling on floor* I said too much, didn't I. I'm gonna be demoted from muscle to lookout." },
    { speaker: 'Marice', text: "Olive, you were caught lying in a pile of crumbs. There was nothing left to confess." },
    { speaker: 'Olive', text: "The crumbs framed me! ...Okay it was me. Go get The Blanket. Upstairs. Be brave." }
  ],

  // ============================
  // BEATRICE — the Mastermind. Upstairs guest bedroom, under blanket.
  // ============================

  // E) First interaction, before receiving food
  beatrice_before: [
    { speaker: 'Marice', text: "So. 'The Blanket.' The mastermind behind the Great Treat Heist. Anything to say for yourself, Beatrice?" },
    { speaker: 'Beatrice', text: "*muffled* I am a blanket. Blankets cannot mastermind heists. Blankets cannot even hold pencils. Your case has fallen apart." },
    { speaker: 'Beatrice', text: "...However. Were someone to deliver a Shrimp & Salmon Feast — on a plate, like a civilized meal — this blanket might produce a full confession. Final offer." }
  ],

  // Beatrice — wrong item offered (Purrpops)
  beatrice_wrong_item: [
    { speaker: 'Marice', text: "I have Purrpops, Beatrice. Talk, and they're yours." },
    { speaker: 'Beatrice', text: "*disgusted blanket noises* You dare offer the mastermind dry little pebbles? That is FOOT SOLDIER food. That is what I pay OLIVE with." },
    { speaker: 'Beatrice', text: "...I said nothing. The blanket said nothing. Shrimp & Salmon Feast, detective, or this cocoon takes its secrets to nap." }
  ],

  // Beatrice — already fed (game complete)
  beatrice_done: [
    { speaker: 'Beatrice', text: "*purring loudly* Yes, yes, guilty as charged. Greatest heist this house has ever seen. I regret nothing." },
    { speaker: 'Marice', text: "You're lucky the sentencing judge finds you adorable, Beatrice." },
    { speaker: 'Beatrice', text: "The judge is soft. Now come to bed — the whole gang serves our sentence together." }
  ],

  // Generic wrong item (e.g. key, laundry basket) when offering to a cat
  cat_wrong_item_generic: [
    { speaker: 'Marice', text: "I don't think that's going to loosen any whiskered lips." }
  ],

  // F) Bringing the feast — Beatrice demands Marice lay out the case first
  beatrice_deduce_intro: [
    { speaker: 'Marice', text: "One Shrimp & Salmon Feast, plated like a civilized meal. Now — the confession. All of it." },
    { speaker: 'Beatrice', text: "*muffled* Not so fast. A blanket of my standing does not confess to a detective who hasn't done her homework." },
    { speaker: 'Beatrice', text: "Lay out the case. Who did what. Get it right and the feast buys a full confession. Get it wrong and I go back to being linens." }
  ],

  // G) THE CONFESSION — after the deduction is solved
  beatrice_after: [
    { speaker: 'Beatrice', text: "*emerges majestically* ...Fine. FINE. It was a three-cat job. Alice ran lookout from her tower — 'witness,' HA. Olive hauled the jar. I planned it all from this very blanket." },
    { speaker: 'Beatrice', text: "Motive? Dinner was SEVEN MINUTES LATE on Tuesday. We do not forgive. We do not forget. We do, however, share." },
    { speaker: 'Marice', text: "...Share?" },
    { speaker: 'Beatrice', text: "Check your pillow, detective. We left you your cut of the loot. One Purrpop. We are criminals, not MONSTERS." },
    { speaker: 'Beatrice', text: "*purring intensely* Now. Your verdict. Make it quick — this blanket is warm, and frankly, you look like you need a snuggle more than justice." }
  ],

  // ============================
  // OBJECT INTERACTIONS — KITCHEN (the crime scene)
  // ============================

  fridge: [
    { speaker: 'Marice', text: "The fridge is untouched. Of course — no thumbs. That narrows the suspect pool to exactly my three cats." }
  ],

  stove: [
    { speaker: 'Marice', text: "The stovetop is still warm from breakfast. The heist went down in broad daylight. Bold." }
  ],

  kitchen_sink: [
    { speaker: 'Marice', text: "A single treat crumb in the sink. Someone tried to destroy the evidence. Amateurs." }
  ],

  coffee_station: [
    { speaker: 'Marice', text: "Every detective needs coffee. Mine comes with a side of cat hair. It's fine. It's fine." }
  ],

  dining_table: [
    { speaker: 'Marice', text: "Paw prints ON the table. Table privileges were revoked YEARS ago. This gang has gone completely lawless." }
  ],

  cupboard_empty: [
    { speaker: 'Marice', text: "Old mugs, cat hair, and no clues. Even detectives hit dead ends." }
  ],

  cupboard_purrpops: [
    { speaker: 'Marice', text: "The emergency Purrpops stash — top shelf, untouched! The one place tiny criminal paws couldn't reach. Perfect witness-bribing material." }
  ],

  cupboard_feast: [
    { speaker: 'Marice', text: "A can of Shrimp & Salmon Feast — the good stuff I save for special occasions. If the rumors are true, this is exactly what a certain mastermind charges for a confession. Let me plate it properly." }
  ],

  // ============================
  // CRIME SCENE EVIDENCE
  // ============================

  treat_jar: [
    { speaker: 'Marice', text: "The scene of the crime. My treat jar — tipped on its side, lid off, licked so clean it squeaks." },
    { speaker: 'Marice', text: "The lid was pried open with... patience. And paws. No thumbs were involved in this crime, which is somehow MORE insulting." },
    { speaker: 'Marice', text: "And a trail of crumbs leading across the living room, straight to the basement door. A sloppy getaway. Or a very confident one." }
  ],

  treat_jar_done: [
    { speaker: 'Marice', text: "The jar: upright, refilled, and under new management. There is a brick on the lid now. Justice has a weight limit." }
  ],

  pet_cam: [
    { speaker: 'Marice', text: "The pet cam. Someone rotated it to face the wall. Premeditated." },
    { speaker: 'Marice', text: "*scrubs the footage* Three seconds before it goes dark: a big, FLUFFY white blur with a dark, bushy tail sweeps across the frame..." },
    { speaker: 'Marice', text: "...and in the background, halfway up the stairs, something that looks exactly like a blanket. Watching. Blankets don't WATCH." }
  ],

  pet_cam_done: [
    { speaker: 'Marice', text: "The pet cam is back on, pointed firmly at the treat jar. I'm told the gang has 'lawyered up.'" }
  ],

  sofa_blanket: [
    { speaker: 'Marice', text: "Under the sofa blanket... the basement key! Exactly where Alice said. 'Hidden last week,' she said. This heist was PREMEDITATED." }
  ],

  sofa_blanket_empty: [
    { speaker: 'Marice', text: "Just a rumpled blanket. Smells faintly of cat and conspiracy." }
  ],

  basement_door_locked: [
    { speaker: 'Marice', text: "The crumb trail ends right here. Locked. The culprit hauled the jar down THERE and locked the door behind them? These cats are more organized than my taxes." }
  ],

  basement_door_unlock: [
    { speaker: 'Marice', text: "The key fits! *click* Alright, treat thief. Detective Marice is coming downstairs." }
  ],

  laundry_pile_blocked: [
    { speaker: 'Marice', text: "A laundry AVALANCHE, blocking the entire staircase. This was no accident — this was staged to slow down the investigation. I need something to haul it all away..." }
  ],

  laundry_pile_clear: [
    { speaker: 'Marice', text: "Scoop... scoop... there! Avalanche cleared, evidence bagged (and by evidence I mean socks). The trail leads up!" }
  ],

  sliding_door: [
    { speaker: 'Marice', text: "The backyard can wait. No garden strolls until this case is closed." }
  ],

  // Played once, the first time the sliding door opens after the ending
  sliding_door_open: [
    { speaker: 'Marice', text: "Case closed, sentence served, and three convicted treat thieves purring at my heels. You know what? It's a beautiful evening." },
    { speaker: 'Marice', text: "*click* The sliding door glides open. Fresh air at last!" },
    { speaker: 'Marice', text: "Come on, gang — supervised outdoor time in the garden. And NOBODY case the bird feeder. I'm watching you." }
  ],

  tv: [
    { speaker: 'Marice', text: "Paused on bird videos. So this is what the lookout was 'watching' during the heist. Airtight alibi, Alice." }
  ],

  floor_lamp: [
    { speaker: 'Marice', text: "The lamp is slightly crooked. Evidence of a getaway route, or just Tuesday? In this house, both." }
  ],

  coffee_table: [
    { speaker: 'Marice', text: "Fresh paw prints in the dust, heading kitchen-ward. The forensics practically do themselves." }
  ],

  bookshelf: [
    { speaker: 'Marice', text: "A whole shelf of cat behavior books. Not ONE chapter on organized crime. Useless." }
  ],

  futon: [
    { speaker: 'Marice', text: "Claw marks on the futon. Old evidence from previous, unprosecuted crimes." }
  ],

  // ============================
  // FLAVOR INTERACTABLES - MAIN FLOOR
  // ============================

  microwave: [
    { speaker: 'Marice', text: "The microwave clock blinks 12:00. It knows what happened. It'll never talk." }
  ],

  trash_can: [
    { speaker: 'Marice', text: "I checked the trash for the missing treats. Nothing. They didn't dump the loot — they ATE it. Cold-blooded." }
  ],

  china_cabinet: [
    { speaker: 'Marice', text: "Fancy dishes, all intact. A clean job. No collateral damage. Almost... respectable." }
  ],

  plant: [
    { speaker: 'Marice', text: "The potted plant survived the heist. Statistically, it should not have. They must have been in a hurry." }
  ],

  reading_chair: [
    { speaker: 'Marice', text: "Alice's daytime throne. Warm. Recently occupied. So she DID leave her 'post' at some point..." }
  ],

  bathroom_mirror: [
    { speaker: 'Marice', text: "Look at yourself, Marice. Interrogating cats. ...And WINNING. Carry on." }
  ],

  towel_rack: [
    { speaker: 'Marice', text: "Fresh towels, undisturbed. The crime spree was strictly snack-related." }
  ],

  piano: [
    { speaker: 'Marice', text: "*plink plink plink* 'Three Blind Mice.' If the suspects are listening, and they are, that was a threat." }
  ],

  // With at least one cat in tow
  piano_cats: [
    { speaker: 'Marice', text: "*plink plink* A little recital for the gang. Somebody just walked across the low notes. Honestly? An improvement." }
  ],

  // ============================
  // FLAVOR INTERACTABLES - BASEMENT
  // ============================

  dumbbells: [
    { speaker: 'Marice', text: "Dumbbells, two kilos each. One treat jar, full: three kilos. Somebody has been training for this." }
  ],

  beanbag: [
    { speaker: 'Marice', text: "The beanbag. Contains one thousand tiny beans and, going by the dent, one cat at all times." }
  ],

  weights: [
    { speaker: 'Marice', text: "Free weights. So this is where the 'muscle' of the operation trains. It's mostly naps. It's all naps." }
  ],

  exercise_bike: [
    { speaker: 'Marice', text: "The exercise bike. Olive sits on it and judges me. Today, the judging goes the other direction." }
  ],

  storage_box: [
    { speaker: 'Marice', text: "Storage boxes, recently disturbed. Somebody used these as a staging area. This operation had LOGISTICS." }
  ],

  washer: [
    { speaker: 'Marice', text: "The washing machine. Currently the only clean thing about this whole affair." }
  ],

  dryer: [
    { speaker: 'Marice', text: "The dryer is warm. A known cat gathering spot. Is this where the plot was hatched?" }
  ],

  laundry_basket_storage: [
    { speaker: 'Marice', text: "A spare laundry basket. In a house of avalanche-staging criminals, you can never have too many." }
  ],

  cleaning_supplies: [
    { speaker: 'Marice', text: "Cleaning supplies at the ready. There's a crumb trail with my name on it once this case wraps." }
  ],

  pool_table: [
    { speaker: 'Marice', text: "Pool balls scattered mid-game. Either the heist crew celebrated down here, or physics happened. Suspicious either way." }
  ],

  mini_fridge: [
    { speaker: 'Marice', text: "Mini fridge: drinks, and my BACKUP treat stash — untouched! They don't know about this one. Detective's privilege." }
  ],

  gaming_setup: [
    { speaker: 'Marice', text: "The gaming PC's RGB lights are still cycling. Olive's favorite show. Even criminals have hobbies." }
  ],

  bathroom_cabinet: [
    { speaker: 'Marice', text: "Towels and toiletries, all accounted for. The perps had no interest in hygiene. Checks out." }
  ],

  tool_bench: [
    { speaker: 'Marice', text: "The tool bench. Good news: the heist crew can't use tools. Yet." }
  ],

  water_heater: [
    { speaker: 'Marice', text: "The water heater hums, keeping its secrets warm." }
  ],

  bookshelf_basement: [
    { speaker: 'Marice', text: "Old paperbacks. Half of these are detective novels. So THAT'S where they learned it. From me. It's from me." }
  ],

  // ============================
  // FLAVOR INTERACTABLES - UPSTAIRS
  // ============================

  my_bed: [
    { speaker: 'Marice', text: "My bed. Mine. The three cat-shaped dents in the middle are a legal grey area." }
  ],

  my_bed_done: [
    { speaker: 'Marice', text: "And there it is on my pillow, exactly as promised: one Purrpop. My cut of the loot." },
    { speaker: 'Marice', text: "I'm never eating it. I'm having it framed." }
  ],

  cozy_bed: [
    { speaker: 'Marice', text: "The fancy orthopedic cat bed. One long black hair on it. Beatrice insists she prefers the box it came in." }
  ],

  computer: [
    { speaker: 'Marice', text: "Search history: 'how to open jar no thumbs', 'is seven minutes late a crime', 'blanket costume cat size'. I did NOT search for these." }
  ],

  bathtub: [
    { speaker: 'Marice', text: "The bathtub. The one place in the house I'm guaranteed not to find a cat. So why does the rubber duck have bite marks?" }
  ],

  nightstand: [
    { speaker: 'Marice', text: "My nightstand. My half-read mystery novel. The irony is not lost on me." }
  ],

  dresser: [
    { speaker: 'Marice', text: "Cat-shaped dent on top of the dresser. Somebody surveilled this floor from up here." }
  ],

  jewelry_box: [
    { speaker: 'Marice', text: "Jewelry, all present. They could've gone for the diamonds. They wanted the TREATS. Respect the focus, honestly." }
  ],

  wardrobe: [
    { speaker: 'Marice', text: "I checked the wardrobe for hiding suspects. Just clothes. And a little cat hair. Everything is a little cat hair." }
  ],

  bedside_lamp: [
    { speaker: 'Marice', text: "Soft lamp light. Great for reading. Terrible for interrogations. I'll allow it." }
  ],

  guest_dresser: [
    { speaker: 'Marice', text: "The guest dresser — Beatrice's throne. From up here she can see the whole room. Command center confirmed." }
  ],

  filing_cabinet: [
    { speaker: 'Marice', text: "The filing cabinet. After today, it gets a new folder: 'TREAT HEIST — CLOSED (SUSPECTS TOO CUTE).'" }
  ],

  office_chair: [
    { speaker: 'Marice', text: "The office chair is still spinning slightly. Someone left in a hurry. Or Olive discovered spinning again." }
  ],

  printer: [
    { speaker: 'Marice', text: "The printer. If the cats ever learn to print ransom notes, I'm done for." }
  ],

  bookcase: [
    { speaker: 'Marice', text: "My bookcase. Every mystery I own, and not one prepared me for an inside job." }
  ],

  medicine_cabinet: [
    { speaker: 'Marice', text: "First aid supplies. This case has been blessedly injury-free. Crumb-related casualties only." }
  ],

  hallway_table: [
    { speaker: 'Marice', text: "The key bowl. My keys are here. THEIR key was under a sofa blanket. Everyone in this house has a system." }
  ],

  plant_hallway: [
    { speaker: 'Marice', text: "Another potted plant, also miraculously unharmed. Today's crimes were precise." }
  ],

  linen_closet: [
    { speaker: 'Marice', text: "Spare blankets! Don't tell Beatrice — she'll recruit them." }
  ],

  // ============================
  // OUTSIDE / ENTRY
  // ============================

  outside_riddle_board: [
    { speaker: 'Marice', text: "The house plaque — I hid my door code reminder in a riddle, in case I ever locked myself out. Past me was clever:" },
    { speaker: 'Marice', text: "\"There are three cats and one of you. Find the three cats then there'll be four of you.\"" }
  ],

  front_door_locked: [
    { speaker: 'Marice', text: "Locked, and my keys are... inside. On the key bowl. Where I proudly keep them. Great work, detective." },
    { speaker: 'Marice', text: "Fine — the keypad it is. Four digits, and the reminder is on the plaque: three cats and one of you; find the three cats then there'll be four of you." },
    { speaker: 'Marice', text: "The code is hiding in the riddle. Crack it, then crack the case." }
  ],

  // ============================
  // OUTSIDE INTERACTABLES
  // ============================
  welcome_mat: [
    { speaker: 'Marice', text: "'Home is where the cats are.' Today it should say 'Crime scene: do not cross.'" }
  ],

  porch_light: [
    { speaker: 'Marice', text: "The porch light's on. Good. Detectives should always be able to read their own keypad." }
  ],

  flower_bed: [
    { speaker: 'Marice', text: "The flowers are undisturbed. The crime was strictly an inside job." }
  ],

  bird_bath: [
    { speaker: 'Marice', text: "The bird bath. The girls log hundreds of surveillance hours on this thing from the window. Trained observers, all three." }
  ],

  mailbox: [
    { speaker: 'Marice', text: "Bills and a cat food catalog. The catalog has suspicious teeth marks on the treats page. Noted." }
  ],

  garden_gnome: [
    { speaker: 'Marice', text: "The garden gnome saw nothing. The garden gnome ALWAYS sees nothing. Useless little man." }
  ],

  garden_bench: [
    { speaker: 'Marice', text: "The bench where I put my shoes on. Twenty minutes, gone at the store. That's all it took them." }
  ],

  // ============================
  // BACKYARD GARDEN INTERACTABLES
  // ============================
  patio_table: [
    { speaker: 'Marice', text: "The patio table. Perfect for morning coffee while three reformed criminals patrol the lawn." }
  ],

  compost_bin: [
    { speaker: 'Marice', text: "The compost bin. The one thing in this yard the cats have never tried to steal. Standards." }
  ],

  bird_feeder: [
    { speaker: 'Marice', text: "The bird feeder is busy today. Three parole violations are being plotted in real time. I can feel it." }
  ],

  vegetable_patch: [
    { speaker: 'Marice', text: "Tomatoes, lettuce, and a row of catnip. The catnip keeps getting 'harvested' by unauthorized paws. Some crimes never stop." }
  ],

  catio: [
    { speaker: 'Marice', text: "The catio! A screened porch just for cats. Sunbeams in, birds out of reach. Technically, it's the nicest holding cell ever built." }
  ],

  garden_shed: [
    { speaker: 'Marice', text: "The garden shed. Trowels, flower pots, and the toy mice I confiscated last spring. Evidence locker, basically." }
  ],

  // ============================
  // THE CATNIP CAPER — a second case for the garden epilogue.
  // The three clues are in CATNIP_CLUES below.
  // ============================
  catnip_start: [
    { speaker: 'Marice', text: "Hang on. My catnip. Half the row is GONE. Chewed off at the stem, and the soil's all kicked up." },
    { speaker: 'Olive', text: "Why is everyone looking at me? I've been inside. Being convicted. You were THERE." },
    { speaker: 'Marice', text: "...That is a surprisingly good alibi. All right, gang. You want to earn back your treat privileges? Help me look around the yard." }
  ],

  catnip_patch_again: [
    { speaker: 'Marice', text: "Chewed stems, loose soil, and a neat little hole where something was buried and dug up again. I should look around the rest of the yard." }
  ],

  catnip_gnome_early: [
    { speaker: 'Marice', text: "The gnome claims he saw nothing. He's sweating, though. Might be dew. I need more evidence before I lean on him." }
  ],

  catnip_gnome_open: [
    { speaker: 'Marice', text: "All right, little man. Muddy prints on your boots, and you sound... *knock knock* ...HOLLOW." },
    { speaker: 'Marice', text: "*twists off the hat* He's packed to the brim. Catnip, dry leaves, a whole winter's worth of acorns. Somebody LIVES in here." }
  ],

  catnip_solved: [
    { speaker: 'Marice', text: "A squirrel! Lining the nest with my catnip for the winter. Look, there's the little face in the boot." },
    { speaker: 'Alice', text: "I have been watching that squirrel for three years. Nobody ever asked." },
    { speaker: 'Olive', text: "So we're innocent? We're INNOCENT! What does that feel like? Is it always this itchy?" },
    { speaker: 'Beatrice', text: "The winter bedding, the hollow gnome, the clean getaway. I'm not angry. I'm recruiting." },
    { speaker: 'Marice', text: "Nobody is recruiting anybody. The squirrel keeps the nest, and I'm planting a second row of catnip. Case closed. Again." }
  ],

  catnip_patch_done: [
    { speaker: 'Marice', text: "Two rows of catnip now: one for the girls, one for the tenant in the gnome. The girls have agreed to respect the property line. For now." }
  ],

  catnip_gnome_done: [
    { speaker: 'Marice', text: "A tiny nose pokes out of the boot, looks at the three cats, and goes back in. Best neighbour I've ever had." }
  ],

  // ============================
  // CAT TOY COLLECTIBLES — the heist crew's stashed loot
  // ============================
  cat_toy_jingle_ball: [
    { speaker: 'Marice', text: "A jingle ball, deliberately stashed under here! This is loot from a PREVIOUS heist — I confiscated this thing weeks ago." },
    { speaker: 'Marice', text: "Olive's favorite. She used to chase it up and down the hallway at 3 AM. So the muscle keeps a stash down here... noted." }
  ],

  cat_toy_feather_wand: [
    { speaker: 'Marice', text: "The feather wand, stuffed behind the TV console! It's been 'missing' for weeks. MISSING. I searched everywhere!" },
    { speaker: 'Marice', text: "This is Alice's favorite — she does actual backflips for it. The 'innocent witness' has a secret loot stash too. The plot thickens." }
  ],

  cat_toy_laser_pointer: [
    { speaker: 'Marice', text: "The laser pointer! Stashed in the drawer... which means someone OPENED a drawer. These cats have skills I'm not prepared for." },
    { speaker: 'Marice', text: "Beatrice pretends she's too dignified to chase the dot. The evidence in this drawer says otherwise, your honor." }
  ],

  cat_toy_found: [
    { speaker: 'Marice', text: "Already swept this stash spot. The recovered loot goes back into circulation after sentencing." }
  ],

  // ============================
  // DIARY PAGE COLLECTIBLES (lore)
  // ============================
  diary_page_home: [
    { speaker: 'Marice', text: "A crumpled page from my old diary! It must have blown out here ages ago." },
    { speaker: 'Marice', text: "*reading* 'Moving day! The house is too big and too quiet. The lady at the shelter says she has just the fix for that...'" },
    { speaker: 'Marice', text: "I remember writing this. Little did I know I'd end up with THREE fixes. And a crime syndicate." }
  ],

  diary_page_alice: [
    { speaker: 'Marice', text: "A diary page, tucked away in the half-bath of all places." },
    { speaker: 'Marice', text: "*reading* 'Met a tiny black-and-white kitten today, with a smudge on her nose like she'd been caught in the ink. She inspected the whole house, then sat on the highest shelf like a queen claiming her castle.'" },
    { speaker: 'Marice', text: "Alice hasn't changed one bit. Queen of the house — and apparently, its most unreliable witness." }
  ],

  diary_page_olive: [
    { speaker: 'Marice', text: "Another diary page! How did this end up down in the rec room?" },
    { speaker: 'Marice', text: "*reading* 'The new kitten Olive is mostly fluff. Today she discovered the basement and zoomed up and down the stairs 14 times. I counted.'" },
    { speaker: 'Marice', text: "Fourteen zoomies. Years later, she'd use those exact stairs for a getaway. It was all training." }
  ],

  diary_page_beatrice: [
    { speaker: 'Marice', text: "A diary page under the pillow. So THAT'S where it went." },
    { speaker: 'Marice', text: "*reading* 'Beatrice spent her first week hiding under the guest bed. Tonight she finally crept out... and fell asleep on my chest.'" },
    { speaker: 'Marice', text: "From shy little shadow to heist mastermind. They grow up so fast. *sniff*" }
  ],

  diary_page_found: [
    { speaker: 'Marice', text: "I already tucked that diary page safely in my pocket." }
  ]
};

// ============================================================
// THE CATNIP CAPER — one clue per cat, in any order, keyed by the garden
// interactable where it is found.
// ============================================================
const CATNIP_CLUES = {
  bird_feeder: {
    cat: 'alice',
    title: 'A witness statement',
    hint: 'Alice keeps staring at the bird feeder. She has seen something.',
    lines: [
      { speaker: 'Alice', text: "That feeder. Every morning at six, something hangs off it upside down and eats like it's getting paid. It is NOT a bird." },
      { speaker: 'Marice', text: "You've known about this for how long?" },
      { speaker: 'Alice', text: "You never asked. Also, there's a tuft of red fur on the pole. That one's free. Consider it community service." }
    ]
  },
  compost_bin: {
    cat: 'olive',
    title: 'Small muddy paw prints',
    hint: 'Olive is sniffing around the compost bin. Follow that nose.',
    lines: [
      { speaker: 'Olive', text: "Prints! Tiny muddy prints, all over the lid! I put my paw next to one and mine is HUGE. I'm a lion." },
      { speaker: 'Marice', text: "Four toes at the front, five at the back. Those aren't cat paws at all, Olive." },
      { speaker: 'Olive', text: "So I've been cleared by SCIENCE. They go that way, across the lawn. Past the little man with the hat." }
    ]
  },
  garden_shed: {
    cat: 'beatrice',
    title: 'A buried acorn',
    hint: 'Beatrice has found a warm spot by the garden shed, and she is sitting on something.',
    lines: [
      { speaker: 'Beatrice', text: "I have located a clue. I am sitting on it. It is uncomfortable, and I would like that noted." },
      { speaker: 'Marice', text: "*lifts one enormous black cat* An acorn. Buried under a pile of catnip leaves." },
      { speaker: 'Beatrice', text: "A stockpile. Someone is planning for winter. Patience, discipline, storage... I find myself moved." }
    ]
  }
};

// Each cat's answer when Marice accuses her of the catnip raid.
const CATNIP_WRONG = {
  alice: [{ speaker: 'Alice', text: "Me? In the DIRT? Detective, look at this chest. This is white. Try again." }],
  olive: [{ speaker: 'Olive', text: "I can't save food for LATER! I've never saved anything for later in my LIFE!" }],
  beatrice: [{ speaker: 'Beatrice', text: "If I had taken it, darling, there would have been no evidence." }]
};

// ============================================================
// CHAPTER CARDS — shown the first time each part of the case begins
// ============================================================
const CHAPTERS = {
  prologue: { kicker: 'Prologue', title: 'Twenty Minutes', sub: 'Somebody robbed the treat jar.' },
  main: { kicker: 'Chapter One', title: 'The Scene of the Crime', sub: 'A tipped jar. A trail of crumbs. A witness with a price.' },
  basement: { kicker: 'Chapter Two', title: 'The Muscle', sub: 'The crumbs lead down.' },
  upstairs: { kicker: 'Chapter Three', title: 'The Blanket', sub: 'Every heist has a mastermind.' },
  garden: { kicker: 'Epilogue', title: 'Supervised Outdoor Time', sub: 'Three reformed criminals. One very suspicious bird feeder.' }
};

// ============================================================
// EVIDENCE — logged in the Case Log as the investigation unfolds
// ============================================================
const EVIDENCE = [
  { id: 'jar', icon: '🫙', title: 'The Treat Jar', text: 'Tipped on the kitchen island and licked clean. Pried open by paws, not thumbs.' },
  { id: 'petcam', icon: '📷', title: 'Pet Cam Footage', text: 'A fluffy white blur with a dark, bushy tail, then the camera turned to the wall. A blanket watching from the stairs.' },
  { id: 'crumbs', icon: '🍪', title: 'The Crumb Trail', text: 'From the kitchen straight to the locked basement door.' },
  { id: 'testimony', icon: '🗣️', title: "Alice's Testimony", text: "A fluffy white blur hauled the jar downstairs. The 'witness' knew where the key was hidden." },
  { id: 'olive', icon: '🐾', title: "Olive's Statement", text: "\"I'm just the muscle. The plan came from The Blanket.\"" },
  { id: 'avalanche', icon: '🧺', title: 'The Laundry Avalanche', text: 'Staged on the stairs to slow the investigation. Signed with a paw print.' },
  { id: 'confession', icon: '📜', title: 'Signed Confession', text: 'Three-cat job. Motive: dinner was seven minutes late on Tuesday.' }
];

// ============================================================
// DEDUCTION — Marice lays out the case before Beatrice confesses.
// Each question lists the correct answer and Beatrice's rebuttal for each wrong
// guess. Naming the right cat is only half of it: `proof` asks for an exhibit
// from the Case Log, with Marice's line for each one that fits and Beatrice's
// for each that doesn't. `right` plays instead when nothing she holds fits.
// ============================================================
const DEDUCTION = [
  {
    question: 'Question one. Who kept LOOKOUT from the high ground while the job went down?',
    answer: 'alice',
    right: [
      { speaker: 'Marice', text: "Alice. Best vantage point in the house — she told me so herself. And a 'witness' who knew exactly where the basement key was hidden." },
      { speaker: 'Beatrice', text: '...Lucky guess.' }
    ],
    proof: {
      question: 'Alice, you say. And what puts her up there on purpose?',
      right: {
        testimony: "Her own statement. A 'witness' who happened to know exactly where the basement key was hidden. That's not a witness. That's crew."
      },
      wrong: {
        jar: 'The jar tells you WHAT was taken. I asked who was watching.',
        petcam: 'You see a tail and a blanket in that footage. Do you see Alice? No. Because she is good at it.',
        crumbs: 'Alice does not leave crumbs. Alice leaves remarks.',
        olive: 'Olive never mentioned her. Loyal girl. Useless, but loyal.',
        avalanche: 'You think Alice touched LAUNDRY? With her paws?'
      },
      concede: "...She always did talk too much."
    },
    wrong: {
      olive: "OLIVE? On lookout? Olive cannot watch a bowl of water without trying to fight it. Again, detective.",
      beatrice: "Me? A lookout? I'm the talent, darling. Try again."
    }
  },
  {
    question: 'Question two. Who did the heavy lifting — rolling the jar off the island and hauling it downstairs?',
    answer: 'olive',
    right: [
      { speaker: 'Marice', text: 'Olive. That dark, bushy tail on the pet cam, a crumb trail all the way to her treadmill, and she handed me the laundry basket herself.' },
      { speaker: 'Beatrice', text: '*sigh* Good muscle is so hard to find.' }
    ],
    proof: {
      question: 'Olive. A bold claim against a growing girl. Your evidence?',
      right: {
        petcam: "The pet cam. A fluffy white blur with a dark, bushy tail, rolling my jar out of frame. There is exactly one tail like that in this house.",
        crumbs: 'The crumb trail. It runs from the kitchen island to the basement door, and it ends underneath Olive.',
        olive: "Her own statement. 'I'm just the muscle.' Direct quote. She wanted it on the record that she's adorable, too.",
        testimony: "Alice's testimony. A very fluffy white blur, hauling the jar to the basement. She sold Olive out for a bowl of Purrpops."
      },
      wrong: {
        jar: 'An empty jar. Any of us could have emptied it. ALL of us could have emptied it. Hypothetically.',
        avalanche: 'Olive does not do laundry. Olive does not know what laundry IS.'
      },
      concede: '*sigh* Good muscle is so hard to find.'
    },
    wrong: {
      alice: 'Alice lifts nothing heavier than her own opinion. Next.',
      beatrice: 'I do not HAUL. I delegate. Honestly.'
    }
  },
  {
    question: 'And the final question. Who was the brains of the whole operation?',
    answer: 'beatrice',
    right: [
      { speaker: 'Marice', text: "You, Beatrice. The blanket on the stairs in the pet cam footage. The staged laundry avalanche. The trail of long black fur to this very bed. And the 'I am a blanket' act." },
      { speaker: 'Beatrice', text: '...' }
    ],
    proof: {
      question: 'You accuse a BLANKET. This had better be good, detective.',
      right: {
        petcam: "The pet cam again. Halfway up the stairs, behind Olive: a blanket, supervising. Blankets don't supervise.",
        avalanche: 'The laundry avalanche. Staged to slow me down, and signed with a paw print. Only a mastermind signs her work.',
        olive: "Olive's statement. 'The plan came from The Blanket.' And here you are. Being a blanket."
      },
      wrong: {
        jar: 'The jar was never a PLAN, darling. The jar was the prize.',
        crumbs: 'Crumbs! Do I look like I crumb?',
        testimony: 'Alice never said my name. Alice knows better.'
      },
      concede: '...'
    },
    wrong: {
      alice: 'Alice? Alice would have written the plan down and left it on the coffee table. Amateur hour.',
      olive: '*snort* Olive once got stuck in a paper bag for forty minutes. Try again.'
    }
  }
];

// ============================================================
// VERDICTS — the player sentences the gang. Each verdict changes the
// final line on the Case Closed screen.
// ============================================================
const VERDICTS = [
  {
    id: 'adorable',
    choice: 'Guilty of being adorable.',
    reply: { speaker: 'Beatrice', text: 'The court is wise. The court may now pet me.' },
    ending: 'Marice: "Verdict: guilty on three counts of being adorable. Sentence: dinner on time, forever — and snuggles, effective immediately."'
  },
  {
    id: 'snuggles',
    choice: 'Guilty — life sentence in my lap.',
    reply: { speaker: 'Beatrice', text: 'A harsh sentence. We accept. Unanimously. *three cats begin purring at once*' },
    ending: 'Marice: "Guilty as charged. The sentence is life... in my lap. No parole. Purring is mandatory."'
  },
  {
    id: 'dismissed',
    choice: "Case dismissed. (Dinner's at six. SHARP.)",
    reply: { speaker: 'Beatrice', text: 'Six. Sharp. ...We shall see.' },
    ending: 'Marice: "Case dismissed on grounds of extreme cuteness. But dinner is at SIX. Sharp. We are not doing this again."'
  }
];
