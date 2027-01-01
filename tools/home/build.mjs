// Bundles tools/home/demos.ts into /home-demos.js. The demos run on the app's own shader, motion and slide code,
// so this needs gitfri/canvas-code next to this repo (or CANVAS=/path/to/canvas-code).
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const app = resolve(process.env.CANVAS ?? resolve(root, "../canvas-code"));
if (!existsSync(resolve(app, "lib/shaders"))) throw new Error(`no canvas-code at ${app}: set CANVAS=/path/to/canvas-code`);
execFileSync("npx", ["--yes", "esbuild@0.25", "tools/home/demos.ts", "--bundle", "--minify", "--format=iife", "--target=es2022", `--alias:@app=${app}`, "--outfile=home-demos.js"], { cwd: root, stdio: "inherit" });
