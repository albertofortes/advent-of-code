import * as fs from 'fs'
import * as path from 'path'
import { fileURLToPath } from 'url'

const currentDir: string = path.dirname(fileURLToPath(import.meta.url))

/**
 * Input a list of each container's ID number for you to reference.
 * Part One:
 * 1. Identify the three most common IDs in the list
 * 2. What do you get if you multiply together the three IDs which appear most often?
 * Part Two:
 * 1. Identify the three less common IDs in the list
 * 2. What do you get if you multiply together the three IDs which appear least often?
 */

const data: number[] = fs.readFileSync(path.join(currentDir, 'input.txt'), { encoding: 'utf8' })
  .split('\n')
  .map((supply: string): number => parseInt(supply, 10))

const supplies: Set<number> = new Set(data)

// key = supplies item, value = 0 default count value
const suppliesMap: Map<number, number> = new Map(
  [...supplies].map((supply: number): [number, number] => [supply, 0])
)

// read array and addin 1 to each value
for (const id of data) {
  suppliesMap.set(id, (suppliesMap.get(id) ?? 0) + 1)
}

// sort by value, highest to lowest
const sortedSupplies: Map<number, number> = new Map(
  [...suppliesMap].sort(([, a]: [number, number], [, b]: [number, number]): number => b - a)
)

// Part 1
// multiply the keys (IDs) of the 3 most common entries
function challengeOne(sortedSupplies: Map<number, number>): number {
  const top3: [number, number][] = [...sortedSupplies].slice(0, 3)
  return top3.reduce((result: number, [key]: [number, number]): number => result * key, 1)
}

// Part 2
// multiply the keys (IDs) of the 3 less common entries
function challengeTwo(sortedSupplies: Map<number, number>): number {
  const less3: [number, number][] = [...sortedSupplies].slice(-3)
  return less3.reduce((result: number, [key]: [number, number]): number => result * key, 1)
}


/*
data.forEach((element: number): void => {
  console.log(`ID: ${element}`)
})

supplies.forEach((element: number): void => {
  console.log(`supply: ${element}`)
})

sortedSupplies.forEach((value: number, key: number): void => {
  console.log(`${key} -> ${value}`)
})

console.log('Data count: ', data.length)
console.log('Set count: ', supplies.size)
console.log('Map count: ', suppliesMap.size)
console.log('challengeOne: ', challengeOne(sortedSupplies))
console.log('challengeTwo: ', challengeTwo(sortedSupplies))
*/

module.exports = { challengeOne, challengeTwo }