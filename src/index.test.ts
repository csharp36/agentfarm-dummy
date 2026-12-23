import { describe, expect, it } from 'vitest';
import { add, subtract } from './index';

describe('index re-exports', () => {
  it('re-exports add', () => {
    expect(add(2, 3)).toBe(5);
  });

  it('re-exports subtract', () => {
    expect(subtract(5, 3)).toBe(2);
  });
});
