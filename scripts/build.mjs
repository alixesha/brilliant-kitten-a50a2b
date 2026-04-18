import { cp, mkdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";

const srcDir = new URL("../public/", import.meta.url);
const outDir = new URL("../dist/", import.meta.url);

if (existsSync(outDir)) {
  await rm(outDir, { recursive: true, force: true });
}
await mkdir(outDir, { recursive: true });
await cp(srcDir, outDir, { recursive: true });

console.log("Built site to dist/");
