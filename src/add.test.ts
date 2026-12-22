import { describe, expect, it } from 'vitest';
import { add } from './add';

describe('add', () => {
  describe('finite numbers', () => {
    it('adds positive integers', () => {
      expect(add(2, 3)).toBe(5);
    });

    it('adds negative integers', () => {
      expect(add(-4, -6)).toBe(-10);
    });

    it('adds mixed positive and negative integers', () => {
      expect(add(10, -3)).toBe(7);
      expect(add(-10, 3)).toBe(-7);
      expect(add(5, -5)).toBe(0);
    });

    it('handles +0 and -0 according to IEEE-754', () => {
      expect(add(0, 0)).toBe(0);
      expect(add(+0, -0)).toBe(+0);
      expect(add(-0, +0)).toBe(+0);
      expect(add(-0, -0)).toBe(-0);
      expect(add(7, 0)).toBe(7);
      expect(add(0, -7)).toBe(-7);
    });

    it('adds fractional floating-point numbers', () => {
      expect(add(1.5, 2.25)).toBe(3.75);
      expect(add(-1.5, 0.25)).toBe(-1.25);
      expect(add(0.1, 0.2)).toBeCloseTo(0.3);
      expect(add(0.1, 0.2)).toBe(0.1 + 0.2);
    });
  });

  describe('non-finite IEEE-754 inputs', () => {
    it('propagates NaN in the first, second, or both operands without throwing', () => {
      expect(add(NaN, 1)).toBeNaN();
      expect(add(1, NaN)).toBeNaN();
      expect(add(NaN, NaN)).toBeNaN();
      expect(add(NaN, Infinity)).toBeNaN();
      expect(add(-Infinity, NaN)).toBeNaN();
    });

    it('propagates Infinity and -Infinity with finite operands', () => {
      expect(add(Infinity, 1)).toBe(Infinity);
      expect(add(1, Infinity)).toBe(Infinity);
      expect(add(Infinity, -100)).toBe(Infinity);
      expect(add(-Infinity, 1)).toBe(-Infinity);
      expect(add(1, -Infinity)).toBe(-Infinity);
      expect(add(-Infinity, 100)).toBe(-Infinity);
    });

    it('adds matching infinities', () => {
      expect(add(Infinity, Infinity)).toBe(Infinity);
      expect(add(-Infinity, -Infinity)).toBe(-Infinity);
    });

    it('returns NaN for indeterminate opposite infinities without throwing', () => {
      expect(add(Infinity, -Infinity)).toBeNaN();
      expect(add(-Infinity, Infinity)).toBeNaN();
    });
  });
});
