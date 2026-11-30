import { describe, expect, it } from "vitest";
import { subjects } from "./App";

describe("simulated I semester result", () => {
  it("contains the six required records with exact credits", () => {
    expect(subjects.map((subject) => subject.name)).toEqual([
      "M1 – Engineering Mathematics I",
      "Engineering Chemistry",
      "C Programming",
      "Linear Algebra",
      "CAD Laboratory",
      "UNIX Programming Laboratory",
    ]);
    expect(subjects.map((subject) => subject.credits)).toEqual([4, 4, 4, 4, 3, 3]);
    expect(subjects.every((subject) => subject.grade === "F")).toBe(true);
  });
});
