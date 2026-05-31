export function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function seededNumber(seed: string, min = 0, max = 1): number {
  const hash = hashString(seed);
  const normalized = hash / 0xffffffff;
  return min + normalized * (max - min);
}

export function seededInt(seed: string, min: number, max: number): number {
  return Math.floor(seededNumber(seed, min, max + 1));
}

export function makeId(seed: string): string {
  const now = Date.now().toString(36);
  const hash = hashString(`${seed}:${now}`).toString(36);
  return `${now}-${hash}`;
}
