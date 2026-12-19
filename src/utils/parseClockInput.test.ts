import { describe, expect, it } from "vitest";
import { parseClockInput } from "./parseClockInput";

describe("parseClockInput", () => {
  it("converts minutes and seconds to total seconds", () => {
    expect(parseClockInput("10", "00")).toBe(600);
    expect(parseClockInput("8", "30")).toBe(510);
    expect(parseClockInput("0", "5")).toBe(5);
  });

  it("treats empty fields as zero", () => {
    expect(parseClockInput("5", "")).toBe(300);
    expect(parseClockInput("", "45")).toBe(45);
    expect(parseClockInput(" ", " ")).toBe(0);
  });

  it("rejects seconds above 59", () => {
    expect(parseClockInput("5", "60")).toBeNull();
  });

  it("rejects non-digits and more than two digits", () => {
    expect(parseClockInput("1a", "00")).toBeNull();
    expect(parseClockInput("100", "00")).toBeNull();
    expect(parseClockInput("1", "-5")).toBeNull();
    expect(parseClockInput("1.5", "00")).toBeNull();
  });
});
