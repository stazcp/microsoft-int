interface GameStatusProps {
  winner: boolean
  tries: number
  gameOver: boolean
}

export const GameStatus = ({ winner, tries, gameOver }: GameStatusProps) => {
  if (!gameOver) return null

  return (
    <div
      style={{
        textAlign: 'center',
        padding: '1.5rem',
        marginBottom: '1rem',
        borderRadius: '12px',
        backgroundColor: winner ? 'rgba(40, 167, 69, 0.1)' : 'rgba(220, 53, 69, 0.1)',
        border: `2px solid ${winner ? '#28a745' : '#dc3545'}`,
        color: winner ? '#28a745' : '#dc3545',
        fontSize: '1.25rem',
        fontWeight: '600',
        animation: 'fadeIn 0.5s ease-in',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      }}
    >
      {winner ? (
        <div
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
        >
          <span style={{ fontSize: '1.5rem' }}>🎉</span>
          <span>
            Congratulations! You won in {tries} {tries === 1 ? 'try' : 'tries'}!
          </span>
          <span style={{ fontSize: '1.5rem' }}>🎉</span>
        </div>
      ) : (
        <div
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
        >
          <span style={{ fontSize: '1.5rem' }}>😔</span>
          <span>Game Over! The word was "REACT"</span>
        </div>
      )}
    </div>
  )
}
