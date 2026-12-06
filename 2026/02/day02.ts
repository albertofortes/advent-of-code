/*
The waypoints appear in a repeating pattern of six colors: red (r), orange (o), yellow (y), green (g), blue (b), and violet (v). 
The robot starts at a red waypoint. So, the first few waypoints look like this:
roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv...

The robot always goes to the very next waypoint of the indicated color. So, if the robot were at a red waypoint, an instruction of o would cause it to travel a distance of 1 (to the waypoint directly in front of it), while an instruction of r would cause it to travel a distance of 6 before it found the next red waypoint.
*/

import * as fs from 'fs'
import * as path from 'path'
import { fileURLToPath } from 'url'

const currentDir: string = path.dirname(fileURLToPath(import.meta.url))

const input: string = fs.readFileSync(path.join(currentDir, 'input.txt'), { encoding: 'utf8' })
//const input = "roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv"

const waypointPattern: string = 'roygbv'

export function calculateDistance(instructions: string): number {
  let distance: number = 0
  
  for (const instruction of instructions) {
    const targetColorIndex: number = waypointPattern.indexOf(instruction)

    if (targetColorIndex === -1) {
      throw new Error(`Invalid instruction: ${instruction}`)
    }

    const currentColorIndex: number = distance % waypointPattern.length
    const steps: number = (targetColorIndex - currentColorIndex + waypointPattern.length) % waypointPattern.length || waypointPattern.length
    distance += steps
  }
  return distance
}

const totalDistance: number = calculateDistance(input.trim())
console.log(`Part 1. Total distance traveled: ${totalDistance}`)


