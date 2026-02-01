import './ProgressBar.css'

export default function ProgressBar({ currentStep, totalSteps, className = '' }) {
  const percentage = ((currentStep + 1) / totalSteps) * 100

  return (
    <div className={`progress-bar-container ${className}`} role="progressbar" aria-valuenow={currentStep + 1} aria-valuemin={1} aria-valuemax={totalSteps}>
      <div className="progress-bar-track">
        <div 
          className="progress-bar-fill" 
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="progress-bar-text">
        Step {currentStep + 1} of {totalSteps}
      </p>
    </div>
  )
}
