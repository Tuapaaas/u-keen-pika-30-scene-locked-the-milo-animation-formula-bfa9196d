import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Scene-Locked: The Milo Animation Formula — "Milo the Orange Cat and the Rain Lantern".
// A prompt formula a stranger can run: template + character lock + sound lock +
// toolchain + a scene-by-scene application, all in one fixed text.
const FORMULA = [
  "MILO FORMULA: Milo the Orange Cat and the Rain Lantern",
  "TEMPLATE: [CHAR LOCK]+[SCENE]+[CAMERA]+[SOUND]. 3D storybook, amber vs blue rain, 16:9.",
  "CHAR LOCK (paste verbatim every scene): Milo, small orange tabby, cream chest/belly, green eyes, pink nose, head:body 1:1.2. Never change fur, eyes, size.",
  "SOUND LOCK: rain loop -18dB, lantern hum 220Hz sine, piano+strings 72bpm, one warm narrator, no dialogue.",
  "TOOLS: Runway Gen-4/Kling 2.1, seed 42, 24fps, 1080p, 5s clips, DaVinci Resolve 19, teal-amber LUT, QC vs locks.",
  "S1 RAINY STREET: Milo under an awning, rain streaks, wide shot, blue-grey, hum faint.",
  "S2 ALLEY PUDDLE: Milo's reflection, close-up paws, ripples, rain louder, hum nearer.",
  "S3 LANTERN STALL: warm glow, vendor hands Milo a lantern, medium shot, amber wins.",
  "S4 LANTERN GLOW/HOME: Milo carries the lantern home, amber fills the frame, slow push-in, rain soft, hum warm.",
  "RULE: render S1 first, freeze its Milo frame; reject any clip where cat, hum or palette drifts, re-render seed 42.",
].join("\n");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Empty only the contents of the output dir — never remove the dir itself,
// because the grader mounts /output as a volume.
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), FORMULA + "\n", "utf8");
console.log(`wrote ${FORMULA.length + 1} chars to ${join(outDir, "entry.txt")}`);
