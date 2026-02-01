import { User, Scale, Target } from 'lucide-react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import ProgressBar from '../ui/ProgressBar'
import './ProfileScreen.css'

const genders = [
  { id: 'male', label: 'Male', icon: '👨' },
  { id: 'female', label: 'Female', icon: '👩' },
  { id: 'other', label: 'Other', icon: '🧑' }
]

export default function ProfileScreen({ 
  selectedGender,
  currentWeight,
  targetWeight,
  onGenderSelect,
  onCurrentWeightChange,
  onTargetWeightChange,
  onNext, 
  onBack 
}) {
  return (
    <div className="screen profile-screen">
      <div className="screen-container">
        <ProgressBar currentStep={1} totalSteps={5} />
        
        <div className="screen-header">
          <h2 className="screen-title">Let's personalize your plan</h2>
          <p className="screen-description">
            Help us understand your profile for better recommendations
          </p>
        </div>
        
        <div className="profile-section">
          <h3 className="section-label">
            <User size={20} />
            Gender
          </h3>
          <div className="gender-grid">
            {genders.map((gender) => (
              <Card
                key={gender.id}
                icon={<span style={{ fontSize: '32px' }}>{gender.icon}</span>}
                title={gender.label}
                selected={selectedGender === gender.id}
                onClick={() => onGenderSelect(gender.id)}
                ariaLabel={`Select gender: ${gender.label}`}
              />
            ))}
          </div>
        </div>
        
        <div className="profile-section">
          <h3 className="section-label">
            <Scale size={20} />
            Current Weight
          </h3>
          <div className="weight-input-group">
            <input
              type="number"
              className="weight-input"
              placeholder="Enter weight"
              value={currentWeight || ''}
              onChange={(e) => onCurrentWeightChange(e.target.value)}
              min="30"
              max="300"
              aria-label="Current weight in kilograms"
            />
            <span className="weight-unit">kg</span>
          </div>
        </div>
        
        <div className="profile-section">
          <h3 className="section-label">
            <Target size={20} />
            Target Weight
          </h3>
          <div className="weight-input-group">
            <input
              type="number"
              className="weight-input"
              placeholder="Enter target"
              value={targetWeight || ''}
              onChange={(e) => onTargetWeightChange(e.target.value)}
              min="30"
              max="300"
              aria-label="Target weight in kilograms"
            />
            <span className="weight-unit">kg</span>
          </div>
          {currentWeight && targetWeight && (
            <p className="weight-difference">
              {currentWeight > targetWeight ? (
                <span className="weight-loss">
                  🎯 Goal: Lose {(currentWeight - targetWeight).toFixed(1)} kg
                </span>
              ) : currentWeight < targetWeight ? (
                <span className="weight-gain">
                  💪 Goal: Gain {(targetWeight - currentWeight).toFixed(1)} kg
                </span>
              ) : (
                <span className="weight-maintain">
                  ✨ Goal: Maintain current weight
                </span>
              )}
            </p>
          )}
        </div>
        
        <div className="screen-actions">
          <Button 
            variant="ghost" 
            onClick={onBack}
            ariaLabel="Go back to previous step"
          >
            Back
          </Button>
          <Button 
            variant="primary" 
            onClick={onNext}
            disabled={!selectedGender || !currentWeight}
            ariaLabel="Continue to next step"
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  )
}
