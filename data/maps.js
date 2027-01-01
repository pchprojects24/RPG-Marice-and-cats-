/*
 * maps.js — Map data for Marice & Cats: The Great Treat Heist
 *
 * Each floor is a 2D tile grid.
 * Tile legend:
 *   0 = floor (walkable)
 *   1 = wall
 *   2 = furniture / blocked object
 *   3 = door / transition tile
 *   4 = interactable object (check interactables array for details)
 *   5 = stairs
 *   6 = half-wall / counter top (blocked)
 *
 * Maps are 20 columns x 15 rows (each tile is 24x24 on a 480x360 canvas).
 * Interactables reference (row, col) positions.
 */

const TILE_SIZE = 24;
const MAP_COLS = 20;
const MAP_ROWS = 15;

// Tile type constants
const T = {
  FLOOR: 0,
  WALL: 1,
  FURNITURE: 2,
  DOOR: 3,
  INTERACT: 4,
  STAIRS: 5,
  COUNTER: 6
};

// Color palette for rendering tiles
const TILE_COLORS = {
  // Main floor
  main: {
    [T.FLOOR]: '#d4b896',    // warm wood floor
    [T.WALL]: '#6b4226',     // dark wood wall
    [T.FURNITURE]: '#8B6914', // furniture brown
    [T.DOOR]: '#4a7c59',     // green door
    [T.INTERACT]: '#d4b896', // same as floor (object drawn on top)
    [T.STAIRS]: '#a0522d',   // stair brown
    [T.COUNTER]: '#7a5c3a'   // countertop
  },
  // Basement
  basement: {
    [T.FLOOR]: '#9e9e9e',    // concrete gray
    [T.WALL]: '#5d4e37',     // dark wall
    [T.FURNITURE]: '#6d6d6d', // dark furniture
    [T.DOOR]: '#4a7c59',
    [T.INTERACT]: '#9e9e9e',
    [T.STAIRS]: '#a0522d',
    [T.COUNTER]: '#7a7a7a'
  },
  // Upstairs
  upstairs: {
    [T.FLOOR]: '#c9a87c',    // lighter wood
    [T.WALL]: '#6b4226',
    [T.FURNITURE]: '#8B6914',
    [T.DOOR]: '#4a7c59',
    [T.INTERACT]: '#c9a87c',
    [T.STAIRS]: '#a0522d',
    [T.COUNTER]: '#7a5c3a'
  },
  // Outside / front entry
  outside: {
    [T.FLOOR]: '#c4baa6',    // concrete walkway
    [T.WALL]: '#c9b08a',     // house siding
    [T.FURNITURE]: '#5a4a3a',
    [T.DOOR]: '#6b3a1f',     // front door wood
    [T.INTERACT]: '#3d3d3d', // street asphalt
    [T.STAIRS]: '#a0522d',
    [T.COUNTER]: '#4a8c3f'   // lawn green
  },
  // Backyard garden (mostly custom-rendered like the outside map)
  garden: {
    [T.FLOOR]: '#4a8c3f',    // lawn green
    [T.WALL]: '#9a7448',     // fence wood
    [T.FURNITURE]: '#7a5a3a',
    [T.DOOR]: '#87CEEB',     // sliding glass door
    [T.INTERACT]: '#4a8c3f',
    [T.STAIRS]: '#a0522d',
    [T.COUNTER]: '#6b4a2e'   // garden bed soil
  }
};

