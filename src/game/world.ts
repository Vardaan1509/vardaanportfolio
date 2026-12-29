// Tile maps: the town, and the University of Waterloo campus you reach
// through the university's front door.

export const TILE_SIZE = 40;

export type Direction = 0 | 1 | 2 | 3; // down, up, left, right

export type TileType =
  | "grass"
  | "grassTuft"
  | "path"
  | "water"
  | "tree"
  | "flower"
  | "sign"
  | "tallGrass"
  | "buildingRoofTop"
  | "buildingRoofBase"
  | "buildingWall"
  | "buildingWindow"
  | "buildingDoor";

export type MapId = "town" | "uw";

export interface Building {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  roofColor: string;
  roofShadow: string;
  wallColor: string;
  wallShadow: string;
}

// Walking into (x, y) moves the player to another map.
export interface Warp {
  x: number;
  y: number;
  to: MapId;
  toX: number;
  toY: number;
  facing: Direction;
}

export interface Sign {
  x: number;
  y: number;
  text: string;
}

export interface GameMap {
  id: MapId;
  name: string; // shown when you enter the map
  width: number;
  height: number;
  tiles: TileType[][];
  buildings: Building[];
  warps: Warp[];
  signs: Sign[];
  background: string; // fill colour around the map when it's smaller than the screen
}

// ============ BUILDING HELPERS ============

const doorOf = (b: Building) => ({ x: b.x + Math.floor(b.w / 2), y: b.y + b.h - 1 });

// A grass field with a ring of trees, plus helpers for painting onto it.
const createField = (width: number, height: number) => {
  const tiles: TileType[][] = Array.from({ length: height }, (_, y) =>
    Array.from({ length: width }, (_, x) =>
      x === 0 || y === 0 || x === width - 1 || y === height - 1 ? "tree" : "grass"
    )
  );
  const inside = (x: number, y: number) => x > 0 && y > 0 && x < width - 1 && y < height - 1;
  const fillRect = (x: number, y: number, w: number, h: number, tile: TileType) => {
    for (let ty = y; ty < y + h; ty++) {
      for (let tx = x; tx < x + w; tx++) if (inside(tx, ty)) tiles[ty][tx] = tile;
    }
  };
  const setOnGrass = (spots: [number, number][], tile: TileType) => {
    for (const [x, y] of spots) if (tiles[y]?.[x] === "grass") tiles[y][x] = tile;
  };
  // Two rows of roof, walls with a window either side, and a door at the
  // bottom middle.
  const paintBuilding = (b: Building) => {
    const door = doorOf(b);
    for (let dy = 0; dy < b.h; dy++) {
      for (let dx = 0; dx < b.w; dx++) {
        const x = b.x + dx;
        const y = b.y + dy;
        if (dy === 0) tiles[y][x] = "buildingRoofTop";
        else if (dy === 1) tiles[y][x] = "buildingRoofBase";
        else if (x === door.x && y === door.y) tiles[y][x] = "buildingDoor";
        else if (dy === b.h - 2 && (dx === 1 || dx === b.w - 2)) tiles[y][x] = "buildingWindow";
        else tiles[y][x] = "buildingWall";
      }
    }
  };
  return { tiles, fillRect, setOnGrass, paintBuilding };
};

// ============ TOWN ============

const TOWN_W = 40;
const TOWN_H = 30;
const TOWN_PATH_Y = 13;

const townBuildings: Building[] = [
  {
    x: 4, y: 3, w: 5, h: 4,
    label: "APi Group HQ",
    roofColor: "#e88a4a", roofShadow: "#a85220", wallColor: "#f0dcb4", wallShadow: "#a88860",
  },
  {
    x: 17, y: 3, w: 6, h: 4,
    label: "University of Waterloo",
    roofColor: "#c86868", roofShadow: "#803838", wallColor: "#e8dcc4", wallShadow: "#907864",
  },
  {
    x: 31, y: 3, w: 5, h: 4,
    label: "Bharat Denim",
    roofColor: "#8878b8", roofShadow: "#504878", wallColor: "#eee0e8", wallShadow: "#8878a0",
  },
  {
    x: 17, y: 16, w: 6, h: 4,
    label: "Hackathon Arena",
    roofColor: "#e8a860", roofShadow: "#a06830", wallColor: "#f0d8a8", wallShadow: "#a88060",
  },
];

