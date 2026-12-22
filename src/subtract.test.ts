import { describe, expect, it } from 'vitest';
import { subtract } from './subtract';

describe('subtract', () => {
  describe('finite numbers', () => {
    it('subtracts positive integers', () => {
      expect(subtract(5, 3)).toBe(2);
      expect(subtract(3, 5)).toBe(-2);
      expect(subtract(42, 42)).toBe(0);
    });

    it('subtracts negative integers', () => {
      expect(subtract(-5, -3)).toBe(-2);
      expect(subtract(-3, -5)).toBe(2);
      expect(subtract(-5, 3)).toBe(-8);
      expect(subtract(5, -3)).toBe(8);
    });

    it('handles +0 and -0 according to IEEE-754', () => {
      expect(subtract(5, 0)).toBe(5);
      expect(subtract(0, 5)).toBe(-5);
      expect(subtract(0, 0)).toBe(0);
      expect(subtract(0, -0)).toBe(0);
      expect(subtract(-0, -0)).toBe(0);
      expect(subtract(-0, 0)).toBe(-0);
    });

    it('subtracts fractional floating-point numbers', () => {
      expect(subtract(1.5, 0.25)).toBe(1.25);
      expect(subtract(-2.5, 1.25)).toBe(-3.75);
      expect(subtract(0.3, 0.1)).toBe(0.3 - 0.1);
      expect(subtract(0.3, 0.1)).toBeCloseTo(0.2);
    });
  });

  describe('non-finite IEEE-754 inputs', () => {
    it('propagates NaN without throwing', () => {
      expect(subtract(NaN, 1)).toBeNaN();
      expect(subtract(1, NaN)).toBeNaN();
      expect(subtract(NaN, NaN)).toBeNaN();
      expect(subtract(NaN, Infinity)).toBeNaN();
      expect(subtract(-Infinity, NaN)).toBeNaN();
    });

    it('handles Infinity and -Infinity with finite operands', () => {
      expect(subtract(Infinity, 1)).toBe(Infinity);
      expect(subtract(1, Infinity)).toBe(-Infinity);
      expect(subtract(-Infinity, 1)).toBe(-Infinity);
      expect(subtract(1, -Infinity)).toBe(Infinity);
    });

    it('handles opposite-signed infinities', () => {
      expect(subtract(Infinity, -Infinity)).toBe(Infinity);
      expect(subtract(-Infinity, Infinity)).toBe(-Infinity);
    });

    it('returns NaN for indeterminate infinity subtractions without throwing', () => {
      expect(subtract(Infinity, Infinity)).toBeNaN();
      expect(subtract(-Infinity, -Infinity)).toBeNaN();
    });
  });
});
