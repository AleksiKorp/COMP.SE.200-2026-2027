import clamp from "../src/clamp.js";

describe('clamp', () => {
  describe('numbers inside the range', () => {
    it('returns the original value', () => {
      expect(clamp(0, -5, 5)).toBe(0);
      expect(clamp(3, -5, 5)).toBe(3);
      expect(clamp(-3, -5, 5)).toBe(-3);
    });
  });

  describe('numbers below the lower bound', () => {
    it('returns the lower bound', () => {
      expect(clamp(-10, -5, 5)).toBe(-5);
      expect(clamp(-100, -5, 5)).toBe(-5);
    });
  });

  describe('numbers above the upper bound', () => {
    it('returns the upper bound', () => {
      expect(clamp(10, -5, 5)).toBe(5);
      expect(clamp(100, -5, 5)).toBe(5);
    });
  });

  describe('boundary values', () => {
    it('returns the lower bound when equal to lower', () => {
      expect(clamp(-5, -5, 5)).toBe(-5);
    });

    it('returns the upper bound when equal to upper', () => {
      expect(clamp(5, -5, 5)).toBe(5);
    });
  });

  describe('type coercion', () => {
    it('coerces string values to numbers', () => {
      expect(clamp('3', '-5', '5')).toBe(3);
      expect(clamp('10', '-5', '5')).toBe(5);
      expect(clamp('-10', '-5', '5')).toBe(-5);
    });
  });

  describe('special numeric values', () => {
    it('clamps positive infinity to the upper bound', () => {
      expect(clamp(Infinity, -5, 5)).toBe(5);
    });

    it('clamps negative infinity to the lower bound', () => {
      expect(clamp(-Infinity, -5, 5)).toBe(-5);
    });

    it('returns NaN when number is NaN', () => {
      expect(Number.isNaN(clamp(NaN, -5, 5))).toBe(true);
    });
  });

  describe('documentation examples', () => {
    it('matches the documented behavior', () => {
      expect(clamp(-10, -5, 5)).toBe(-5);
      expect(clamp(10, -5, 5)).toBe(5);
    });
  });
});