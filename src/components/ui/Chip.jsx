import './Chip.css'

export default function Chip({ 
  children, 
  selected = false, 
  onClick, 
  disabled = false,
  ariaLabel,
  className = ''
}) {
  const handleClick = () => {
    if (!disabled && onClick) {
      onClick()
    }
  }

  const handleKeyPress = (e) => {
    if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault()
      onClick?.()
    }
  }

  return (
    <button
      className={`chip ${selected ? 'chip--selected' : ''} ${disabled ? 'chip--disabled' : ''} ${className}`}
      onClick={handleClick}
      onKeyPress={handleKeyPress}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-pressed={selected}
      type="button"
    >
      {children}
    </button>
  )
}