const UNIVERSITY_DOOR = doorOf(townBuildings[1]);

export const SPAWN = { x: 20, y: 14, facing: 0 as Direction };

const generateTown = (): TileType[][] => {
  const { tiles, fillRect, setOnGrass, paintBuilding } = createField(TOWN_W, TOWN_H);

  // Main path across the middle, with a path from each building to it.
  fillRect(1, TOWN_PATH_Y, TOWN_W - 2, 2, "path");
  for (const b of townBuildings) {
    const door = doorOf(b);
    if (b.y < TOWN_PATH_Y) fillRect(door.x, door.y + 1, 1, TOWN_PATH_Y - (door.y + 1), "path");
    else fillRect(door.x, TOWN_PATH_Y + 2, 1, b.y - (TOWN_PATH_Y + 2), "path");
  }

  fillRect(24, 8, 4, 3, "water");

  // Tall grass encounter zones
  fillRect(3, 21, 10, 6, "tallGrass");
  fillRect(27, 21, 10, 6, "tallGrass");
  fillRect(15, 21, 8, 3, "tallGrass");

  setOnGrass(
    [
      [2, 10], [3, 10], [2, 11], [10, 11], [11, 11], [14, 10], [15, 10], [29, 11], [30, 11],
      [35, 10], [36, 10], [35, 11], [2, 17], [3, 17], [2, 18], [12, 18], [13, 18], [24, 17],
      [25, 17], [37, 18], [36, 18], [5, 28], [6, 28], [34, 28], [35, 28],
    ],
    "flower"
  );
  setOnGrass([[10, 5], [22, 5], [14, 12], [26, 12], [4, 19], [33, 19], [8, 25], [30, 25]], "grassTuft");
  for (const b of townBuildings) paintBuilding(b);
  setOnGrass([[21, 12], [10, 15], [30, 15]], "sign");

  // Hidden dev room: a clearing in the south-east corner, reached through a
  // single tile of tall grass between two lines of trees.
  for (const [x, y] of [[33, 26], [37, 26], [34, 27], [36, 27], [33, 28], [37, 28]]) tiles[y][x] = "tree";
  tiles[27][35] = "tallGrass";

  return tiles;
};

// ============ UNIVERSITY OF WATERLOO ============

const UW_W = 34;
const UW_H = 24;
const UW_PATH_Y = 12;

const uwBuildings: Building[] = [
  {
    x: 3, y: 3, w: 6, h: 4,
    label: "MC",
    roofColor: "#9a9aa6", roofShadow: "#5c5c6a", wallColor: "#dcd8cc", wallShadow: "#8c887c",
  },
  {
    x: 14, y: 3, w: 6, h: 4,
    label: "E7",
    roofColor: "#4f8fc0", roofShadow: "#2c5a85", wallColor: "#e4ebf0", wallShadow: "#8898a8",
  },
  {
    x: 25, y: 3, w: 6, h: 4,
    label: "SLC",
    roofColor: "#e8a860", roofShadow: "#a06830", wallColor: "#f0d8a8", wallShadow: "#a88060",
  },
];

// The way back to town is a gap in the trees at the bottom of the campus.
const UW_GATE = { x: 17, y: UW_H - 1 };

const generateUW = (): TileType[][] => {
  const { tiles, fillRect, setOnGrass, paintBuilding } = createField(UW_W, UW_H);

  fillRect(1, UW_PATH_Y, UW_W - 2, 2, "path");
  for (const b of uwBuildings) {
    const door = doorOf(b);
    fillRect(door.x, door.y + 1, 1, UW_PATH_Y - (door.y + 1), "path");
  }
  fillRect(UW_GATE.x, UW_PATH_Y + 2, 1, UW_GATE.y - (UW_PATH_Y + 2), "path");
  tiles[UW_GATE.y][UW_GATE.x] = "path";

  fillRect(4, 16, 4, 3, "water");

  setOnGrass(
    [
      [2, 8], [3, 8], [2, 9], [11, 8], [12, 8], [22, 8], [23, 8], [31, 8], [32, 9],
      [2, 20], [3, 20], [10, 20], [11, 21], [23, 20], [24, 20], [30, 21], [31, 20],
    ],
    "flower"
  );
  setOnGrass([[10, 5], [22, 5], [13, 16], [21, 15], [28, 19], [6, 21]], "grassTuft");
  for (const [x, y] of [[12, 17], [13, 18], [12, 19], [29, 15], [30, 16]]) tiles[y][x] = "tree";
  for (const b of uwBuildings) paintBuilding(b);
  setOnGrass([[16, 21]], "sign");

  return tiles;
};

