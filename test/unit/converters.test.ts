import { describe, expect, it } from "vitest";
import {
  convertStringBooleanToNumber,
  splitCsvText,
} from "~/lib/csv/converters";

describe("CSV Converters", () => {
  describe("convertStringBooleanToNumber", () => {
    it("converts true strings to 1", () => {
      expect(convertStringBooleanToNumber("true")).toBe(1);
      expect(convertStringBooleanToNumber("TRUE")).toBe(1);
    });

    it("converts false strings to 0", () => {
      expect(convertStringBooleanToNumber("false")).toBe(0);
      expect(convertStringBooleanToNumber("FALSE")).toBe(0);
    });

    it("returns original string for non-boolean values", () => {
      expect(convertStringBooleanToNumber("test")).toBe("test");
    });
  });

  describe("splitCsvText", () => {
    it("correctly splits basic CSV text", () => {
      const input = "a,b,c\n1,2,3";
      expect(splitCsvText(input)).toEqual([
        ["a", "b", "c"],
        ["1", "2", "3"],
      ]);
    });

    it("handles quoted values with commas", () => {
      const input = 'a,"b,c",d\n1,"2,3",4';
      expect(splitCsvText(input)).toEqual([
        ["a", '"b,c"', "d"],
        ["1", '"2,3"', "4"],
      ]);
    });
  });
});
