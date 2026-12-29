// All game art, drawn in code in a bright Game Boy Advance overworld style.

import { TILE_SIZE, type Building, type Direction, type TileType } from "./world";
import type { PokemonSpecies } from "./pokemon";

const PIX = TILE_SIZE / 10;

const P = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  gx: number,
  gy: number,
  w: number,
  h: number,
  color: string
) => {
  ctx.fillStyle = color;
  ctx.fillRect(x + gx * PIX, y + gy * PIX, w * PIX, h * PIX);
};

// ============ GRASS FAMILY ============

const drawGrass = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
  ctx.fillStyle = "#78c850";
  ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
  const darker = "#5ea838";
  P(ctx, x, y, 1, 2, 1, 1, darker);
  P(ctx, x, y, 4, 1, 1, 1, darker);
  P(ctx, x, y, 7, 3, 1, 1, darker);
  P(ctx, x, y, 2, 5, 1, 1, darker);
  P(ctx, x, y, 5, 6, 1, 1, darker);
  P(ctx, x, y, 8, 7, 1, 1, darker);
  P(ctx, x, y, 0, 8, 1, 1, darker);
  P(ctx, x, y, 3, 3, 1, 1, "#98d868");
  P(ctx, x, y, 6, 8, 1, 1, "#98d868");
};

const drawGrassTuft = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
  drawGrass(ctx, x, y);
  // A small clump of taller blades
  P(ctx, x, y, 3, 4, 1, 3, "#387028");
  P(ctx, x, y, 4, 3, 1, 4, "#387028");
  P(ctx, x, y, 5, 4, 1, 3, "#387028");
  P(ctx, x, y, 4, 3, 1, 1, "#58a840");
};

const drawTallGrass = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
  // Darker, denser grass field (encounter zone)
  ctx.fillStyle = "#487830";
  ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
  // Vertical blade shapes suggesting height
  const blade = "#68a848";
  const bladeDark = "#305818";
  for (let i = 0; i < 5; i++) {
    P(ctx, x, y, i * 2, 2, 1, 6, blade);
    P(ctx, x, y, i * 2, 7, 1, 1, bladeDark);
  }
  for (let i = 0; i < 4; i++) {
    P(ctx, x, y, 1 + i * 2, 3, 1, 5, bladeDark);
    P(ctx, x, y, 1 + i * 2, 3, 1, 1, blade);
  }
  // Top edge highlight
  P(ctx, x, y, 0, 0, 10, 1, "#5a9038");
  P(ctx, x, y, 1, 0, 1, 1, "#78b850");
  P(ctx, x, y, 5, 0, 1, 1, "#78b850");
};

// ============ PATH / WATER ============

const drawPath = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
  ctx.fillStyle = "#e8c878";
  ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
  P(ctx, x, y, 2, 3, 1, 1, "#c8a858");
  P(ctx, x, y, 6, 6, 1, 1, "#c8a858");
  P(ctx, x, y, 5, 2, 1, 1, "#f0d888");
  P(ctx, x, y, 8, 5, 1, 1, "#f0d888");
};

const drawWater = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  animFrame: number
) => {
  ctx.fillStyle = "#3878c8";
  ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
  const off = animFrame === 0 ? 0 : 1;
  P(ctx, x, y, 1 + off, 2, 3, 1, "#5090d8");
  P(ctx, x, y, 5 + off, 6, 3, 1, "#5090d8");
  P(ctx, x, y, 2 + off, 2, 1, 1, "#a0c8f0");
  P(ctx, x, y, 6 + off, 6, 1, 1, "#a0c8f0");
};

// ============ TREES ============

const drawTree = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
  drawGrass(ctx, x, y);
  // Round bushy canopy seen from above
  const dark = "#204818";
  const mid = "#386828";
  const light = "#588838";
  const highlight = "#78a848";

  // Outline
  P(ctx, x, y, 1, 1, 8, 8, dark);
  // Main body
  P(ctx, x, y, 2, 1, 6, 8, mid);
  P(ctx, x, y, 1, 2, 8, 6, mid);
  // Lighter fill
  P(ctx, x, y, 2, 2, 6, 6, light);
  // Top-left highlight cluster
  P(ctx, x, y, 3, 2, 3, 2, highlight);
  P(ctx, x, y, 2, 3, 2, 2, highlight);
  // Small dark speckles suggesting leaf gaps
  P(ctx, x, y, 5, 5, 1, 1, mid);
  P(ctx, x, y, 6, 3, 1, 1, mid);
  P(ctx, x, y, 3, 6, 1, 1, mid);
  P(ctx, x, y, 7, 6, 1, 1, dark);
};

// ============ FLOWERS ============

