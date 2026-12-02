import clamp from "../src/clamp.js";

describe("valid inputs", () => {
    test("clamp an integer in range", () => {
        expect(clamp(3, 1, 5)).toBe(3);
    });

    test("decimal in range", () => {
        expect(clamp(4.2, 4, 4.7)).toBe(4.2);
    });

    test("number above range", () => {
        expect(clamp(5, 1, 4)).toBe(4);
    });

    test("number below range", () => {
        expect(clamp(-6, -1, 4)).toBe(-1);
    });

    test("number at edge of range", () => {
        expect(clamp(1, 1, 5)).toBe(1);
    });
});

describe("invalid inputs", () => {
    // null should be recognized as invalid input, instead of converting it to 0 as default
    test('null number', () => {
        expect(() => clamp(null, 2, 5)).toThrow();
    });

    test('NaN number', () => {
        expect(() => clamp(3, NaN, 5.2)).toThrow();
    });

    test('invalid string parameter', () => {
        expect(() => clamp("five", 0, 10)).toThrow();
    });

    test('invalid clamp range', () => {
        expect(() => clamp(5, 10, 0)).toThrow();
    });
});