// ============================================================
// OUTSIDE MAP (20x15)
// Front entry only, focused on Marice's house access
// ============================================================
const outsideGrid = [
  [6,6,6,6,1,1,1,1,1,1,1,1,1,1,1,1,6,6,6,6],
  [6,6,6,6,1,1,1,1,1,1,1,1,1,1,1,1,6,6,6,6],
  [6,6,6,6,1,1,1,1,1,3,1,1,1,1,1,1,6,6,6,6],
  [6,6,6,6,1,1,1,4,0,0,0,4,1,1,1,1,6,6,6,6],
  [6,6,6,6,6,6,6,6,0,4,0,6,6,6,6,6,6,6,6,6],
  [6,6,6,6,6,6,6,6,6,0,0,6,6,6,6,6,6,6,6,6],
  [6,6,6,6,6,6,6,6,6,0,0,6,6,6,6,6,6,6,6,6],
  [6,6,6,6,6,6,6,6,6,0,0,6,6,6,6,6,6,6,6,6],
  [6,6,6,6,6,6,6,6,6,0,0,6,6,6,6,6,6,6,6,6],
  [6,6,6,6,6,6,6,6,6,0,0,6,6,6,6,6,6,6,6,6],
  [6,6,6,6,6,6,6,6,6,0,0,6,6,6,6,6,6,6,6,6],
  [6,6,6,6,6,6,0,4,0,0,0,0,0,0,6,6,6,6,6,6],
  [4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4],
  [4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4],
  [4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4]
];

const outsideInteractables = [
  { row: 2, col: 9, type: 'front_door', label: 'Front Door', sprite: 'door_locked' },
  { row: 4, col: 9, type: 'riddle_board', label: 'House Rules Plaque', sprite: 'board' },
  { row: 3, col: 7, type: 'welcome_mat', label: 'Welcome Mat', sprite: 'generic' },
  { row: 3, col: 11, type: 'porch_light', label: 'Porch Light', sprite: 'generic' },
  { row: 5, col: 8, type: 'flower_bed', label: 'Flower Bed', sprite: 'flowers' },
  { row: 5, col: 11, type: 'flower_bed', label: 'Flower Bed', sprite: 'flowers' },
  { row: 11, col: 14, type: 'mailbox', label: 'Mailbox', sprite: 'mailbox' },
  { row: 11, col: 7, type: 'diary_page_home', label: 'Crumpled Page', sprite: 'page' },
];

const outsideStart = { row: 12, col: 9 };

