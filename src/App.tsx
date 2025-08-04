import { useState } from 'react'
import './App.css'
import { GameGrid } from './components/GameGrid'
import { GameInput } from './components/GameInput'
import { GameStatus } from './components/GameStatus'
import {
  WORD_TO_GUESS,
  initializeGrid,
  updateGrid,
  checkWinner,
  isGameOver,
  type Grid,
} from './utils/gameLogic'

function App() {
  const [input, setInput] = useState('')
  const [tries, setTries] = useState(0)
  const [grid, setGrid] = useState<Grid>(initializeGrid())
  const [winner, setWinner] = useState(false)

  const gameOver = isGameOver(tries, winner)

  const handleSubmit = () => {
    if (!input || gameOver) return

    const newTries = tries + 1
    const updatedGrid = updateGrid(grid, input, tries, WORD_TO_GUESS)
    const isWinner = checkWinner(updatedGrid, tries)

    setTries(newTries)
    setGrid(updatedGrid)
    setWinner(isWinner)
    setInput('')
  }

  const handleInputChange = (value: string) => {
    setInput(value.toLowerCase())
  }

  return (
    <div className="app-container">
      <h1 className="game-title">WORDLE</h1>

      <div className="game-container">
        <GameStatus winner={winner} tries={tries} gameOver={gameOver} />

        <GameGrid grid={grid} />

        <GameInput
          input={input}
          onInputChange={handleInputChange}
          onSubmit={handleSubmit}
          disabled={gameOver}
        />
      </div>
    </div>
  )
}

export default App