const drawFlower = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
  drawGrass(ctx, x, y);
  const petal = "#e04848";
  const petalDark = "#a02020";
  const center = "#f8d038";
  // Small cross of red petals
  P(ctx, x, y, 4, 3, 2, 1, petal);
  P(ctx, x, y, 3, 4, 4, 2, petal);
  P(ctx, x, y, 4, 6, 2, 1, petal);
  // Dark accents
  P(ctx, x, y, 3, 4, 1, 1, petalDark);
  P(ctx, x, y, 6, 5, 1, 1, petalDark);
  // Yellow center
  P(ctx, x, y, 4, 4, 2, 2, center);
  P(ctx, x, y, 4, 4, 1, 1, "#ffe870");
  // Stem hint
  P(ctx, x, y, 4, 7, 2, 1, "#387028");
};

// ============ MAILBOX SIGN ============

const drawSign = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
  drawGrass(ctx, x, y);
  // Post
  P(ctx, x, y, 4, 6, 2, 3, "#584038");
  // Blue-grey sign box with an envelope on the front
  P(ctx, x, y, 2, 2, 6, 5, "#9098b8");
  P(ctx, x, y, 2, 2, 6, 1, "#585878");
  P(ctx, x, y, 2, 6, 6, 1, "#585878");
  P(ctx, x, y, 2, 2, 1, 5, "#585878");
  P(ctx, x, y, 7, 2, 1, 5, "#585878");
  P(ctx, x, y, 3, 3, 4, 3, "#f0f0f8");
  P(ctx, x, y, 3, 3, 4, 1, "#c8c8d0");
  P(ctx, x, y, 3, 3, 2, 2, "#c8c8d0");
  P(ctx, x, y, 5, 3, 2, 2, "#c8c8d0");
  P(ctx, x, y, 4, 4, 2, 1, "#585878");
};

// ============ BUILDINGS ============

const drawBuildingRoofTop = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  roof: string,
  shadow: string
) => {
  ctx.fillStyle = roof;
  ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
  // Dark outline on top
  P(ctx, x, y, 0, 0, 10, 1, shadow);
  // Ridge tiles across the top
  P(ctx, x, y, 0, 1, 10, 2, shadow);
  P(ctx, x, y, 1, 2, 8, 1, roof);
  // Small highlight along the top
  P(ctx, x, y, 2, 1, 2, 1, "#f8b878");
  P(ctx, x, y, 6, 1, 2, 1, "#f8b878");
  // Tile texture below the ridge
  P(ctx, x, y, 0, 6, 10, 1, shadow);
  for (let i = 0; i < 5; i++) {
    P(ctx, x, y, i * 2, 5, 1, 1, shadow);
  }
  for (let i = 0; i < 4; i++) {
    P(ctx, x, y, 1 + i * 2, 8, 1, 1, shadow);
  }
};

const drawBuildingRoofBase = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  roof: string,
  shadow: string
) => {
  ctx.fillStyle = roof;
  ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
  // Shingle rows
  const rowShade = shadow;
  P(ctx, x, y, 0, 1, 10, 1, rowShade);
  for (let i = 0; i < 5; i++) {
    P(ctx, x, y, i * 2, 0, 1, 1, rowShade);
  }
  P(ctx, x, y, 0, 4, 10, 1, rowShade);
  for (let i = 0; i < 4; i++) {
    P(ctx, x, y, 1 + i * 2, 3, 1, 1, rowShade);
  }
  P(ctx, x, y, 0, 7, 10, 1, rowShade);
  for (let i = 0; i < 5; i++) {
    P(ctx, x, y, i * 2, 6, 1, 1, rowShade);
  }
  // Bottom edge overhang
  P(ctx, x, y, 0, 9, 10, 1, "#4a2818");
  P(ctx, x, y, 0, 8, 10, 1, rowShade);
};

const drawBuildingWall = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  wall: string,
  shadow: string
) => {
  ctx.fillStyle = wall;
  ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
  // Top strip (cornice under the roof)
  P(ctx, x, y, 0, 0, 10, 1, shadow);
  // Foundation stones at the bottom
  P(ctx, x, y, 0, 8, 10, 2, "#787868");
  P(ctx, x, y, 0, 8, 10, 1, "#a8a898");
  // Stone segments
  for (let i = 0; i < 5; i++) {
    P(ctx, x, y, i * 2, 9, 1, 1, "#585848");
  }
};

const drawBuildingWindow = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  wall: string,
  shadow: string
) => {
  drawBuildingWall(ctx, x, y, wall, shadow);
  // Window frame
  P(ctx, x, y, 1, 2, 8, 5, "#403830");
  P(ctx, x, y, 2, 3, 6, 3, "#68a0d8");
  // Glass highlights
  P(ctx, x, y, 2, 3, 3, 1, "#a8c8f0");
  P(ctx, x, y, 2, 3, 1, 2, "#a8c8f0");
  // Muntin cross
  P(ctx, x, y, 4, 3, 1, 3, "#403830");
  P(ctx, x, y, 2, 4, 6, 1, "#403830");
  // Sill
  P(ctx, x, y, 1, 6, 8, 1, "#585048");
};

