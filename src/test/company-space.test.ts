import { describe, expect, it } from "vitest";
import { companyEngagements, companyNetworks } from "@/lib/company-space";

describe("company space", () => {
  it("lists four ways for a company to get involved", () => {
    expect(companyEngagements).toHaveLength(4);
    expect(companyEngagements.map((engagement) => engagement.name)).toEqual([
      "Ouvrir ses portes",
      "Faire témoigner vos collaboratrices",
      "Animer un atelier",
      "Soutenir l'événement",
    ]);
  });
  it("links every network to its official https site", () => {
    expect(companyNetworks).toHaveLength(3);
    for (const network of companyNetworks) {
      expect(network.url.startsWith("https://")).toBe(true);
      expect(network.linkLabel.length).toBeGreaterThan(0);
    }
  });
  it("keeps the Elles bougent official site as a network", () => {
    const ellesBougent = companyNetworks.find((network) => network.name === "Elles bougent");
    expect(ellesBougent?.url).toBe("https://www.ellesbougent.com/");
  });
  it("shows TechPourToutes first in the network list", () => {
    expect(companyNetworks[0].name).toBe("TechPourToutes");
    expect(companyNetworks[0].url).toBe("https://www.techpourtoutes.io/");
  });
});
