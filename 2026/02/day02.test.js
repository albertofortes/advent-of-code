import { calculateDistance } from "./day02.ts"

const input = "roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv"

describe('Day 02', () => {
  it('Part 1', () => {
    expect(calculateDistance('obbvb', input)).toBe(16)
    expect(calculateDistance('roygbv', input)).toBe(11)
    expect(calculateDistance('vbgyor', input)).toBe(30)
    expect(calculateDistance('vvvvvv', input)).toBe(35)
  });

  it('continues through the repeating waypoint pattern', () => {
    expect(calculateDistance('rrrr', input)).toBe(24)
  })

  it('rejects invalid colors', () => {
    expect(() => calculateDistance('x', input)).toThrow('Invalid instruction: x')
  })
});