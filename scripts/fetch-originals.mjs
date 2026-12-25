// Replaces the web-size photos in public/images with the full-resolution
// originals from the company's current website. Run once: npm run images
import { writeFile } from "node:fs/promises";

const origin = "https://www.sapthagirihatcheries.com";
const files = {
  ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7].map((n) => [`hero-${n}`, `/hero/${n}.jpg`])),
  "hatchery-tank": "/tech/hatchery.jpg",
  "post-larvae": "/hero/spl.jpg",
  harvest: "/hero/va2.jpg",
  "bmc-aerial": "/hero/elite.jpg",
  broodstock: "/hero/global.jpg",
  "live-feed-unit": "/hero/live-feed.jpg",
  ultrafiltration: "/hero/water.jpg",
  diagnostics: "/hero/diagnotic.jpg",
  laboratory: "/hero/rd.jpg",
  "farm-ponds": "/hero/tech.jpg",
  polychaetes: "/hero/live-feed2.jpg",
  "farm-aerial": "/hero/va.jpg",
  photobioreactor: "/tech/live.jpg",
  "water-filtration": "/tech/water.jpg",
  microscope: "/tech/diagnostic.jpg",
  "biosecurity-entry": "/tech/facility.jpg",
  "bmc-campus": "/hero/elite.jpg",
  "bmc-partners": "/hero/bmc.jpg",
  "site-development": "/about/5.jpg",
};

for (const [name, path] of Object.entries(files)) {
  const res = await fetch(origin + path);
  if (!res.ok || !res.headers.get("content-type")?.startsWith("image/")) {
    console.error(`Skipped ${name}: ${res.status} from ${path}`);
    continue;
  }
  await writeFile(new URL(`../public/images/${name}.jpg`, import.meta.url), Buffer.from(await res.arrayBuffer()));
  console.log(`Saved ${name}.jpg`);
}
