// Copies the prebuilt Mol* viewer (molstar.js + molstar.css) from
// node_modules into public/vendor/molstar, so the 3D viewer is served from
// this site rather than a CDN. Runs before `dev` and `build`; the copy is
// gitignored and always matches the installed molstar version.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const from = join(root, "node_modules", "molstar", "build", "viewer");
const to = join(root, "public", "vendor", "molstar");
mkdirSync(to, { recursive: true });
for (const f of ["molstar.js", "molstar.css"]) copyFileSync(join(from, f), join(to, f));
console.log("molstar viewer copied to public/vendor/molstar");