// ============ MAPS ============

export const MAPS: Record<MapId, GameMap> = {
  town: {
    id: "town",
    name: "Vardaan's World",
    width: TOWN_W,
    height: TOWN_H,
    tiles: generateTown(),
    buildings: townBuildings,
    warps: [
      { x: UNIVERSITY_DOOR.x, y: UNIVERSITY_DOOR.y, to: "uw", toX: UW_GATE.x, toY: UW_GATE.y - 1, facing: 1 },
    ],
    signs: [
      { x: 21, y: 12, text: "North: University of Waterloo. The doors are open." },
      { x: 10, y: 15, text: "West: APi Group HQ. South: tall grass, watch out for wild Pokemon." },
      { x: 30, y: 15, text: "East: Bharat Denim. South: the Hackathon Arena." },
    ],
    background: "#0f172a",
  },
  uw: {
    id: "uw",
    name: "University of Waterloo",
    width: UW_W,
    height: UW_H,
    tiles: generateUW(),
    buildings: uwBuildings,
    warps: [
      { x: UW_GATE.x, y: UW_GATE.y, to: "town", toX: UNIVERSITY_DOOR.x, toY: UNIVERSITY_DOOR.y + 1, facing: 0 },
    ],
    signs: [{ x: 16, y: 21, text: "University of Waterloo. MC, E7 and SLC are up ahead." }],
    background: "#0f172a",
  },
};

// ============ RULES ============

const WALKABLE = new Set<TileType>(["grass", "grassTuft", "path", "flower", "tallGrass"]);

export const isSolid = (tile: TileType): boolean => !WALKABLE.has(tile);

export const isTallGrass = (tile: TileType): boolean => tile === "tallGrass";

export const buildingAt = (map: GameMap, x: number, y: number): Building | undefined =>
  map.buildings.find((b) => x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h);

export const warpAt = (map: GameMap, x: number, y: number): Warp | undefined =>
  map.warps.find((w) => w.x === x && w.y === y);

// Shown when the player walks into something they can't pass.
export const bumpMessage = (map: GameMap, x: number, y: number): string | null => {
  if (map.tiles[y]?.[x] !== "buildingDoor") return null;
  const b = buildingAt(map, x, y);
  return b ? `${b.label} is locked right now.` : "It's locked.";
};

// Shown when the player faces something and presses the action button.
export const examineMessage = (map: GameMap, x: number, y: number): string | null => {
  const tile = map.tiles[y]?.[x];
  if (tile === "sign") return map.signs.find((s) => s.x === x && s.y === y)?.text ?? null;
  if (tile === "water") return "A pond. The geese love it here.";
  return bumpMessage(map, x, y);
};

// Fail fast on layout mistakes, such as a warp that lands inside a wall.
const validateMaps = () => {
  const walkable = (id: MapId, x: number, y: number) => {
    const tile = MAPS[id].tiles[y]?.[x];
    return tile !== undefined && WALKABLE.has(tile);
  };
  for (const map of Object.values(MAPS)) {
    for (const w of map.warps) {
      if (!walkable(w.to, w.toX, w.toY)) {
        throw new Error(`Warp from ${map.id} ${w.x},${w.y} lands on a solid tile in ${w.to}`);
      }
    }
    for (const s of map.signs) {
      if (map.tiles[s.y][s.x] !== "sign") throw new Error(`Sign text in ${map.id} at ${s.x},${s.y} has no sign`);
    }
  }
  if (!walkable("town", SPAWN.x, SPAWN.y)) throw new Error("Spawn is on a solid tile");
};
validateMaps();
