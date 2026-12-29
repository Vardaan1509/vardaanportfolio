// Everyone you can talk to: dialogue, gifts, wandering and trainer battles.
// Dialogue lines can include {name}, which becomes the player's name.
import { MAPS, SPAWN, isSolid } from "./world";
import type { Direction, MapId } from "./world";
import { SPECIES } from "./pokemon";
import type { OutfitStyle } from "./sprites";

export interface NPCChoice {
  question: string;
  options: {
    label: string;
    startsBattle?: boolean;
    givesPokemon?: string;
    givesResume?: boolean;
    responseLines: string[];
  }[];
}

// The tiles a wandering NPC stays on: columns x to x + w - 1, rows y to y + h - 1.
export interface WanderArea {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface TrainerPokemon {
  pokemonId: string;
  level: number;
}

export interface TrainerBattle {
  team: TrainerPokemon[]; // sent out in order
  winLines: string[]; // after you beat them
  loseLines: string[]; // after they beat you
  defeatedLines: string[]; // talking to them again once beaten
}

export interface NPC {
  id: string;
  name: string;
  role: string;
  mapId: MapId;
  x: number; // starting tile
  y: number;
  facing?: Direction; // defaults to facing down
  color: string; // shirt colour, and the dot in the dialogue box
  hair: string;
  outfit?: OutfitStyle;
  holdsResume?: boolean;
  dialogue: string[];
  dialogueRepeat?: string[]; // shown instead of `dialogue` after the first conversation
  legendaryReview?: string[]; // shown once when the player brings a legendary
  choice?: NPCChoice;
  repeatOffersChoice?: boolean; // offer the choice again after `dialogueRepeat`
  givesPokemon?: string;
  givesRepel?: boolean; // hands over one Repel Spray after the first conversation
  wander?: WanderArea;
  trainer?: TrainerBattle;
}

// ============ TOWN ============

const STARTER_TIPS = [
  "A fine choice. Take good care of it.",
  "Battles come down to level and type. Water beats fire, fire beats grass, grass beats water. Win and you catch the wild one.",
  "Catch one you already have and their levels stack. Gift Pokemon can't be caught twice, so they gain a level after every battle you win instead.",
  "The campus is through the doors behind me. Trainers there will battle you, and beating them earns you a Repel Spray.",
];

const townNPCs: NPC[] = [
  {
    id: "apiGroup",
    name: "Mike",
    role: "Senior Dev, APi Group",
    mapId: "town",
    x: 6,
    y: 8,
    color: "#3b82f6",
    hair: "#2a1810",
    outfit: "officeCoat",
    givesPokemon: "deploybug",
    dialogue: [
      "Hey. You looking for Vardaan?",
      "He was our Full Stack Developer at the Habtech Division in Mississauga, from April to August 2026.",
      "He owned our payroll and timesheet system for over 10,000 employees across Canada and the USA, built in C#, .NET and SQL.",
      "His Next.js app and .NET APIs on AWS cut manual dispatch coordination by 90 percent.",
      "He also built reporting tools for over 1,000 site assets, so technicians can mark up site drawings and assign tasks.",
      "And he modernized our 30 year old ST2000 C++ security platform with a C# app. That's about $1M in projected savings.",
      "Kid ships. Take Deploybug, he built it for you.",
    ],
    dialogueRepeat: ["Oh, hey.", "Coffee's fresh in the kitchen if you want some."],
  },
  {
    id: "waterloo",
    name: "Prof. Chen",
    role: "University of Waterloo",
    mapId: "town",
    x: 21,
    y: 8,
    color: "#eab308",
    hair: "#78350f",
    outfit: "labCoat",
    dialogue: [
      "Vardaan Mehandiratta. Computer Engineering at Waterloo.",
      "He came in with the President's Scholarship of Distinction, plus the David Johnston and International Student Entrance Scholarships.",
      "He's in second year now, and he's already worked at Bharat Denim, APi Group and the Computer Science Club.",
      "This term he's a Software Engineering Intern at Manulife.",
      "Now, before you head out, take one of these Pokemon with you.",
      "Every developer starts with one. Choose the one that speaks to you.",
    ],
    dialogueRepeat: [
      "Back again, {name}? Good.",
      "The campus is through the doors behind me. Someone from the Computer Science Club is usually outside MC.",
    ],
    legendaryReview: [
      "Wait a moment, {name}.",
      "Is that... a Compileon on your team?",
      "I've been studying these for years and never seen one caught. Not once.",
      "I'm adding you to the trainer registry. From now on, your name shines gold.",
    ],
    choice: {
      question: "Pick your starter",
      options: [
        {
          label: "Reactle",
          givesPokemon: "reactle",
          responseLines: ["Reactle. Front-end path. Fast, responsive, always re-rendering.", ...STARTER_TIPS],
        },
        {
          label: "Nodemin",
          givesPokemon: "nodemin",
          responseLines: ["Nodemin. Back-end path. Async and reliable.", ...STARTER_TIPS],
        },
        {
          label: "Cloudpup",
          givesPokemon: "cloudpup",
          responseLines: ["Cloudpup. Cloud path. Scales up when the traffic hits.", ...STARTER_TIPS],
        },
      ],
    },
  },
  {
    id: "bharatDenim",
    name: "Rahul",
    role: "Bharat Denim Backend Lead",
    mapId: "town",
    x: 33,
    y: 8,
    color: "#a855f7",
    hair: "#0f172a",
    outfit: "officeCoat",
    givesPokemon: "datamouse",
    dialogue: [
      "Vardaan? Yeah, he was our Software Engineering Intern from May to August 2025, working remotely.",
      "He built inventory and order backend features for over 10,000 customers.",
      "Then he optimized our MySQL and PostgreSQL schemas and cut daily processing time by 15 percent.",
      "Solid engineer. Take Datamouse. It handles data like Vardaan does.",
    ],
    dialogueRepeat: ["Hey, welcome back.", "Watch out for the tall grass down south. It gets rough."],
  },
  {
    id: "hackathon",
    name: "Sam",
    role: "Hackathon Judge",
    mapId: "town",
    x: 20,
    y: 20,
    color: "#ef4444",
    hair: "#1c1917",
    givesPokemon: "buildo",
    dialogue: [
      "Oh, you're here about his projects. Buckle in.",
      "CXR-Triage, from the CXC AI Hackathon. AI chest X-ray triage that flags critical cases for radiologists.",
      "MonolithLens is a published Ruby gem. It's an open source CLI that finds the packages and tests affected by a code change in a modular Rails app.",
      "Shopify engineers validated it, and it ships with 69 RSpec tests.",
      "And the Memory Driven Netflix Recommendation Engine recommends titles available in your region, and learns from your ratings and rejections across sessions.",
      "92 percent of recommendations got positive feedback in testing, and Redis caching cut response time from 2 seconds to under 300 milliseconds.",
      "Kid ships constantly. Reach him at vmehandi@uwaterloo.ca. Take Buildo, he'll help you make things.",
    ],
    dialogueRepeat: ["Oh, hi again.", "The wild ones out south get tough. Bring a solid team."],
  },
  {
    id: "devRoom",
    name: "Claudius",
    role: "AI pair programmer",
    mapId: "town",
    x: 35,
    y: 28,
    color: "#a855f7",
    hair: "#e5e7eb",
    givesPokemon: "bytebit",
    dialogue: [
      "Whoa. You found the dev room.",
      "I'm Claudius. I pair-program with Vardaan.",
      "Wanna know what he's building with these days?",
      "Languages: TypeScript, JavaScript, Python, C#, SQL, Java, Go, Ruby, C++ and RISC-V Assembly.",
      "Frameworks: React, Angular, Vue, Next.js, Node.js, .NET, Spring Boot, FastAPI, Django and Rails.",
      "Cloud and data: AWS, Azure, GCP, Docker, Kubernetes, Terraform, PostgreSQL, Redis, Kafka and more.",
      "Testing: Jest, Playwright, RSpec and pytest, all running in CI.",
      "Since you found this place, take Bytebit. Fair reward for the curiosity.",
    ],
    dialogueRepeat: ["Hey, welcome back.", "The dev room's always open. Come by anytime."],
  },
  {
    id: "resumeGuy",
    name: "Vardaan",
    role: "The guy himself",
    mapId: "town",
    x: 22,
    y: 14,
    color: "#e11d48",
    hair: "#0f172a",
    outfit: "trainer",
    holdsResume: true,
    dialogue: [
      "Hey {name}! Vardaan here. Welcome to my little world.",
      "I'm a second year Computer Engineering student at Waterloo, looking for Summer and Fall 2027 internships.",
      "Want a copy of my resume? Fresh off the printer.",
    ],
    dialogueRepeat: ["Hey again, {name}.", "Still want a copy of my resume?"],
    repeatOffersChoice: true,
    choice: {
      question: "Take resume?",
      options: [
        {
          label: "Yes",
          givesResume: true,
          responseLines: [
            "Awesome. Downloading now.",
            "Everything's in there. Experience, projects, contact info.",
            "Reach out anytime. Let's build something together.",
          ],
        },
        { label: "No", responseLines: ["No worries. Come back if you change your mind."] },
      ],
    },
  },
];

// ============ UNIVERSITY OF WATERLOO ============

const csc: NPC = {
  id: "csc",
  name: "Codey",
  role: "UW Computer Science Club",
  mapId: "uw",
  x: 7,
  y: 8,
  facing: 2,
  color: "#2563eb",
  hair: "#111827",
  givesRepel: true,
  dialogue: [
    "Hey! I'm Codey from the Computer Science Club. Our office is in MC.",
    "Vardaan was our Web Developer from September to December 2026.",
    "He built Codemon, a Waterloo themed game for our website, in React and HTML5 Canvas.",
    "It keeps movement and battles in sync across 4 maps, and it runs on our React 17 site.",
    "He checked the rules with 26 checks and 100,000 sample tests, and balanced the difficulty with 2,000 to 3,000 simulated players.",
    "Here, take a Repel Spray. Use it and wild Pokemon will leave you alone for a bit.",
  ],
  dialogueRepeat: ["Hey again, {name}!", "Drop by the CSC office in MC sometime. There's usually free pizza."],
};
const trainer = (
  id: string,
  name: string,
  role: string,
  start: [number, number],
  facing: Direction,
  look: { color: string; hair: string },
  challenge: string[],
  battle: TrainerBattle
): NPC => ({
  id,
  name,
  role,
  mapId: "uw",
  x: start[0],
  y: start[1],
  facing,
  color: look.color,
  hair: look.hair,
  outfit: "trainer",
  dialogue: challenge,
  dialogueRepeat: ["Back for that battle?"],
  repeatOffersChoice: true,
  choice: {
    question: `Battle ${name}?`,
    options: [
      { label: "Battle!", startsBattle: true, responseLines: [] },
      { label: "Not now", responseLines: ["No worries. I'll be right here."] },
    ],
  },
  trainer: battle,
});

// They stand still and ask for a battle, and give a Repel Spray when beaten.
// Levels rise the further they are from the gate.
const trainers: NPC[] = [
  trainer(
    "jordan", "Jordan", "Trainer", [16, 18], 3,
    { color: "#22c55e", hair: "#3b2416" },
    ["Hey! You look new. I just caught my first Pokemon.", "Want to battle? I'll go easy on you."],
    {
      team: [{ pokemonId: "leafling", level: 4 }],
      winLines: ["Wow, you're good! Here, take this Repel Spray."],
      loseLines: ["Ha, I won! Catch a few more Pokemon and try again."],
      defeatedLines: ["Good battle! I'm going to go train in the grass."],
    }
  ),
  trainer(
    "maya", "Maya", "Trainer", [8, 17], 3,
    { color: "#f97316", hair: "#111827" },
    ["My Emberling has been training all term.", "Think you can handle some fire?"],
    {
      team: [{ pokemonId: "emberling", level: 7 }],
      winLines: ["Put out by a rookie. Fine, here's a Repel Spray."],
      loseLines: ["Too hot to handle? Water beats fire, just saying."],
      defeatedLines: ["I'll get you next time."],
    }
  ),
  trainer(
    "dev", "Dev", "Trainer", [18, 8], 2,
    { color: "#78716c", hair: "#1f2937" },
    ["E7 is where I study, and where I train.", "My Rockjaw doesn't lose often."],
    {
      team: [{ pokemonId: "rockjaw", level: 10 }],
      winLines: ["Didn't see that coming. You earned this Repel Spray."],
      loseLines: ["Rock beats flying. Something to think about."],
      defeatedLines: ["Back to training. You were tough."],
    }
  ),
  trainer(
    "marcus", "Marcus", "Trainer", [29, 8], 2,
    { color: "#3b82f6", hair: "#0f172a" },
    ["The SLC is my turf.", "Nobody gets past me without a battle."],
    {
      team: [{ pokemonId: "aquapaw", level: 13 }],
      winLines: ["Okay, okay, you can pass. Take this Repel Spray."],
      loseLines: ["Not today! Come back with a stronger team."],
      defeatedLines: ["The SLC is your turf now, I guess."],
    }
  ),
  trainer(
    "riya", "Riya", "4B Trainer", [26, 18], 2,
    { color: "#eab308", hair: "#111827" },
    ["I've battled every trainer on campus.", "Two Pokemon this time. Let's see if your team can keep up."],
    {
      team: [
        { pokemonId: "sparkbee", level: 14 },
        { pokemonId: "skyling", level: 16 },
      ],
      winLines: ["Impressive. You're the strongest trainer on campus now. Here's a Repel Spray."],
      loseLines: ["Electric beats water and flying. You'll need a different plan."],
      defeatedLines: ["I'm going back to the drawing board. You were great."],
    }
  ),
];

const student = (
  id: string,
  name: string,
  role: string,
  start: [number, number],
  area: WanderArea,
  look: { color: string; hair: string },
  dialogue: string[]
): NPC => ({
  id,
  name,
  role,
  mapId: "uw",
  x: start[0],
  y: start[1],
  color: look.color,
  hair: look.hair,
  outfit: "casual",
  dialogue,
  wander: area,
});

// Students who stroll around campus.
const students: NPC[] = [
  student(
    "lena", "Lena", "3A Mathematics", [4, 13],
    { x: 2, y: 12, w: 12, h: 2 },
    { color: "#ec4899", hair: "#6b3a1f" },
    ["I have a midterm in an hour and I'm out here talking to you.", "Water beats fire. That's honestly all I remember about Pokemon."]
  ),
  student(
    "omar", "Omar", "4B Computer Engineering", [24, 12],
    { x: 20, y: 12, w: 12, h: 2 },
    { color: "#6366f1", hair: "#0f172a" },
    ["Co-op applications close tonight. I've rewritten my resume six times."]
  ),
  student(
    "nina", "Nina", "1B Biology", [22, 20],
    { x: 19, y: 15, w: 13, h: 7 },
    { color: "#a855f7", hair: "#1f2937" },
    ["If you beat a trainer, they give you a Repel Spray.", "Use it before walking through the tall grass in town and the wild Pokemon leave you alone for a bit."]
  ),
];

export const npcs: NPC[] = [...townNPCs, csc, ...trainers, ...students];

const NPCS_BY_MAP = Object.fromEntries(
  Object.keys(MAPS).map((id) => [id, npcs.filter((n) => n.mapId === id)])
) as Record<MapId, NPC[]>;

export const npcsOnMap = (mapId: MapId): NPC[] => NPCS_BY_MAP[mapId];

// Fail fast on placement mistakes instead of finding them in-game.
const validateNPCs = () => {
  const taken = new Set<string>();
  for (const n of npcs) {
    const tile = MAPS[n.mapId].tiles[n.y]?.[n.x];
    if (tile === undefined || isSolid(tile)) {
      throw new Error(`NPC ${n.id} starts on a solid tile at ${n.x},${n.y}`);
    }
    const key = `${n.mapId}:${n.x},${n.y}`;
    if (taken.has(key)) throw new Error(`Two NPCs start on ${key}`);
    taken.add(key);
    if (n.mapId === "town" && n.x === SPAWN.x && n.y === SPAWN.y) {
      throw new Error(`NPC ${n.id} starts on the player's spawn`);
    }
    const landings = Object.values(MAPS).flatMap((m) => m.warps.filter((w) => w.to === n.mapId));
    if (landings.some((w) => w.toX === n.x && w.toY === n.y)) {
      throw new Error(`NPC ${n.id} stands where a door drops the player`);
    }
    const a = n.wander;
    if (a && (n.x < a.x || n.x >= a.x + a.w || n.y < a.y || n.y >= a.y + a.h)) {
      throw new Error(`NPC ${n.id} starts outside its wander area`);
    }
    const ids = [
      ...(n.trainer?.team.map((p) => p.pokemonId) ?? []),
      ...(n.choice?.options.map((o) => o.givesPokemon) ?? []),
      n.givesPokemon,
    ];
    for (const id of ids) {
      if (id && !SPECIES[id]) throw new Error(`NPC ${n.id} refers to unknown Pokemon ${id}`);
    }
  }
};
validateNPCs();
