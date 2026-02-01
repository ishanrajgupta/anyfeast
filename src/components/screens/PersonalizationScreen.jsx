import { useState } from 'react'
import { Clock, DollarSign, Utensils } from 'lucide-react'
import Slider from '../ui/Slider'
import Button from '../ui/Button'
import ProgressBar from '../ui/ProgressBar'
import './PersonalizationScreen.css'

export default function PersonalizationScreen({ 
  cookingTime = 30,
  budget = 50,
  mealsPerDay = 3,
  onCookingTimeChange,
  onBudgetChange,
  onMealsChange,
  onNext, 
  onBack,
  onSkip 
}) {
  return (
    <div className="screen personalization-screen">
      <div className="screen-container">
        <ProgressBar currentStep={3} totalSteps={5} />
        
        <div className="screen-header">
          <h2 className="screen-title">Personalize your plan</h2>
          <p className="screen-description">
            These settings help us match your lifestyle
            <span className="skip-hint">You can skip this step</span>
          </p>
        </div>
        
        <div className="personalization-content">
          <div className="slider-section">
            <div className="slider-header">
              <Clock size={24} color="var(--color-primary)" />
              <h3 className="slider-title">Cooking Time per Meal</h3>
            </div>
            <Slider
              min={10}
              max={120}
              step={5}
              value={cookingTime}
              onChange={onCookingTimeChange}
              unit=" min"
              ariaLabel="Select maximum cooking time per meal"
            />
          </div>
          
          <div className="slider-section">
            <div className="slider-header">
              <DollarSign size={24} color="var(--color-primary)" />
              <h3 className="slider-title">Weekly Budget</h3>
            </div>
            <Slider
              min={500}
              max={5000}
              step={100}
              value={budget}
              onChange={onBudgetChange}
              unit="₹"
              ariaLabel="Select weekly meal budget"
            />
          </div>
          
          <div className="slider-section">
            <div className="slider-header">
              <Utensils size={24} color="var(--color-primary)" />
              <h3 className="slider-title">Meals per Day</h3>
            </div>
            <Slider
              min={1}
              max={5}
              step={1}
              value={mealsPerDay}
              onChange={onMealsChange}
              ariaLabel="Select number of meals per day"
            />
          </div>
        </div>
        
        <div className="screen-actions">
          <Button 
            variant="ghost" 
            onClick={onBack}
            ariaLabel="Go back to previous step"
          >
            Back
          </Button>
          <div className="action-group">
            <Button 
              variant="secondary" 
              onClick={onSkip}
              ariaLabel="Skip personalization step"
            >
              Skip
            </Button>
            <Button 
              variant="primary" 
              onClick={onNext}
              ariaLabel="Continue to next step"
            >
              Continue
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
