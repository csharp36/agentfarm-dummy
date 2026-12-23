import { describe, expect, it } from 'vitest';
import { add } from '../src/add';

describe('add', () => {
  it('adds positive numbers', () => {
    expect(add(2, 3)).toBe(5);
    expect(add(100, 250)).toBe(350);
  });

  it('adds negative numbers and mixed-sign numbers', () => {
    expect(add(-2, -3)).toBe(-5);
    expect(add(-2, 5)).toBe(3);
    expect(add(5, -8)).toBe(-3);
    expect(add(7, -7)).toBe(0);
  });

  it('handles +0 and -0 according to IEEE-754', () => {
    expect(add(0, 0)).toBe(0);
    expect(add(-0, -0)).toBe(-0);
    expect(add(0, -0)).toBe(0);
    expect(add(-0, 0)).toBe(0);
    expect(add(5, 0)).toBe(5);
    expect(add(0, -5)).toBe(-5);
  });

  it('adds floating-point numbers accurately', () => {
    expect(add(0.1, 0.2)).toBeCloseTo(0.3);
    expect(add(-1.5, 2.25)).toBeCloseTo(0.75);
    expect(add(-0.1, -0.2)).toBeCloseTo(-0.3);
  });

  it('returns NaN when either or both arguments are NaN', () => {
    expect(add(Number.NaN, 1)).toBeNaN();
    expect(add(1, Number.NaN)).toBeNaN();
    expect(add(Number.NaN, Number.NaN)).toBeNaN();
    expect(add(Number.NaN, Number.POSITIVE_INFINITY)).toBeNaN();
    expect(add(Number.NEGATIVE_INFINITY, Number.NaN)).toBeNaN();
  });

  it('handles Infinity according to IEEE-754', () => {
    expect(add(Number.POSITIVE_INFINITY, 0)).toBe(Number.POSITIVE_INFINITY);
    expect(add(Number.POSITIVE_INFINITY, 42)).toBe(Number.POSITIVE_INFINITY);
    expect(add(Number.POSITIVE_INFINITY, -42)).toBe(Number.POSITIVE_INFINITY);
    expect(add(42, Number.POSITIVE_INFINITY)).toBe(Number.POSITIVE_INFINITY);
    expect(add(Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY)).toBe(
      Number.POSITIVE_INFINITY,
    );
    expect(
      add(Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY),
    ).toBeNaN();
  });

  it('handles -Infinity according to IEEE-754', () => {
    expect(add(Number.NEGATIVE_INFINITY, 0)).toBe(Number.NEGATIVE_INFINITY);
    expect(add(Number.NEGATIVE_INFINITY, 42)).toBe(Number.NEGATIVE_INFINITY);
    expect(add(Number.NEGATIVE_INFINITY, -42)).toBe(Number.NEGATIVE_INFINITY);
    expect(add(42, Number.NEGATIVE_INFINITY)).toBe(Number.NEGATIVE_INFINITY);
    expect(add(Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY)).toBe(
      Number.NEGATIVE_INFINITY,
    );
    expect(
      add(Number.NEGATIVE_INFINITY, Number.POSITIVE_INFINITY),
    ).toBeNaN();
  });
});
