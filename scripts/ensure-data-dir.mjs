import { mkdir } from "node:fs/promises";
import { join } from "node:path";

await mkdir(join(process.cwd(), ".data"), { recursive: true });
console.log("Local data directory ready: .data");
