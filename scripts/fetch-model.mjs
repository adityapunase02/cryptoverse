// The 3D bitcoin model (public/bitcoin.glb, ~6.5 MB) was recovered from the
// original Netlify deployment. If it isn't committed to the repo yet, download
// it at build time. Never fails the build: without it the home page simply
// skips the 3D coin.
import { existsSync, writeFileSync } from "node:fs";

const target = new URL("../public/bitcoin.glb", import.meta.url);
const source = "https://crypto-verse001x.netlify.app/bitcoin.glb";

if (existsSync(target)) {
  console.log("bitcoin.glb already present");
} else {
  try {
    const res = await fetch(source);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    writeFileSync(target, Buffer.from(await res.arrayBuffer()));
    console.log("Downloaded bitcoin.glb from", source);
  } catch (err) {
    console.warn("Could not download bitcoin.glb, building without it:", err.message);
  }
}
