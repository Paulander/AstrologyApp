export type PrecisionMode = "high" | "fallback";

export type ThemeId = "default" | "midnight-gold" | "celestial-noir" | "astral-minimalist";

export type ProductKind = "customization" | "report";

export type PurchaseState = {
  customization: boolean;
  report: boolean;
};

export type PersonInput = {
  nameOrHandle: string;
  birthDate?: string;
  birthTime?: string;
  birthLocation?: string;
  displayName?: string;
  socialHandle?: string;
  avatarUrl?: string;
  bio?: string;
};

export type StoredPersonInput = Omit<PersonInput, "bio">;

export type MoonPhase = {
  name: string;
  index: number;
  illumination: number;
  age: number;
};

export type SynastryRow = {
  label: string;
  matchIndicator: string;
  chart1Coordinate: string;
  chart2Coordinate: string;
  calculatedAspect: string;
  orbDeviation: string;
  compatibilityWeight: string;
  relationshipDynamics: string;
  score: number;
};

export type CompatibilityResult = {
  score: number;
  verdict: string;
  precisionMode: PrecisionMode;
  fallbackWarning?: string;
  strongestLines: string[];
  moonA: MoonPhase;
  moonB: MoonPhase;
  sunSignA: string;
  sunSignB: string;
  synastryRows: SynastryRow[];
  generatedAt: string;
};

export type MatchRecord = {
  id: string;
  createdAt: string;
  personA: StoredPersonInput;
  personB: StoredPersonInput;
  result: CompatibilityResult;
  purchases: PurchaseState;
};
