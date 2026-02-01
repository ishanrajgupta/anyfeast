import './Card.css'

export default function Card({ 
  children, 
  selected = false, 
  onClick, 
  icon,
  title,
  description,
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
    <div
      className={`card ${selected ? 'card--selected' : ''} ${disabled ? 'card--disabled' : ''} ${className}`}
      onClick={handleClick}
      onKeyPress={handleKeyPress}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={ariaLabel || title}
      aria-pressed={selected}
    >
      {icon && <div className="card__icon">{icon}</div>}
      {title && <h3 className="card__title">{title}</h3>}
      {description && <p className="card__description">{description}</p>}
      {children}
    </div>
  )
}
