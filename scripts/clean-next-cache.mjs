import { rm } from "node:fs/promises";
import { resolve } from "node:path";

const cacheDirectory = resolve(process.cwd(), ".next");

await rm(cacheDirectory, { recursive: true, force: true });
console.log(`[clean-next-cache] removed ${cacheDirectory}`);