const drawBuildingDoor = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  wall: string,
  shadow: string
) => {
  drawBuildingWall(ctx, x, y, wall, shadow);
  // Door frame (darker wood)
  P(ctx, x, y, 2, 1, 6, 7, "#3a2010");
  // Door panel (lighter wood)
  P(ctx, x, y, 3, 2, 4, 6, "#8a5828");
  P(ctx, x, y, 3, 2, 4, 1, "#a87038");
  // Wood grain lines
  P(ctx, x, y, 3, 4, 4, 1, "#6a4018");
  P(ctx, x, y, 3, 6, 4, 1, "#6a4018");
  // Doorknob
  P(ctx, x, y, 6, 5, 1, 1, "#f0d060");
  // Doorstep on top of foundation
  P(ctx, x, y, 2, 8, 6, 1, "#a89078");
};

// Tiles whose look changes with the 400 ms animation tick.
const ANIMATED_TILES = new Set<TileType>(["water"]);

// ============ DISPATCH ============

const DEFAULT_BUILDING_COLORS = {
  roofColor: "#e88a4a",
  roofShadow: "#a85220",
  wallColor: "#f0dcb4",
  wallShadow: "#a88860",
};

const drawTile = (
  ctx: CanvasRenderingContext2D,
  tile: TileType,
  x: number,
  y: number,
  animFrame: number,
  building?: Building
) => {
  const b = building ?? DEFAULT_BUILDING_COLORS;
  switch (tile) {
    case "buildingRoofTop":
      return drawBuildingRoofTop(ctx, x, y, b.roofColor, b.roofShadow);
    case "buildingRoofBase":
      return drawBuildingRoofBase(ctx, x, y, b.roofColor, b.roofShadow);
    case "buildingWall":
      return drawBuildingWall(ctx, x, y, b.wallColor, b.wallShadow);
    case "buildingWindow":
      return drawBuildingWindow(ctx, x, y, b.wallColor, b.wallShadow);
    case "buildingDoor":
      return drawBuildingDoor(ctx, x, y, b.wallColor, b.wallShadow);
    case "grass":
      return drawGrass(ctx, x, y);
    case "grassTuft":
      return drawGrassTuft(ctx, x, y);
    case "path":
      return drawPath(ctx, x, y);
    case "water":
      return drawWater(ctx, x, y, animFrame);
    case "tree":
      return drawTree(ctx, x, y);
    case "flower":
      return drawFlower(ctx, x, y);
    case "sign":
      return drawSign(ctx, x, y);
    case "tallGrass":
      return drawTallGrass(ctx, x, y);
  }
};

// ============ TILE CACHE ============
// Drawing every tile from rectangles each frame is too slow on phones, so each
// distinct tile is drawn once into a small canvas and then copied as an image.

const tileCache = new Map<string, HTMLCanvasElement>();

export const drawTileCached = (
  ctx: CanvasRenderingContext2D,
  tile: TileType,
  x: number,
  y: number,
  animFrame: number,
  building?: Building
) => {
  const variant = building
    ? `${building.roofColor}|${building.wallColor}`
    : ANIMATED_TILES.has(tile)
      ? animFrame
      : 0;
  const key = `${tile}|${variant}`;
  let image = tileCache.get(key);
  if (!image) {
    image = document.createElement("canvas");
    image.width = TILE_SIZE;
    image.height = TILE_SIZE;
    const g = image.getContext("2d");
    if (g) {
      g.imageSmoothingEnabled = false;
      drawTile(g, tile, 0, 0, animFrame, building);
    }
    tileCache.set(key, image);
  }
  ctx.drawImage(image, x, y);
};

// ============ CHARACTER ============
// People are drawn on a 20x20 grid (2px cells at TILE_SIZE 40) with a dark
// outline, a few shades per colour and single-pixel eyes.

export type OutfitStyle = "casual" | "trainer" | "labCoat" | "officeCoat";

type Cell = (gx: number, gy: number, w: number, h: number, color: string) => void;

interface CharPalette {
  skin: string;
  skinShadow: string;
  outline: string;
  hair: string;
  hairDark: string;
  hairLight: string;
  shirt: string;
  shirtDark: string;
  shirtLight: string;
  pants: string;
  pantsDark: string;
  shoe: string;
  walkFrame: number;
}

