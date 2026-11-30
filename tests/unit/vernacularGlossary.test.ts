import { describe, expect, it } from "vitest";
import {
  findGlossaryTerm,
  VERNACULAR_GLOSSARY,
} from "../../src/domain/vernacularGlossary";

describe("vernacular glossary", () => {
  it("contains all core informal wage terms with complete bilingual scaffolding", () => {
    const requiredIds = [
      "dihadi",
      "peshgi",
      "kharcha",
      "theka",
      "hisaab",
      "hafta",
    ];
    for (const id of requiredIds) {
      const term = findGlossaryTerm(id);
      expect(term).toBeDefined();
      expect(term?.termHi.length).toBeGreaterThan(0);
      expect(term?.meaningHi.length).toBeGreaterThan(0);
      expect(term?.meaningEn.length).toBeGreaterThan(0);
      expect(term?.spokenAudioText.length).toBeGreaterThan(0);
      expect(term?.example.hi.length).toBeGreaterThan(0);
      expect(term?.commonConfusion.hi.length).toBeGreaterThan(0);
    }
  });

  it("finds terms by Hindi or English query", () => {
    const byHindi = findGlossaryTerm("दिहाड़ी");
    expect(byHindi?.id).toBe("dihadi");

    const byEnglish = findGlossaryTerm("Peshgi");
    expect(byEnglish?.id).toBe("peshgi");

    const byLumpSum = findGlossaryTerm("theka");
    expect(byLumpSum?.id).toBe("theka");
  });

  it("has valid non-empty glossary collection", () => {
    expect(VERNACULAR_GLOSSARY.length).toBeGreaterThanOrEqual(6);
  });
});
