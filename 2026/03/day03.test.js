import { countSquares } from "./day03.ts"

describe('Day 03', () => {
  it('finds one square', () => {
    expect(countSquares(`#...#
.....
.....
.....
#...#`)).toBe(1)

    expect(countSquares(`.#..#
.....
.....
.#..#
.....`)).toBe(1)
  })

  it('finds two squares', () => {
    expect(countSquares(`#..#
.##.
.##.
#..#`)).toBe(2)

    expect(countSquares(`#...#
.....
..#.#
.....
#.#.#`)).toBe(2)
  })

  it('returns 0 when there are no squares', () => {
    expect(countSquares(`#.#
...
#..`)).toBe(0)
  })

   it('finds five squares', () => {
    expect(countSquares(`#.#.#
.....
#.#.#
.....
#.#.#`)).toBe(5)
  })

  it('finds thirty squares', () => {
    expect(countSquares(`#####
#####
#####
#####
#####`)).toBe(30)
  })
})
