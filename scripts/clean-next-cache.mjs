import { readdir, rm } from "node:fs/promises";
import { resolve } from "node:path";

const cacheDirectory = resolve(process.cwd(), ".next");
const appleDoubleRoots = ["docs", "output", "public", "scripts", "src", "tmp"];

async function removeAppleDoubleFiles(directory) {
  let entries;

  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (error?.code === "ENOENT") return 0;
    throw error;
  }

  let removed = 0;

  for (const entry of entries) {
    const entryPath = resolve(directory, entry.name);

    if (entry.name.startsWith("._")) {
      await rm(entryPath, { recursive: true, force: true });
      removed += 1;
      continue;
    }

    if (entry.isDirectory()) {
      removed += await removeAppleDoubleFiles(entryPath);
    }
  }

  return removed;
}

await rm(cacheDirectory, { recursive: true, force: true });
console.log(`[clean-next-cache] removed ${cacheDirectory}`);

let removedAppleDoubleFiles = 0;
for (const entry of await readdir(process.cwd(), { withFileTypes: true })) {
  if (entry.isFile() && entry.name.startsWith("._")) {
    await rm(resolve(process.cwd(), entry.name), { force: true });
    removedAppleDoubleFiles += 1;
  }
}

for (const root of appleDoubleRoots) {
  removedAppleDoubleFiles += await removeAppleDoubleFiles(resolve(process.cwd(), root));
}

console.log(
  `[clean-next-cache] removed ${removedAppleDoubleFiles} AppleDouble file(s)`,
);