export const drawCharacter = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  shirtColor: string,
  hairColor: string,
  direction: Direction,
  walkFrame: number,
  outfit: OutfitStyle = "casual"
) => {
  const cell = PIX / 2;
  const cy = y + (walkFrame === 1 ? PIX / 2 : 0);
  const q: Cell = (gx, gy, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x + gx * cell, cy + gy * cell, w * cell, h * cell);
  };

  // Ground shadow stays put while the body bobs
  ctx.fillStyle = "rgba(0,0,0,0.28)";
  ctx.beginPath();
  ctx.ellipse(x + 10 * cell, y + 19 * cell, 6 * cell, 1.2 * cell, 0, 0, Math.PI * 2);
  ctx.fill();

  const p: CharPalette = {
    skin: "#f8d0a8",
    skinShadow: "#c48868",
    outline: "#1a1008",
    hair: hairColor,
    hairDark: shade(hairColor, -32),
    hairLight: shade(hairColor, 15),
    shirt: shirtColor,
    shirtDark: shade(shirtColor, -32),
    shirtLight: shade(shirtColor, 18),
    pants: "#385878",
    pantsDark: "#1e3450",
    shoe: "#1a1008",
    walkFrame,
  };

  const cap = outfit === "trainer";

  if (direction === 0) {
    drawCharFront(q, p);
    if (cap) drawTrainerCapFront(q, p);
    if (outfit === "labCoat") {
      drawLabCoatFront(q, p);
      drawGlassesFront(q, p);
    } else if (outfit === "officeCoat") drawOfficeCoatFront(q, p);
  } else if (direction === 1) {
    drawCharBack(q, p);
    if (cap) drawTrainerCapBack(q, p);
    if (outfit === "labCoat") drawLabCoatBack(q, p);
    else if (outfit === "officeCoat") drawOfficeCoatBack(q, p);
  } else {
    const facingRight = direction === 3;
    drawCharSide(q, p, facingRight);
    if (cap) drawTrainerCapSide(q, p, facingRight);
    if (outfit === "labCoat") {
      drawLabCoatSide(q, p, facingRight);
      drawGlassesSide(q, p, facingRight);
    } else if (outfit === "officeCoat") drawOfficeCoatSide(q, p, facingRight);
  }
};

// A sheet of paper bobbing above someone who has a resume to hand out.
export const drawResume = (ctx: CanvasRenderingContext2D, x: number, y: number, now: number) => {
  const bob = Math.sin(now / 300);
  ctx.fillStyle = "#fefefe";
  ctx.fillRect(x + 4 * PIX, y - 2 * PIX + bob, 3 * PIX, 4 * PIX);
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(x + 4.5 * PIX, y - PIX + bob, 2 * PIX, PIX / 2);
  ctx.fillRect(x + 4.5 * PIX, y + bob, 2 * PIX, PIX / 2);
  ctx.fillRect(x + 4.5 * PIX, y + PIX + bob, PIX, PIX / 2);
};

// Shirt rows 11 to 14, shared by the front and back views.
function drawShirt(q: Cell, p: CharPalette) {
  q(6, 11, 8, 1, p.outline);
  q(7, 11, 6, 1, p.shirtDark);
  q(6, 12, 1, 3, p.outline);
  q(13, 12, 1, 3, p.outline);
  q(7, 12, 6, 3, p.shirt);
  q(7, 12, 6, 1, p.shirtLight);
  q(7, 14, 6, 1, p.shirtDark);
  q(5, 12, 1, 3, p.outline);
  q(14, 12, 1, 3, p.outline);
}

// Legs and shoes for the front and back views. On the second walk frame the
// left foot lifts, so walking up or down reads as a step.
function drawLegs(q: Cell, p: CharPalette) {
  q(6, 15, 8, 1, p.outline);
  q(7, 15, 6, 2, p.pants);
  q(7, 15, 6, 1, p.pantsDark);
  q(9, 15, 2, 2, p.pantsDark);
  q(11, 17, 2, 1, p.pants);
  q(11, 18, 3, 1, p.shoe);
  q(13, 17, 1, 2, p.outline);
  if (p.walkFrame === 0) {
    q(7, 17, 2, 1, p.pants);
    q(6, 18, 3, 1, p.shoe);
    q(6, 17, 1, 2, p.outline);
  } else {
    q(6, 17, 3, 1, p.shoe);
    q(6, 16.5, 1, 1.5, p.outline);
  }
}

function drawCharFront(q: Cell, p: CharPalette) {
  // Hair
  q(6, 3, 8, 1, p.outline);
  q(5, 4, 10, 1, p.hairDark);
  q(5, 5, 10, 2, p.hair);
  q(7, 4, 2, 1, p.hair);
  q(11, 4, 2, 1, p.hair);
  q(5, 4, 1, 3, p.outline);
  q(14, 4, 1, 3, p.outline);

  // Face with a fringe across the forehead
  q(6, 7, 8, 1, p.outline);
  q(6, 7, 1, 3, p.outline);
  q(13, 7, 1, 3, p.outline);
  q(7, 7, 6, 1, p.hair);
  q(7, 8, 6, 2, p.skin);
  q(7, 8, 1, 2, p.skinShadow);
  q(12, 8, 1, 2, p.skinShadow);
  q(7, 10, 6, 1, p.outline);
  q(8, 8, 1, 1, p.outline);
  q(11, 8, 1, 1, p.outline);
  q(9, 9, 2, 1, p.skinShadow);
  q(9, 10, 2, 1, p.skinShadow);

  drawShirt(q, p);
  q(6, 12, 0.5, 3, p.skinShadow);
  q(13.5, 12, 0.5, 3, p.skinShadow);
  drawLegs(q, p);
}

