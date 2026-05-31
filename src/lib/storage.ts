import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { calculateCompatibility } from "@/lib/astrology/engine";
import { makeId } from "@/lib/hash";
import type { MatchRecord, PersonInput, ProductKind, PurchaseState, StoredPersonInput } from "@/lib/types";

const dataDir = join(process.cwd(), ".data");
const dbPath = join(dataDir, "matches.json");

type Database = {
  matches: MatchRecord[];
};

export async function createMatch(personA: PersonInput, personB: PersonInput): Promise<MatchRecord> {
  const db = await readDb();
  const result = calculateCompatibility(personA, personB);
  const match: MatchRecord = {
    id: makeId(`${personA.nameOrHandle}:${personB.nameOrHandle}`),
    createdAt: new Date().toISOString(),
    personA: sanitizePerson(personA),
    personB: sanitizePerson(personB),
    result,
    purchases: { customization: false, report: false }
  };
  db.matches.unshift(match);
  await writeDb(db);
  return match;
}

export async function getMatch(id: string): Promise<MatchRecord | null> {
  const db = await readDb();
  return db.matches.find((match) => match.id === id) || null;
}

export async function updateUnlock(id: string, product: ProductKind): Promise<MatchRecord | null> {
  const db = await readDb();
  const index = db.matches.findIndex((match) => match.id === id);
  if (index === -1) return null;
  db.matches[index] = {
    ...db.matches[index],
    purchases: {
      ...db.matches[index].purchases,
      [product]: true
    } satisfies PurchaseState
  };
  await writeDb(db);
  return db.matches[index];
}

export async function deleteMatch(id: string): Promise<boolean> {
  const db = await readDb();
  const before = db.matches.length;
  db.matches = db.matches.filter((match) => match.id !== id);
  await writeDb(db);
  return db.matches.length !== before;
}

function sanitizePerson(person: PersonInput): StoredPersonInput {
  return {
    nameOrHandle: person.nameOrHandle.trim(),
    birthDate: emptyToUndefined(person.birthDate),
    birthTime: emptyToUndefined(person.birthTime),
    birthLocation: emptyToUndefined(person.birthLocation),
    displayName: emptyToUndefined(person.displayName),
    socialHandle: emptyToUndefined(person.socialHandle),
    avatarUrl: emptyToUndefined(person.avatarUrl)
  };
}

async function readDb(): Promise<Database> {
  await mkdir(dataDir, { recursive: true });
  try {
    const raw = await readFile(dbPath, "utf8");
    const parsed = JSON.parse(raw) as Database;
    return { matches: Array.isArray(parsed.matches) ? parsed.matches : [] };
  } catch {
    return { matches: [] };
  }
}

async function writeDb(db: Database) {
  await mkdir(dataDir, { recursive: true });
  await writeFile(dbPath, JSON.stringify(db, null, 2), "utf8");
}

function emptyToUndefined(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}
