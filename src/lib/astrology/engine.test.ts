import { describe, expect, it } from "vitest";
import { calculateCompatibility } from "@/lib/astrology/engine";
import type { PersonInput } from "@/lib/types";

const personA: PersonInput = {
  nameOrHandle: "@luna",
  birthDate: "1994-05-12",
  birthTime: "08:30",
  birthLocation: "Stockholm, Sweden",
  displayName: "Luna"
};

const personB: PersonInput = {
  nameOrHandle: "@sol",
  birthDate: "1992-11-03",
  birthTime: "21:10",
  birthLocation: "Lisbon, Portugal",
  displayName: "Sol"
};

describe("calculateCompatibility", () => {
  it("returns the same result for the same inputs", () => {
    expect(calculateCompatibility(personA, personB)).toEqual(calculateCompatibility(personA, personB));
  });

  it("uses high precision mode when both birth dates are present", () => {
    const result = calculateCompatibility(personA, personB);
    expect(result.precisionMode).toBe("high");
    expect(result.fallbackWarning).toBeUndefined();
    expect(result.synastryRows).toHaveLength(6);
  });

  it("uses fallback mode when exact birth data is missing", () => {
    const result = calculateCompatibility({ nameOrHandle: "@mystery" }, personB);
    expect(result.precisionMode).toBe("fallback");
    expect(result.fallbackWarning).toContain("Calibration Warning");
  });
});
