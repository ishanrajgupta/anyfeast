import './Button.css'

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'large',
  fullWidth = false,
  onClick, 
  disabled = false,
  type = 'button',
  ariaLabel,
  className = ''
}) {
  return (
    <button
      type={type}
      className={`btn btn--${variant} btn--${size} ${fullWidth ? 'btn--full-width' : ''} ${className}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  )
}
