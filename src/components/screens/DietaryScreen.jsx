import { useState } from 'react'
import Chip from '../ui/Chip'
import Button from '../ui/Button'
import ProgressBar from '../ui/ProgressBar'
import './DietaryScreen.css'

const dietTypes = [
  { id: 'non-veg', label: 'Non-Vegetarian' },
  { id: 'vegetarian', label: 'Vegetarian' },
  { id: 'vegan', label: 'Vegan' }
]

const allergies = [
  { id: 'nuts', label: 'Nuts' },
  { id: 'dairy', label: 'Dairy' },
  { id: 'gluten', label: 'Gluten' },
  { id: 'soy', label: 'Soy' },
  { id: 'eggs', label: 'Eggs' },
  { id: 'shellfish', label: 'Shellfish' }
]

const cuisines = [
  { id: 'italian', label: 'Italian' },
  { id: 'mexican', label: 'Mexican' },
  { id: 'asian', label: 'Asian' },
  { id: 'indian', label: 'Indian' },
  { id: 'mediterranean', label: 'Mediterranean' },
  { id: 'american', label: 'American' }
]

export default function DietaryScreen({ 
  selectedDiet, 
  selectedAllergies = [], 
  selectedCuisines = [],
  onDietSelect,
  onAllergyToggle,
  onCuisineToggle,
  onNext, 
  onBack 
}) {
  return (
    <div className="screen dietary-screen">
      <div className="screen-container">
        <ProgressBar currentStep={2} totalSteps={5} />
        
        <div className="screen-header">
          <h2 className="screen-title">Tell us about your diet</h2>
          <p className="screen-description">
            Help us customize recipes that match your preferences
          </p>
        </div>
        
        <div className="dietary-section">
          <h3 className="section-label">Diet Type *</h3>
          <div className="chip-group">
            {dietTypes.map((diet) => (
              <Chip
                key={diet.id}
                selected={selectedDiet === diet.id}
                onClick={() => onDietSelect(diet.id)}
                ariaLabel={`Select diet type: ${diet.label}`}
              >
                {diet.label}
              </Chip>
            ))}
          </div>
        </div>
        
        <div className="dietary-section">
          <h3 className="section-label">
            Allergies & Restrictions 
            <span className="optional-badge">Optional</span>
          </h3>
          <div className="chip-group">
            {allergies.map((allergy) => (
              <Chip
                key={allergy.id}
                selected={selectedAllergies.includes(allergy.id)}
                onClick={() => onAllergyToggle(allergy.id)}
                ariaLabel={`${selectedAllergies.includes(allergy.id) ? 'Deselect' : 'Select'} allergy: ${allergy.label}`}
              >
                {allergy.label}
              </Chip>
            ))}
          </div>
        </div>
        
        <div className="dietary-section">
          <h3 className="section-label">
            Favorite Cuisines 
            <span className="optional-badge">Optional</span>
          </h3>
          <div className="chip-group">
            {cuisines.map((cuisine) => (
              <Chip
                key={cuisine.id}
                selected={selectedCuisines.includes(cuisine.id)}
                onClick={() => onCuisineToggle(cuisine.id)}
                ariaLabel={`${selectedCuisines.includes(cuisine.id) ? 'Deselect' : 'Select'} cuisine: ${cuisine.label}`}
              >
                {cuisine.label}
              </Chip>
            ))}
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
          <Button 
            variant="primary" 
            onClick={onNext}
            disabled={!selectedDiet}
            ariaLabel="Continue to next step"
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  )
}