function drawCharBack(q: Cell, p: CharPalette) {
  q(6, 3, 8, 1, p.outline);
  q(5, 4, 10, 6, p.hair);
  q(5, 4, 10, 1, p.hairDark);
  q(7, 5, 2, 1, p.hairLight);
  q(11, 5, 2, 1, p.hairLight);
  q(5, 4, 1, 6, p.outline);
  q(14, 4, 1, 6, p.outline);
  q(5, 9, 10, 1, p.hairDark);
  q(9, 10, 2, 1, p.skinShadow);

  drawShirt(q, p);
  q(6, 12, 0.5, 3, p.shirtDark);
  q(13.5, 12, 0.5, 3, p.shirtDark);
  drawLegs(q, p);
}

function drawCharSide(q: Cell, p: CharPalette, facingRight: boolean) {
  const front = facingRight ? 13 : 6;
  const back = facingRight ? 6 : 13;

  // Hair
  q(6, 3, 8, 1, p.outline);
  q(5, 4, 10, 1, p.hairDark);
  q(5, 5, 10, 2, p.hair);
  q(5, 4, 1, 3, p.outline);
  q(14, 4, 1, 3, p.outline);
  q(facingRight ? 9 : 7, 4, 2, 1, p.hairLight);

  // Profile: nose on the facing side, hair sweeping back, one eye
  q(6, 7, 8, 1, p.outline);
  q(6, 7, 1, 3, p.outline);
  q(13, 7, 1, 3, p.outline);
  q(7, 7, 6, 1, p.hair);
  q(7, 8, 6, 2, p.skin);
  q(front, 8, 1, 1, p.skinShadow);
  q(front, 6, 1, 2, p.hair);
  q(back, 8, 1, 1, p.hair);
  q(facingRight ? 11 : 8, 8, 1, 1, p.outline);
  q(7, 10, 6, 1, p.outline);
  q(8, 9, 4, 1, p.skinShadow);
  q(9, 10, 2, 1, p.skinShadow);

  // Shirt, with the arms swinging as they walk
  q(6, 11, 8, 1, p.outline);
  q(7, 11, 6, 1, p.shirtDark);
  q(6, 12, 1, 3, p.outline);
  q(13, 12, 1, 3, p.outline);
  q(7, 12, 6, 3, p.shirt);
  q(7, 12, 6, 1, p.shirtLight);
  q(7, 14, 6, 1, p.shirtDark);
  const swing = p.walkFrame === 1 ? 1 : 0;
  q(front, 12 + swing, 1, 2, p.shirt);
  q(back, 12 - swing, 1, 2, p.shirtDark);

  // Legs split further apart mid-step
  q(6, 15, 8, 1, p.outline);
  q(7, 15, 6, 2, p.pants);
  q(7, 15, 6, 1, p.pantsDark);
  if (p.walkFrame === 0) {
    q(8, 17, 1, 1, p.pants);
    q(11, 17, 1, 1, p.pants);
    q(7, 18, 3, 1, p.shoe);
    q(10, 18, 3, 1, p.shoe);
  } else {
    q(7, 17, 2, 1, p.pants);
    q(10, 17, 2, 1, p.pants);
    q(6, 18, 3, 1, p.shoe);
    q(11, 18, 3, 1, p.shoe);
  }
  q(6, 17, 1, 2, p.outline);
  q(13, 17, 1, 2, p.outline);
}

// ==== Outfits drawn over the base body ====

// Baseball cap in the shirt colour, with a white logo.
function drawTrainerCapFront(q: Cell, p: CharPalette) {
  q(5, 3, 10, 1, p.outline);
  q(5, 4, 10, 3, p.shirt);
  q(7, 4, 3, 1, p.shirtLight);
  q(9, 5, 2, 1, "#ffffff");
  q(5, 4, 1, 3, p.outline);
  q(14, 4, 1, 3, p.outline);
  q(4, 7, 12, 1, p.outline);
  q(4, 7, 1, 1, p.shirtDark);
  q(15, 7, 1, 1, p.shirtDark);
}

function drawTrainerCapBack(q: Cell, p: CharPalette) {
  q(5, 3, 10, 1, p.outline);
  q(5, 4, 10, 3, p.shirt);
  q(7, 5, 3, 1, p.shirtLight);
  q(6, 6, 8, 1, p.shirtDark);
  q(9, 6, 2, 1, "#ffffff");
  q(5, 4, 1, 3, p.outline);
  q(14, 4, 1, 3, p.outline);
  q(5, 7, 10, 1, p.outline);
}

