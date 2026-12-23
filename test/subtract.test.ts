import { describe, expect, it } from 'vitest';
import { subtract } from '../src/subtract';

describe('subtract', () => {
  describe('finite numbers', () => {
    it('subtracts positive numbers', () => {
      expect(subtract(5, 3)).toBe(2);
      expect(subtract(3, 5)).toBe(-2);
      expect(subtract(10, 10)).toBe(0);
    });

    it('subtracts negative and mixed-sign numbers', () => {
      expect(subtract(-5, -3)).toBe(-2);
      expect(subtract(-3, -5)).toBe(2);
      expect(subtract(5, -3)).toBe(8);
      expect(subtract(-5, 3)).toBe(-8);
    });

    it('handles +0 and -0 according to IEEE-754', () => {
      expect(subtract(7, 0)).toBe(7);
      expect(subtract(0, 7)).toBe(-7);
      expect(Object.is(subtract(+0, +0), +0)).toBe(true);
      expect(Object.is(subtract(-0, -0), +0)).toBe(true);
      expect(Object.is(subtract(+0, -0), +0)).toBe(true);
      expect(Object.is(subtract(-0, +0), -0)).toBe(true);
    });

    it('subtracts floating-point numbers accurately', () => {
      expect(subtract(0.3, 0.1)).toBeCloseTo(0.2);
      expect(subtract(-0.3, -0.1)).toBeCloseTo(-0.2);
      expect(subtract(1.5, 0.25)).toBe(1.25);
    });
  });

  describe('IEEE-754 non-finite semantics', () => {
    it('returns NaN when either or both arguments are NaN', () => {
      expect(subtract(NaN, 1)).toBeNaN();
      expect(subtract(1, NaN)).toBeNaN();
      expect(subtract(NaN, NaN)).toBeNaN();
      expect(subtract(NaN, Infinity)).toBeNaN();
      expect(subtract(-Infinity, NaN)).toBeNaN();
    });

    it('handles Infinity as the first operand', () => {
      expect(subtract(Infinity, 0)).toBe(Infinity);
      expect(subtract(Infinity, 42)).toBe(Infinity);
      expect(subtract(Infinity, -42)).toBe(Infinity);
      expect(subtract(Infinity, -Infinity)).toBe(Infinity);
      expect(subtract(Infinity, Infinity)).toBeNaN();
    });

    it('handles -Infinity as the first operand', () => {
      expect(subtract(-Infinity, 0)).toBe(-Infinity);
      expect(subtract(-Infinity, 42)).toBe(-Infinity);
      expect(subtract(-Infinity, -42)).toBe(-Infinity);
      expect(subtract(-Infinity, Infinity)).toBe(-Infinity);
      expect(subtract(-Infinity, -Infinity)).toBeNaN();
    });

    it('handles ±Infinity as the second operand with finite first operand', () => {
      expect(subtract(0, Infinity)).toBe(-Infinity);
      expect(subtract(42, Infinity)).toBe(-Infinity);
      expect(subtract(-42, Infinity)).toBe(-Infinity);
      expect(subtract(0, -Infinity)).toBe(Infinity);
      expect(subtract(42, -Infinity)).toBe(Infinity);
      expect(subtract(-42, -Infinity)).toBe(Infinity);
    });
  });
});
