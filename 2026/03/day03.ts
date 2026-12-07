/*
* The map is a grid where each position either contains a tree (#) or just ground (.). 
Your job is to count the number of times that four trees occur exactly at the four corners of a grid-aligned square.
*/

import * as fs from 'fs'
import * as path from 'path'
import { fileURLToPath } from 'url'

const currentDir: string = path.dirname(fileURLToPath(import.meta.url))

const input: string = fs.readFileSync(path.join(currentDir, 'input.txt'), { encoding: 'utf8' })

const TREE = '#'

/*
 * For every pair of trees on the same row (top-left and top-right corners),
 * the side length is the distance between them. The square exists if the row
 * that same distance below also has trees in both columns.
 */
export function countSquares(map: string): number {
  const forest: string[] = map.split('\n')

  //console.log('forest: ', forest)
  
  const isTree = (row: number, col: number): boolean => forest[row]?.[col] === TREE

  let squares: number = 0

  forest.forEach((row: string, topRow: number) => {
    // Columns with a tree in this row
    const treeCols: number[] = []
    for (let col = 0; col < row.length; col++) {
      if (row[col] === TREE) treeCols.push(col)
    }

    console.log('treeCols: ', treeCols)

    for (let i = 0; i < treeCols.length; i++) {
      for (let j = i + 1; j < treeCols.length; j++) {
        const left: number = treeCols[i]
        const right: number = treeCols[j]
        const sideOfSquare: number = right - left // because it's an square, each side is equal
        const bottomRow: number = topRow + sideOfSquare // we add he side of the square to the current row, bc this is an square

        //console.log(`${topRow} -> left: ${left} / right: ${right} / bottomRow: ${bottomRow} `)

        if (bottomRow >= forest.length) continue
        if (isTree(bottomRow, left) && isTree(bottomRow, right)) squares++
      }
    }
  })

  return squares
}

const totalSquares: number = countSquares(input)
console.log(`Part 1. Total squares: ${totalSquares}`)