function drawTrainerCapSide(q: Cell, p: CharPalette, facingRight: boolean) {
  q(5, 3, 10, 1, p.outline);
  q(5, 4, 10, 3, p.shirt);
  q(facingRight ? 6 : 10, 4, 3, 1, p.shirtLight);
  q(9, 5, 2, 1, "#ffffff");
  q(5, 4, 1, 3, p.outline);
  q(14, 4, 1, 3, p.outline);
  q(5, 7, 10, 1, p.shirtDark);
  // The brim sticks out on the side they're facing
  const brimX = facingRight ? 14 : 3;
  q(brimX, 6, 3, 1, p.shirtDark);
  q(brimX, 7, 3, 1, p.outline);
}

// Off-white lab coat with a V-neck, a chest pocket with a pen, and buttons.
function drawLabCoatFront(q: Cell, p: CharPalette) {
  const coat = "#f6f6ee";
  const coatShade = "#d0d0c4";
  const coatDark = "#4a4a3e";

  // Sleeves and cuffs
  q(5, 12, 1.5, 3, coat);
  q(13.5, 12, 1.5, 3, coat);
  q(5, 12, 0.5, 3, p.outline);
  q(14.5, 12, 0.5, 3, p.outline);
  q(5.5, 14, 1, 0.5, coatShade);
  q(13.5, 14, 1, 0.5, coatShade);
  q(5, 14.5, 1.5, 0.5, coatDark);
  q(13.5, 14.5, 1.5, 0.5, coatDark);

  // Body
  q(6, 11, 8, 1, p.outline);
  q(6, 12, 1, 3, p.outline);
  q(13, 12, 1, 3, p.outline);
  q(7, 11, 6, 4, coat);
  q(12, 12, 1, 3, coatShade);
  q(7, 14, 6, 1, coatShade);

  // V-neck showing the shirt underneath, lined by the lapels
  q(8, 11, 4, 0.5, p.shirtDark);
  q(8, 11.5, 4, 0.5, p.shirt);
  q(8.5, 12, 3, 0.5, p.shirt);
  q(9, 12.5, 2, 0.5, p.shirt);
  q(9.5, 13, 1, 0.5, p.shirt);
  q(7.5, 11.5, 0.5, 1, coatDark);
  q(11.5, 11.5, 0.5, 1, coatDark);
  q(8, 12.5, 0.5, 0.5, coatDark);
  q(11, 12.5, 0.5, 0.5, coatDark);
  q(8.5, 13, 0.5, 0.5, coatDark);
  q(10.5, 13, 0.5, 0.5, coatDark);

  // Pocket and pen
  q(7, 13.5, 2, 1, coat);
  q(7, 13.5, 2, 0.5, coatDark);
  q(7, 13.5, 0.5, 1, coatDark);
  q(8.5, 13.5, 0.5, 1, coatDark);
  q(7.5, 13, 0.5, 1, "#c83030");
  q(7.5, 13, 0.5, 0.5, "#ffe28a");

  // Buttons
  q(11.5, 13.5, 0.5, 0.5, "#6a6a5c");
  q(11.5, 14.5, 0.5, 0.5, "#6a6a5c");
}

function drawGlassesFront(q: Cell, p: CharPalette) {
  for (const lx of [7.5, 10.5]) {
    q(lx, 7.5, 1.5, 1.5, p.outline);
    q(lx + 0.5, 8, 0.5, 0.5, "#5aa0d8");
    q(lx + 0.5, 7.5, 0.5, 0.5, "#ffffff");
  }
  q(9, 8, 1.5, 0.5, p.outline);
  q(7, 8, 0.5, 0.5, p.outline);
  q(12.5, 8, 0.5, 0.5, p.outline);
}

// Dark blazer over a white shirt, with a tie in the shirt colour.
function drawOfficeCoatFront(q: Cell, p: CharPalette) {
  const jacket = "#2a2a3a";
  const jacketShade = "#404055";
  q(6, 11, 8, 1, p.outline);
  q(7, 11, 6, 1, jacket);
  q(6, 12, 1, 3, p.outline);
  q(13, 12, 1, 3, p.outline);
  q(7, 12, 6, 3, jacket);
  q(7, 12, 1, 3, jacketShade);
  q(9, 11, 2, 1, p.outline);
  q(9, 12, 2, 3, "#f0f0f0");
  q(8, 11, 1, 1, jacketShade);
  q(11, 11, 1, 1, jacketShade);
  q(8.5, 12, 0.5, 1, jacketShade);
  q(11, 12, 0.5, 1, jacketShade);
  q(9.5, 12, 1, 1, p.shirtDark);
  q(9.5, 13, 1, 1, p.shirt);
  q(9.5, 14, 1, 1, p.shirtDark);
}

const LAB_COAT = { coat: "#f6f6ee", shade: "#d0d0c4", dark: "#4a4a3e" };

