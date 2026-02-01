import { useState } from 'react'
import './Slider.css'

export default function Slider({ 
  label,
  min = 0,
  max = 100,
  step = 1,
  value,
  onChange,
  unit = '',
  showValue = true,
  ariaLabel,
  className = ''
}) {
  const [currentValue, setCurrentValue] = useState(value || min)

  const handleChange = (e) => {
    const newValue = Number(e.target.value)
    setCurrentValue(newValue)
    onChange?.(newValue)
  }

  const percentage = ((currentValue - min) / (max - min)) * 100

  return (
    <div className={`slider-container ${className}`}>
      {label && (
        <label className="slider-label" htmlFor={`slider-${label}`}>
          {label}
          {showValue && (
            <span className="slider-value">
              {currentValue}{unit}
            </span>
          )}
        </label>
      )}
      <div className="slider-wrapper">
        <input
          type="range"
          id={`slider-${label}`}
          className="slider"
          min={min}
          max={max}
          step={step}
          value={currentValue}
          onChange={handleChange}
          aria-label={ariaLabel || label}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={currentValue}
          style={{
            background: `linear-gradient(to right, var(--color-primary) 0%, var(--color-primary) ${percentage}%, var(--color-border) ${percentage}%, var(--color-border) 100%)`
          }}
        />
        <div className="slider-markers">
          <span className="slider-marker">{min}{unit}</span>
          <span className="slider-marker">{max}{unit}</span>
        </div>
      </div>
    </div>
  )
}
