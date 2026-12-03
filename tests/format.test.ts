import { describe, it, expect } from "vitest";
import { formatPKR } from "@/src/lib/format";

describe("formatPKR", () => {
  it("formats an integer PKR amount with the local symbol and thousands separators", () => {
    // "Rs" is the local retail display form of PKR in Pakistan (en-PK, narrowSymbol).
    expect(formatPKR(185000)).toMatch(/^Rs\s?185,000$/);
  });

  it("formats zero and large amounts without decimals", () => {
    expect(formatPKR(0)).toMatch(/0/);
    expect(formatPKR(1_340_000)).toMatch(/1,340,000/);
  });
});