function drawLabCoatBack(q: Cell, p: CharPalette) {
  const { coat, shade, dark } = LAB_COAT;
  q(5, 12, 1.5, 3, coat);
  q(13.5, 12, 1.5, 3, coat);
  q(5, 12, 0.5, 3, p.outline);
  q(14.5, 12, 0.5, 3, p.outline);
  q(5, 14.5, 1.5, 0.5, dark);
  q(13.5, 14.5, 1.5, 0.5, dark);
  q(6, 11, 8, 1, p.outline);
  q(6, 12, 1, 3, p.outline);
  q(13, 12, 1, 3, p.outline);
  q(7, 11, 6, 4, coat);
  q(8, 11, 4, 0.5, shade);
  q(9.75, 12, 0.5, 3, shade);
  q(7, 14, 6, 1, shade);
}

// From the side the coat covers the body and both swinging arms, with a
// strip of shirt showing where it opens at the front.
function drawLabCoatSide(q: Cell, p: CharPalette, facingRight: boolean) {
  const { coat, shade, dark } = LAB_COAT;
  const front = facingRight ? 13 : 6;
  const back = facingRight ? 6 : 13;
  const swing = p.walkFrame === 1 ? 1 : 0;
  q(6, 11, 8, 1, p.outline);
  q(6, 12, 1, 3, p.outline);
  q(13, 12, 1, 3, p.outline);
  q(7, 11, 6, 4, coat);
  q(facingRight ? 7 : 12, 11, 1, 4, shade);
  q(facingRight ? 11.5 : 8, 11, 0.5, 2, p.shirt);
  q(facingRight ? 11 : 8.5, 11, 0.5, 3, dark);
  q(7, 14, 6, 1, shade);
  q(back, 12 - swing, 1, 2, shade);
  q(front, 12 + swing, 1, 2, coat);
  q(front, 13.5 + swing, 1, 0.5, dark);
}

function drawGlassesSide(q: Cell, p: CharPalette, facingRight: boolean) {
  const lens = facingRight ? 10.5 : 7.5;
  q(lens, 7.5, 1.5, 1.5, p.outline);
  q(lens + 0.5, 8, 0.5, 0.5, "#5aa0d8");
  q(lens + 0.5, 7.5, 0.5, 0.5, "#ffffff");
  q(facingRight ? 8 : 9, 8, 2.5, 0.5, p.outline);
}

const OFFICE_COAT = { jacket: "#2a2a3a", shade: "#404055" };

function drawOfficeCoatBack(q: Cell, p: CharPalette) {
  const { jacket, shade } = OFFICE_COAT;
  q(6, 11, 8, 1, p.outline);
  q(6, 12, 1, 3, p.outline);
  q(13, 12, 1, 3, p.outline);
  q(7, 11, 6, 4, jacket);
  q(8, 11, 4, 0.5, shade);
  q(9.75, 12.5, 0.5, 2.5, shade);
}

function drawOfficeCoatSide(q: Cell, p: CharPalette, facingRight: boolean) {
  const { jacket, shade } = OFFICE_COAT;
  const front = facingRight ? 13 : 6;
  const back = facingRight ? 6 : 13;
  const swing = p.walkFrame === 1 ? 1 : 0;
  q(6, 11, 8, 1, p.outline);
  q(6, 12, 1, 3, p.outline);
  q(13, 12, 1, 3, p.outline);
  q(7, 11, 6, 4, jacket);
  q(facingRight ? 11 : 8, 11, 1, 2, "#f0f0f0");
  q(facingRight ? 11.25 : 8.25, 11.5, 0.5, 2, p.shirt);
  q(back, 12 - swing, 1, 2, shade);
  q(front, 12 + swing, 1, 2, jacket);
}
// ============ POKEMON ============

