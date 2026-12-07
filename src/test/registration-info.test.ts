import { describe, expect, it } from "vitest";
import { registrationInfo } from "@/lib/registration-info";

describe("event participation conditions", () => {
  it("covers third-year middle school and second-year high school only", () => {
    expect(registrationInfo.eligibleLevels).toEqual(["college-3", "lycee-2"]);
  });
  it("requires voluntary participation", () => {
    expect(registrationInfo.voluntary).toBe(true);
  });
  it("uses groups of 10 girls", () => {
    expect(registrationInfo.groupSize).toBe(10);
  });
  it("requires a supervisor from the school", () => {
    expect(registrationInfo.schoolSupervisorRequired).toBe(true);
  });
});