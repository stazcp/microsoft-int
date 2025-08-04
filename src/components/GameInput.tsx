interface GameInputProps {
  input: string
  onInputChange: (value: string) => void
  onSubmit: () => void
  disabled?: boolean
}

export const GameInput = ({ input, onInputChange, onSubmit, disabled }: GameInputProps) => {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !disabled && input.length === 5) {
      onSubmit()
    }
  }

  return (
    <div
      style={{
        marginTop: '2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
      }}
    >
      <div
        style={{
          display: 'flex',
          gap: '12px',
          alignItems: 'center',
        }}
      >
        <input
          onChange={(e) => onInputChange(e.target.value)}
          value={input}
          maxLength={5}
          onKeyPress={handleKeyPress}
          disabled={disabled}
          style={{
            padding: '12px 16px',
            fontSize: '18px',
            borderRadius: '8px',
            border: '2px solid #d3d6da',
            width: '200px',
            textAlign: 'center',
            textTransform: 'uppercase',
            fontWeight: 'bold',
            outline: 'none',
            transition: 'all 0.2s ease',
            backgroundColor: disabled ? '#f5f5f5' : '#ffffff',
            color: disabled ? '#999' : '#000',
          }}
          placeholder="Enter word"
          onFocus={(e) => {
            e.target.style.borderColor = '#007bff'
            e.target.style.boxShadow = '0 0 0 3px rgba(0, 123, 255, 0.1)'
          }}
          onBlur={(e) => {
            e.target.style.borderColor = '#d3d6da'
            e.target.style.boxShadow = 'none'
          }}
        />
        <button
          onClick={onSubmit}
          disabled={disabled || input.length !== 5}
          style={{
            padding: '12px 24px',
            fontSize: '16px',
            fontWeight: '600',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: disabled || input.length !== 5 ? '#e9ecef' : '#007bff',
            color: disabled || input.length !== 5 ? '#6c757d' : '#ffffff',
            cursor: disabled || input.length !== 5 ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s ease',
            boxShadow: disabled || input.length !== 5 ? 'none' : '0 2px 4px rgba(0, 123, 255, 0.2)',
          }}
          onMouseEnter={(e) => {
            if (!disabled && input.length === 5) {
              e.currentTarget.style.backgroundColor = '#0056b3'
              e.currentTarget.style.transform = 'translateY(-1px)'
            }
          }}
          onMouseLeave={(e) => {
            if (!disabled && input.length === 5) {
              e.currentTarget.style.backgroundColor = '#007bff'
              e.currentTarget.style.transform = 'translateY(0)'
            }
          }}
        >
          Submit
        </button>
      </div>
      {input.length > 0 && input.length < 5 && (
        <div
          style={{
            color: '#6c757d',
            fontSize: '14px',
            fontStyle: 'italic',
          }}
        >
          Enter a 5-letter word
        </div>
      )}
    </div>
  )
}