export const drawPokemon = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  species: PokemonSpecies
) => {
  const p = size / 10;
  const Q = (gx: number, gy: number, w: number, h: number, c: string) => {
    ctx.fillStyle = c;
    ctx.fillRect(x + gx * p, y + gy * p, w * p, h * p);
  };
  ctx.fillStyle = "rgba(0,0,0,0.28)";
  ctx.beginPath();
  ctx.ellipse(x + size / 2, y + size - p, size / 3, p / 1.5, 0, 0, Math.PI * 2);
  ctx.fill();

  const { primary, secondary, shape } = species;

  switch (shape) {
    case "blob":
      Q(2, 3, 6, 6, primary);
      Q(2, 3, 6, 2, secondary);
      Q(3, 5, 1, 1, "#fff");
      Q(6, 5, 1, 1, "#fff");
      Q(3.3, 5.3, 0.5, 0.5, "#000");
      Q(6.3, 5.3, 0.5, 0.5, "#000");
      Q(4, 7, 2, 1, secondary);
      break;
    case "bug":
      Q(1, 4, 8, 4, primary);
      Q(3, 3, 4, 2, primary);
      Q(0, 3, 2, 3, secondary);
      Q(8, 3, 2, 3, secondary);
      Q(3, 4, 1, 1, "#fff");
      Q(6, 4, 1, 1, "#fff");
      Q(3.3, 4.3, 0.4, 0.4, "#000");
      Q(6.3, 4.3, 0.4, 0.4, "#000");
      Q(2, 8, 1, 1, secondary);
      Q(7, 8, 1, 1, secondary);
      break;
    case "sparky":
      Q(2, 3, 6, 5, primary);
      Q(3, 8, 1, 1, primary);
      Q(6, 8, 1, 1, primary);
      Q(4, 5, 2, 1, secondary);
      Q(3, 6, 1, 1, secondary);
      Q(6, 6, 1, 1, secondary);
      Q(3.5, 4, 0.6, 0.6, "#000");
      Q(5.9, 4, 0.6, 0.6, "#000");
      Q(8, 4, 1, 1, "#fde047");
      Q(8.5, 5, 1, 1, "#fde047");
      Q(9, 6, 1, 1, "#fde047");
      break;
    case "aqua":
      Q(2, 4, 6, 5, primary);
      Q(2, 3, 6, 2, secondary);
      Q(4, 2, 2, 2, primary);
      Q(3.5, 5, 0.6, 0.6, "#fff");
      Q(5.9, 5, 0.6, 0.6, "#fff");
      Q(3.7, 5.2, 0.4, 0.4, "#000");
      Q(6.1, 5.2, 0.4, 0.4, "#000");
      Q(4, 7, 2, 1, secondary);
      Q(1, 6, 1, 1, "#7dd3fc");
      Q(8, 6, 1, 1, "#7dd3fc");
      break;
    case "brick":
      Q(1, 3, 8, 6, primary);
      Q(1, 3, 8, 1, secondary);
      Q(1, 8, 8, 1, secondary);
      Q(1, 3, 1, 6, secondary);
      Q(8, 3, 1, 6, secondary);
      Q(1, 5, 8, 0.4, secondary);
      Q(4, 3, 0.4, 2, secondary);
      Q(6, 5.5, 0.4, 2, secondary);
      Q(2.5, 6, 1, 1, "#fff");
      Q(6.5, 6, 1, 1, "#fff");
      Q(2.9, 6.3, 0.5, 0.5, "#000");
      Q(6.9, 6.3, 0.5, 0.5, "#000");
      break;
    case "leaf":
      Q(2, 4, 6, 5, primary);
      Q(4, 1, 2, 3, secondary);
      Q(3, 2, 1, 2, secondary);
      Q(6, 2, 1, 2, secondary);
      Q(3.5, 5.5, 0.6, 0.6, "#000");
      Q(5.9, 5.5, 0.6, 0.6, "#000");
      Q(4, 7, 2, 0.6, secondary);
      Q(2, 8, 1, 1, primary);
      Q(7, 8, 1, 1, primary);
      break;
  }
};

// ============ BUILDING LABEL ============

export const drawBuildingLabel = (
  ctx: CanvasRenderingContext2D,
  b: Building,
  camPxX: number,
  camPxY: number
) => {
  const cx = (b.x + b.w / 2) * TILE_SIZE - camPxX;
  const cy = b.y * TILE_SIZE - camPxY - 6;
  ctx.font = "bold 12px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "bottom";
  const textWidth = ctx.measureText(b.label).width;
  ctx.fillStyle = "rgba(15,23,42,0.85)";
  ctx.fillRect(cx - textWidth / 2 - 6, cy - 14, textWidth + 12, 16);
  ctx.strokeStyle = b.roofColor;
  ctx.lineWidth = 1;
  ctx.strokeRect(cx - textWidth / 2 - 6, cy - 14, textWidth + 12, 16);
  ctx.fillStyle = "#f8fafc";
  ctx.fillText(b.label, cx, cy);
};

function shade(hex: string, amt: number): string {
  const num = parseInt(hex.replace("#", ""), 16);
  let r = (num >> 16) + amt;
  let g = ((num >> 8) & 0xff) + amt;
  let b = (num & 0xff) + amt;
  r = Math.max(0, Math.min(255, r));
  g = Math.max(0, Math.min(255, g));
  b = Math.max(0, Math.min(255, b));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

// ============ CANVAS SIZE ============

// Chunky pixel art gains nothing from more pixels, and phones slow down.
const MAX_DPR = 1.5;

// Matches the canvas's pixel buffer to its size on screen. Called every
// frame, it only does work after a resize. Returns the drawable size in CSS
// pixels.
export const fitCanvas = (ctx: CanvasRenderingContext2D) => {
  const canvas = ctx.canvas;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
  const bufferW = Math.floor(width * dpr);
  const bufferH = Math.floor(height * dpr);
  if (canvas.width !== bufferW || canvas.height !== bufferH) {
    // Resizing the buffer resets the context, so its settings are reapplied.
    canvas.width = bufferW;
    canvas.height = bufferH;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;
  }
  return { width, height };
};