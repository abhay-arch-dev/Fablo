import { describe, expect, it } from 'vitest';
import { formatTime } from './format';
import { clamp } from './math';

describe('helpers', () => {
  it('formatTime', () => {
    expect(formatTime(0)).toBe('0:00');
    expect(formatTime(9.9)).toBe('0:09');
    expect(formatTime(75.4)).toBe('1:15');
    expect(formatTime(-3)).toBe('0:00');
  });

  it('clamp', () => {
    expect(clamp(5, 0, 10)).toBe(5);
    expect(clamp(-1, 0, 10)).toBe(0);
    expect(clamp(11, 0, 10)).toBe(10);
  });
});