// ============================================================
// BACKYARD GARDEN MAP (20x15)
// Unlocked after the snuggle-pile ending via the dining room
// sliding door. Layout:
//   Top: back of the house with the sliding patio door
//   Rows 3-4: wooden deck/patio (center)
//   Left: vegetable patch (raised beds) + garden shed
//   Right: bird feeder + catio against the fence
//   Fence all around the lawn
// ============================================================
const gardenGrid = [
  // Row 0: house roof
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  // Row 1: house siding with windows
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  // Row 2: siding + sliding patio door back into the dining room
  [1,1,1,1,1,1,1,1,1,3,1,1,1,1,1,1,1,1,1,1],
  // Row 3: deck (patio table at col 12)
  [1,0,0,0,0,0,0,0,0,0,0,0,4,0,0,0,0,0,0,1],
  // Row 4: deck (garden bench at col 6)
  [1,0,0,0,0,0,4,0,0,0,0,0,0,0,0,0,0,0,0,1],
  // Row 5: lawn (compost bin col 1, bird feeder col 16)
  [1,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,4,0,0,1],
  // Row 6: raised beds cols 2-4 (vegetable patch interact at col 3)
  [1,0,6,4,6,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  // Row 7: raised beds + bird bath (col 10)
  [1,0,6,6,6,0,0,0,0,0,4,0,0,0,0,0,0,0,0,1],
  // Row 8: open lawn
  [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  // Row 9: catio against right fence (interact at col 17)
  [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,4,2,1],
  // Row 10: catio bottom
  [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,2,2,1],
  // Row 11: shed body cols 2-4 (garden gnome col 8)
  [1,0,2,2,2,0,0,0,4,0,0,0,0,0,0,0,0,0,0,1],
  // Row 12: shed front with door (col 3)
  [1,0,2,4,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  // Row 13: flower beds along the bottom fence
  [1,0,0,0,0,0,4,0,0,0,0,0,0,4,0,0,0,0,0,1],
  // Row 14: bottom fence
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

const gardenInteractables = [
  // Sliding door back into the dining room
  { row: 2, col: 9, type: 'garden_house_door', label: 'Sliding Door', sprite: 'sliding_door' },

  // Deck / patio
  { row: 3, col: 12, type: 'patio_table', label: 'Patio Table', sprite: 'generic', dialogueKey: 'patio_table' },
  { row: 4, col: 6, type: 'garden_bench', label: 'Garden Bench', sprite: 'bench' },

  // Lawn features
  { row: 5, col: 1, type: 'compost_bin', label: 'Compost Bin', sprite: 'generic', dialogueKey: 'compost_bin' },
  { row: 5, col: 16, type: 'bird_feeder', label: 'Bird Feeder', sprite: 'generic', dialogueKey: 'bird_feeder' },
  { row: 6, col: 3, type: 'vegetable_patch', label: 'Vegetable Patch', sprite: 'generic', dialogueKey: 'vegetable_patch' },
  { row: 7, col: 10, type: 'bird_bath', label: 'Bird Bath', sprite: 'generic' },
  { row: 11, col: 8, type: 'garden_gnome', label: 'Garden Gnome', sprite: 'gnome' },

  // Catio against the right fence
  { row: 9, col: 17, type: 'catio', label: 'Catio', sprite: 'generic', dialogueKey: 'catio' },

  // Shed door
  { row: 12, col: 3, type: 'garden_shed', label: 'Garden Shed', sprite: 'generic', dialogueKey: 'garden_shed' },

  // Flower beds by the bottom fence
  { row: 13, col: 6, type: 'flower_bed', label: 'Flower Bed', sprite: 'flowers' },
  { row: 13, col: 13, type: 'flower_bed', label: 'Flower Bed', sprite: 'flowers' },
];

const gardenStart = { row: 3, col: 9 };

// ============================================================
// MAIN FLOOR MAP (20x15)
// Layout:
//   Top: Kitchen (left) | Dining Room (right, has sliding door)
//   Middle: Half-bath (left) | Living Room (center) | Basement door (right of kitchen)
//   Stairs in center area
// ============================================================
const mainFloorGrid = [
  // Row 0: top wall
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  // Row 1: kitchen top wall + dining room top wall
  [1,6,6,6,6,6,6,6,1,0,0,0,0,0,0,0,0,0,0,1],
  // Row 2: kitchen cupboard wall
  [1,4,4,4,4,6,6,4,1,0,0,0,4,0,0,0,0,0,0,1],
  // Row 3: kitchen floor + dining room
  [1,4,0,0,0,4,4,0,1,2,2,4,0,0,4,0,0,0,0,1],
  // Row 4: kitchen floor + kitchen island (col 6 = tipped treat jar) + dining passage
  // (col 7 is open floor so the sink and coffee station can be reached)
  [1,0,0,0,0,6,4,0,1,2,2,0,0,0,0,0,0,0,0,1],
  // Row 5: kitchen/living divider wall with opening
  [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,1],
  // Row 6: living room area + basement door
  [1,0,0,2,0,0,4,0,0,0,5,5,0,0,0,4,4,0,1,1],
  // Row 7: living room - sofa area
  [1,0,0,2,0,0,4,0,0,0,5,5,0,0,0,0,0,0,4,1],
  // Row 8: living room (cols 3-5 = sofa, col 5 is the blanket cushion)
  [1,0,4,2,2,4,0,0,0,0,0,0,0,0,0,0,2,0,1,1],
  // Row 9: living room / half-bath divider (door moved to east wall)
  [1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  // Row 10: half-bath (col 4 = hidden diary page)
  [1,2,0,0,4,1,0,0,0,0,0,0,2,2,0,0,0,0,0,1],
  // Row 11: half-bath (door on east wall)
  [1,2,0,0,0,3,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  // Row 12: half-bath bottom + living room
  [1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  // Row 13: bottom area
  [1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  // Row 14: bottom wall (col 9 = front door)
  [1,1,1,1,1,1,1,1,1,3,1,1,1,1,1,1,1,1,1,1]
];

const mainFloorInteractables = [
  // Back out to the porch and front yard
  { row: 14, col: 9, type: 'house_front_door', label: 'Front Door', sprite: 'generic' },

  // Kitchen appliances
  { row: 3, col: 1, type: 'fridge', label: 'Fridge', sprite: 'fridge', dialogueKey: 'fridge' },
  // Kitchen cupboards (row 2, cols 1-4)
  // The first one sits behind the fridge, so it is only scenery.
  { row: 2, col: 1, type: 'cupboard_empty', label: 'Cupboard', sprite: 'cupboard', unreachable: true },
  { row: 2, col: 2, type: 'cupboard_purrpops', label: 'Cupboard', sprite: 'cupboard_treat' },
  { row: 2, col: 3, type: 'cupboard_empty', label: 'Cupboard', sprite: 'cupboard' },
  { row: 2, col: 4, type: 'cupboard_feast', label: 'Cupboard', sprite: 'cupboard_food' },
  { row: 3, col: 5, type: 'stove', label: 'Stove', sprite: 'stove', dialogueKey: 'stove' },
  { row: 3, col: 6, type: 'kitchen_sink', label: 'Sink', sprite: 'sink', dialogueKey: 'kitchen_sink' },
  { row: 2, col: 7, type: 'coffee_station', label: 'Coffee Station', sprite: 'coffee', dialogueKey: 'coffee_station' },

  // Additional kitchen items
  { row: 4, col: 1, type: 'microwave', label: 'Microwave', sprite: 'microwave', dialogueKey: 'microwave' },
  { row: 4, col: 3, type: 'trash_can', label: 'Trash Can', sprite: 'trash', dialogueKey: 'trash_can' },

  // Alice on cat tree in dining room (near sliding door)
  { row: 3, col: 14, type: 'cat_alice', label: 'Alice', sprite: 'cat_alice' },

  // Dining room: table (furniture tiles 3-4 / 9-10) with a pulled-out chair,
  // and the pet cam that someone turned to face the wall.
  { row: 3, col: 11, type: 'dining_table', label: 'Dining Table', sprite: 'dining', dialogueKey: 'dining_table' },
  { row: 2, col: 12, type: 'pet_cam', label: 'Pet Cam', sprite: 'generic' },

  // The scene of the crime: the treat jar, tipped over on the kitchen island
  { row: 4, col: 6, type: 'treat_jar', label: 'Treat Jar', sprite: 'generic' },
  { row: 4, col: 14, type: 'china_cabinet', label: 'China Cabinet', sprite: 'cabinet', dialogueKey: 'china_cabinet' },
  { row: 4, col: 16, type: 'plant', label: 'Potted Plant', sprite: 'plant', dialogueKey: 'plant' },

  // Sliding door (right side of dining room) — opens onto the backyard
  // garden once the snuggle pile ending has been reached.
  { row: 5, col: 18, type: 'sliding_door', label: 'Sliding Door', sprite: 'sliding_door' },

  // Living room decor - more detailed
  { row: 6, col: 6, type: 'floor_lamp', label: 'Floor Lamp', sprite: 'lamp', dialogueKey: 'floor_lamp' },
  { row: 7, col: 6, type: 'coffee_table', label: 'Coffee Table', sprite: 'coffee_table', dialogueKey: 'coffee_table' },
  { row: 6, col: 15, type: 'tv', label: 'TV Console', sprite: 'tv', dialogueKey: 'tv' },
  { row: 8, col: 2, type: 'bookshelf', label: 'Bookshelf', sprite: 'bookshelf', dialogueKey: 'bookshelf' },
  { row: 6, col: 16, type: 'cat_toy_feather_wand', label: 'Behind the TV', sprite: 'generic' },
  { row: 8, col: 16, type: 'reading_chair', label: 'Reading Chair', sprite: 'chair', dialogueKey: 'reading_chair' },

  // Sofa with blanket (living room) - hides basement key
  { row: 8, col: 5, type: 'sofa_blanket', label: 'Sofa', sprite: 'sofa' },

  // Basement door (right side, off kitchen area)
  { row: 7, col: 18, type: 'basement_door', label: 'Basement Door', sprite: 'door_locked' },

  // Half-bath additional items
  { row: 10, col: 4, type: 'diary_page_alice', label: 'Diary Page', sprite: 'page' },
  { row: 11, col: 1, type: 'bathroom_mirror', label: 'Bathroom Mirror', sprite: 'generic' },

  // The keyboard in the living room (two tiles wide)
  { row: 10, col: 12, type: 'piano', label: 'Piano', sprite: 'generic' },
  { row: 10, col: 13, type: 'piano', label: 'Piano', sprite: 'generic' },
];

// Stairs position for main floor
const mainFloorStairs = {
  // Going down to basement - the basement door interactable
  toBasement: { row: 7, col: 18, requires: 'basement_key' },
  // Going up - stair tiles, blocked by laundry
  toUpstairs: { rows: [6,7], cols: [10,11], requires: 'laundry_cleared' }
};

// Player start position on main floor
const mainFloorStart = { row: 8, col: 9 };


// ============================================================
// BASEMENT MAP (20x15)
// Layout:
//   Stairs at top-left
//   Lobby area
//   Recreation room (right side, has treadmill with Olive)
//   Washroom (bottom-left)
// ============================================================
const basementGrid = [
  // Row 0
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  // Row 1: stairs landing + lobby
  [1,5,5,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1],
  // Row 2
  [1,5,5,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1],
  // Row 3: lobby (col 14 = futon, interactable)
  [1,0,0,0,0,0,0,0,0,0,0,0,0,0,4,0,2,0,0,1],
  // Row 4: basement lobby (col 4 = cat toy)
  [1,0,0,0,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  // Row 5: lobby / rec room divider
  [1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1],
  // Row 6: washroom area + rec room
  [1,1,1,1,3,1,1,1,1,1,0,0,4,0,0,0,0,0,0,1],
  // Row 7: washroom
  [1,2,0,0,0,0,0,0,0,1,0,0,0,0,0,0,2,0,0,1],
  // Row 8
  [1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1],
  // Row 9: washroom with fixtures
  [1,0,0,2,0,0,2,0,0,1,0,0,0,2,2,2,0,0,0,1],
  // Row 10
  [1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1],
  // Row 11
  [1,2,0,0,0,0,0,2,0,1,0,0,0,0,0,2,0,0,0,1],
  // Row 12 (col 17 = hidden diary page)
  [1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,4,0,1],
  // Row 13
  [1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1],
  // Row 14
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

const basementInteractables = [
  // Olive under treadmill in rec room
  { row: 6, col: 12, type: 'cat_olive', label: 'Olive', sprite: 'cat_olive' },
  // Futon in rec room (decorative)
  { row: 3, col: 14, type: 'futon', label: 'Futon', sprite: 'futon' },

  // Gym equipment in rec room
  { row: 4, col: 12, type: 'exercise_bike', label: 'Exercise Bike', sprite: 'bike' },

  // Storage/Laundry area
  { row: 3, col: 3, type: 'storage_box', label: 'Storage Box', sprite: 'box' },
  { row: 4, col: 4, type: 'cat_toy_jingle_ball', label: 'Under boxes', sprite: 'generic' },
  { row: 4, col: 5, type: 'washer', label: 'Washing Machine', sprite: 'washer' },
  { row: 4, col: 6, type: 'dryer', label: 'Dryer', sprite: 'dryer' },
  { row: 5, col: 3, type: 'laundry_basket_storage', label: 'Laundry Basket', sprite: 'basket' },

  // Rec room entertainment
  { row: 7, col: 12, type: 'pool_table', label: 'Pool Table', sprite: 'pool' },
  { row: 8, col: 16, type: 'mini_fridge', label: 'Mini Fridge', sprite: 'mini_fridge' },
  { row: 9, col: 13, type: 'gaming_setup', label: 'Gaming Setup', sprite: 'gaming' },

  // Washroom items
  { row: 10, col: 3, type: 'bathroom_cabinet', label: 'Bathroom Cabinet', sprite: 'cabinet' },

  // Misc basement items
  { row: 12, col: 4, type: 'tool_bench', label: 'Tool Bench', sprite: 'tools' },
  { row: 13, col: 7, type: 'water_heater', label: 'Water Heater', sprite: 'heater' },
  { row: 10, col: 15, type: 'bookshelf_basement', label: 'Bookshelf', sprite: 'bookshelf' },
  { row: 12, col: 17, type: 'diary_page_olive', label: 'Diary Page', sprite: 'page' },
  { row: 3, col: 16, type: 'weights', label: 'Weight Bench', sprite: 'generic' },
  { row: 7, col: 16, type: 'dumbbells', label: 'Dumbbells', sprite: 'generic' },
  { row: 7, col: 1, type: 'cleaning_supplies', label: 'Cleaning Supplies', sprite: 'generic' },
  { row: 11, col: 7, type: 'towel_rack', label: 'Towels', sprite: 'generic' },
  { row: 11, col: 15, type: 'beanbag', label: 'Beanbag', sprite: 'generic' },
];

const basementStairs = {
  toMain: { rows: [1,2], cols: [1,2] }
};

const basementStart = { row: 3, col: 7 };


// ============================================================
// UPSTAIRS MAP (20x15)
// Layout:
//   Stairs at bottom-center
//   Main bedroom (top-left)
//   Guest bedroom (top-right, Beatrice here)
//   Office (bottom-left)
//   Full washroom (bottom-right)
// ============================================================
const upstairsGrid = [
  // Row 0
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  // Row 1: main bedroom + guest bedroom (col 2 = hidden diary page)
  [1,0,4,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1],
  // Row 2: beds
  [1,0,2,2,0,0,0,0,0,1,0,0,0,0,0,4,2,0,0,1],
  // Row 3
  [1,0,0,0,0,0,0,2,0,1,0,0,0,0,0,0,0,2,0,1],
  // Row 4
  [1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1],
  // Row 5: divider walls with doors
  [1,0,0,0,0,0,0,0,0,3,0,0,0,0,0,0,0,0,0,1],
  // Row 6: hallway
  [1,1,1,3,1,1,0,0,0,1,0,0,0,1,1,3,1,1,1,1],
  // Row 7: office + hallway + washroom
  [1,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,1],
  // Row 8: office with desk
  [1,0,0,2,0,1,0,0,0,0,0,0,0,1,0,0,0,2,0,1],
  // Row 9
  [1,0,0,2,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,1],
  // Row 10: office (col 3 = desk drawer hiding the laser pointer)
  [1,0,0,4,0,1,0,0,0,0,0,0,0,1,2,0,0,0,0,1],
  // Row 11
  [1,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,2,0,0,1],
  // Row 12: stairs
  [1,0,0,0,0,1,0,0,5,5,0,0,0,1,0,0,0,0,0,1],
  // Row 13: stairs
  [1,0,0,0,0,1,0,0,5,5,0,0,0,1,0,0,0,0,0,1],
  // Row 14
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

const upstairsInteractables = [
  // Beatrice on bed in guest bedroom
  { row: 2, col: 15, type: 'cat_beatrice', label: 'Beatrice', sprite: 'cat_beatrice' },

  // Main bedroom items
  { row: 3, col: 2, type: 'nightstand', label: 'Nightstand', sprite: 'nightstand' },
  { row: 3, col: 4, type: 'dresser', label: 'Dresser', sprite: 'dresser' },
  { row: 4, col: 3, type: 'jewelry_box', label: 'Jewelry Box', sprite: 'jewelry' },
  { row: 1, col: 6, type: 'wardrobe', label: 'Wardrobe', sprite: 'wardrobe' },

  // Guest bedroom items
  { row: 1, col: 14, type: 'bedside_lamp', label: 'Bedside Lamp', sprite: 'lamp' },
  { row: 3, col: 17, type: 'guest_dresser', label: 'Dresser', sprite: 'dresser' },

  // Office items
  { row: 7, col: 1, type: 'filing_cabinet', label: 'Filing Cabinet', sprite: 'files' },
  { row: 10, col: 3, type: 'cat_toy_laser_pointer', label: 'Desk Drawer', sprite: 'generic' },
  { row: 10, col: 2, type: 'office_chair', label: 'Office Chair', sprite: 'chair' },
  { row: 7, col: 4, type: 'printer', label: 'Printer', sprite: 'printer' },
  { row: 11, col: 3, type: 'bookcase', label: 'Bookcase', sprite: 'bookcase' },

  // Washroom items
  { row: 9, col: 17, type: 'medicine_cabinet', label: 'Medicine Cabinet', sprite: 'medicine' },

  // Hallway items
  { row: 7, col: 7, type: 'hallway_table', label: 'Console Table', sprite: 'table' },
  { row: 7, col: 10, type: 'plant_hallway', label: 'Potted Plant', sprite: 'plant' },
  { row: 4, col: 11, type: 'linen_closet', label: 'Linen Closet', sprite: 'closet' },
  { row: 1, col: 2, type: 'diary_page_beatrice', label: 'Under the Pillow', sprite: 'page' },
  { row: 2, col: 2, type: 'my_bed', label: 'My Bed', sprite: 'generic' },
  { row: 2, col: 3, type: 'my_bed', label: 'My Bed', sprite: 'generic' },
  { row: 3, col: 7, type: 'cozy_bed', label: 'Cat Bed', sprite: 'generic' },
  { row: 8, col: 3, type: 'computer', label: 'Computer', sprite: 'generic' },
  { row: 9, col: 3, type: 'computer', label: 'Computer', sprite: 'generic' },
  { row: 10, col: 14, type: 'bathroom_mirror', label: 'Bathroom Mirror', sprite: 'generic' },
  { row: 11, col: 16, type: 'bathtub', label: 'Bathtub', sprite: 'generic' },
];

const upstairsStairs = {
  toMain: { rows: [12,13], cols: [8,9] }
};

const upstairsStart = { row: 11, col: 8 };


// ============================================================
// Floor data export
// ============================================================
const FLOORS = {
  outside: {
    grid: outsideGrid,
    interactables: outsideInteractables,
    stairs: {},
    start: outsideStart,
    palette: TILE_COLORS.outside,
    name: 'Front Entry'
  },
  main: {
    grid: mainFloorGrid,
    interactables: mainFloorInteractables,
    stairs: mainFloorStairs,
    start: mainFloorStart,
    palette: TILE_COLORS.main,
    name: 'Main Floor'
  },
  basement: {
    grid: basementGrid,
    interactables: basementInteractables,
    stairs: basementStairs,
    start: basementStart,
    palette: TILE_COLORS.basement,
    name: 'Basement'
  },
  upstairs: {
    grid: upstairsGrid,
    interactables: upstairsInteractables,
    stairs: upstairsStairs,
    start: upstairsStart,
    palette: TILE_COLORS.upstairs,
    name: 'Upstairs'
  },
  garden: {
    grid: gardenGrid,
    interactables: gardenInteractables,
    stairs: {},
    start: gardenStart,
    palette: TILE_COLORS.garden,
    name: 'Backyard Garden'
  }
};

// Room label data for rendering room names on the map
const ROOM_LABELS = {
  main: [
    { text: 'Kitchen', row: 3, col: 3 },
    { text: 'Dining Room', row: 1, col: 15 },
    { text: 'Living Room', row: 13, col: 15 },
    { text: 'Half-Bath', row: 13, col: 2 },
  ],
  basement: [
    { text: 'Lobby', row: 1, col: 5 },
    { text: 'Rec Room', row: 1, col: 14 },
    { text: 'Washroom', row: 13, col: 4 },
  ],
  upstairs: [
    { text: 'Main Bedroom', row: 5, col: 4 },
    { text: 'Guest Bedroom', row: 1, col: 11 },
    { text: 'Office', row: 13, col: 2 },
    { text: 'Washroom', row: 13, col: 16 },
  ],
  outside: [
    { text: 'Front Yard', row: 7, col: 3 },
    { text: 'Porch', row: 3, col: 8 },
    { text: 'Street', row: 13, col: 8 },
  ],
  garden: [
    { text: 'Patio', row: 4, col: 8 },
    { text: 'Veggie Patch', row: 6, col: 3 },
    { text: 'Backyard', row: 9, col: 9 },
    { text: 'Catio', row: 9, col: 17 },
    { text: 'Shed', row: 11, col: 3 },
  ]
};
