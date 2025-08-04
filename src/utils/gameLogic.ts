export const WORD_TO_GUESS = 'react'

export interface GridCell {
  char: string
  color?: 'green' | 'yellow' | 'grey'
}

export type Grid = GridCell[][]

export const initializeGrid = (): Grid =>
  Array.from({ length: 6 }, () => new Array(5).fill({ char: '' }))

export const getCellColor = (
  inputChar: string,
  targetChar: string,
  word: string
): 'green' | 'yellow' | 'grey' => {
  if (inputChar === targetChar) return 'green'
  if (!word.includes(inputChar)) return 'grey'
  return 'yellow'
}

export const updateGrid = (grid: Grid, input: string, tries: number, word: string): Grid => {
  const gridCopy = [...grid]
  for (let i = 0; i < input.length; i++) {
    gridCopy[tries][i] = {
      char: input[i],
      color: getCellColor(input[i], word[i], word),
    }
  }
  return gridCopy
}

export const checkWinner = (grid: Grid, tries: number): boolean => {
  return grid[tries].every(({ color }) => color === 'green')
}

export const isGameOver = (tries: number, winner: boolean): boolean => {
  return tries === 6 || winner
}
