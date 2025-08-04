import type { Grid } from '../utils/gameLogic'

interface GameGridProps {
  grid: Grid
}

export const GameGrid = ({ grid }: GameGridProps) => {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateRows: 'repeat(6, 1fr)',
        gridTemplateColumns: 'repeat(5, 1fr)',
        gap: '8px',
        width: '350px',
        height: '420px',
        margin: '0 auto',
      }}
    >
      {grid.map((rows, rowIndex) =>
        rows.map(({ char, color }, colIndex) => (
          <div
            key={`${rowIndex}-${colIndex}`}
            style={{
              aspectRatio: '1/1',
              border: '2px solid #d3d6da',
              borderRadius: '4px',
              backgroundColor: color || '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '32px',
              fontWeight: 'bold',
              color: color ? '#ffffff' : '#000000',
              textTransform: 'uppercase',
              transition: 'all 0.3s ease',
              boxShadow: color ? '0 2px 4px rgba(0,0,0,0.2)' : 'none',
              transform: color ? 'scale(1.05)' : 'scale(1)',
            }}
          >
            {char}
          </div>
        ))
      )}
    </div>
  )
}
