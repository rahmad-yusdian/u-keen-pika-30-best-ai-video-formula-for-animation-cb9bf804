import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Best AI Video Formula for Animation entry: a compact, repeatable formula
// (prompt template, workflow, tool chain, settings, character/sound/quality
// locks) applied scene by scene to Milo the Orange Cat and the Rain Lantern.
// Written to /output/entry.txt, byte-identical on every run.
const FORMULA =
  "TEMPLATE: [CHAR]+[ACTION]+[SETTING]+[LIGHT]+[CAMERA] — Milo: small orange tabby, big green eyes, blue knitted scarf, seed 42, ref milo.png. WORKFLOW: 1) character sheet + turnaround in Midjourney; 2) storyboard 3 scenes; 3) generate per scene in Runway Gen-4/Kling 2.1, seed 42, ref image on; 4) upscale in Topaz; 5) edit in CapCut. TOOLS: Midjourney, Runway/Kling, ElevenLabs, Topaz, CapCut. SETTINGS: 9:16, 24fps, Pixar-style 3D, soft warm light, motion 5/10, slow push-in. CHARACTER LOCK: same sheet text + seed 42 + milo.png in every prompt; never re-describe. SOUND LOCK: ElevenLabs voice Milo-warm for the meow; rain loop -18dB, piano 60bpm, same mix every scene. QUALITY LOCK: fixed style tag Pixar-style 3D, soft warm lighting + same grade LUT. SCENES: S1 rain walk, lantern unlit; S2 lantern gold, rain turns to sparkles, piano swell; S3 friends under one umbrella, shared light, warm meow. CARRY-OVER: end each scene on the frame that opens the next; reuse seed, ref, voice, LUT.";

// The gate requires 1-1000 characters of non-whitespace UTF-8 text.
// Fail loudly instead of ever writing an invalid entry.
if (FORMULA.length < 1 || FORMULA.length > 1000 || FORMULA.trim().length === 0) {
  throw new Error(`Entry is ${FORMULA.length} characters; gate requires 1-1000.`);
}
if (FORMULA.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, FORMULA, "utf8");

// Verify the write: read the file back and refuse to report success
// unless its bytes are exactly the formula validated above.
const written = readFileSync(OUTPUT_FILE, "utf8");
if (written !== FORMULA) {
  throw new Error("Wrote entry.txt but its content differs from FORMULA.");
}
console.log(FORMULA);
