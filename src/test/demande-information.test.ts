import { describe, expect, it } from "vitest";
import { schema } from "@/lib/demande-information";

const valid = {
  entreprise: "Entreprise test", presentation: "Une entreprise spécialisée dans les métiers du numérique.",
  prenom: "Camille", nom: "Exemple", email: "camille@example.org", interet: "atelier", consentement: true,
};

describe("Validation des demandes d’information", () => {
  it("accepte une demande complète sans champs facultatifs", () => {
    expect(schema.safeParse(valid).success).toBe(true);
  });
  it("exige une présentation de 30 caractères minimum", () => {
    expect(schema.safeParse({ ...valid, presentation: "a".repeat(29) }).success).toBe(false);
    expect(schema.safeParse({ ...valid, presentation: "a".repeat(30) }).success).toBe(true);
  });
  it("limite la présentation à 1500 caractères", () => {
    expect(schema.safeParse({ ...valid, presentation: "a".repeat(1501) }).success).toBe(false);
    expect(schema.safeParse({ ...valid, presentation: "a".repeat(1500) }).success).toBe(true);
  });
  it("exige le consentement pour le recontact", () => {
    expect(schema.safeParse({ ...valid, consentement: false }).success).toBe(false);
    expect(schema.safeParse({ ...valid, consentement: undefined }).success).toBe(false);
  });
  it("accepte uniquement les quatre choix fournis", () => {
    for (const interet of ["atelier", "stand", "partenariat", "indecis"]) {
      expect(schema.safeParse({ ...valid, interet }).success).toBe(true);
    }
    expect(schema.safeParse({ ...valid, interet: "autre" }).success).toBe(false);
  });
  it("refuse les liens dangereux", () => {
    expect(schema.safeParse({ ...valid, site_web: "javascript:alert(1)" }).success).toBe(false);
    expect(schema.safeParse({ ...valid, site_web: "https://example.org" }).success).toBe(true);
  });
  it("refuse les adresses invalides et le champ anti-spam rempli", () => {
    expect(schema.safeParse({ ...valid, email: "invalide" }).success).toBe(false);
    expect(schema.safeParse({ ...valid, website_confirm: "robot" }).success).toBe(false);
  });
});