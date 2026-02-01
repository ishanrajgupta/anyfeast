import { Sparkles, ArrowRight } from 'lucide-react'
import Button from '../ui/Button'
import ProgressBar from '../ui/ProgressBar'
import './PreviewScreen.css'

export default function PreviewScreen({ 
  userData,
  onGenerate, 
  onBack 
}) {
  return (
    <div className="screen preview-screen">
      <div className="screen-container">
        <ProgressBar currentStep={4} totalSteps={5} />
        
        <div className="screen-header">
          <div className="preview-icon">
            <Sparkles size={48} />
          </div>
          <h2 className="screen-title">Your personalized plan is ready!</h2>
          <p className="screen-description">
            Based on your preferences, we've created a custom meal plan just for you
          </p>
        </div>
        
        <div className="preview-summary">
          <h3 className="summary-title">Your Selections</h3>
          
          <div className="summary-grid">
            <div className="summary-item">
              <span className="summary-label">Goal</span>
              <span className="summary-value">{formatGoal(userData.goal)}</span>
            </div>
            
            {userData.gender && (
              <div className="summary-item">
                <span className="summary-label">Gender</span>
                <span className="summary-value">{capitalize(userData.gender)}</span>
              </div>
            )}
            
            {userData.currentWeight && (
              <div className="summary-item">
                <span className="summary-label">Current Weight</span>
                <span className="summary-value">{userData.currentWeight} kg</span>
              </div>
            )}
            
            {userData.targetWeight && (
              <div className="summary-item">
                <span className="summary-label">Target Weight</span>
                <span className="summary-value">{userData.targetWeight} kg</span>
              </div>
            )}
            
            <div className="summary-item">
              <span className="summary-label">Diet Type</span>
              <span className="summary-value">{formatDiet(userData.diet)}</span>
            </div>
            
            {userData.allergies?.length > 0 && (
              <div className="summary-item">
                <span className="summary-label">Restrictions</span>
                <span className="summary-value">
                  {userData.allergies.map(a => capitalize(a)).join(', ')}
                </span>
              </div>
            )}
            
            {userData.cuisines?.length > 0 && (
              <div className="summary-item">
                <span className="summary-label">Cuisines</span>
                <span className="summary-value">
                  {userData.cuisines.map(c => capitalize(c)).join(', ')}
                </span>
              </div>
            )}
            
            {userData.cookingTime && (
              <div className="summary-item">
                <span className="summary-label">Cooking Time</span>
                <span className="summary-value">{userData.cookingTime} min/meal</span>
              </div>
            )}
            
            {userData.budget && (
              <div className="summary-item">
                <span className="summary-label">Weekly Budget</span>
                <span className="summary-value">₹{userData.budget}</span>
              </div>
            )}
          </div>
        </div>
        
        <div className="preview-blur">
          <div className="blur-content">
            <div className="blur-header">
              <h4>Monday - Breakfast</h4>
              <span className="blur-badge">450 cal</span>
            </div>
            <p className="blur-recipe">Scrambled eggs with avocado toast...</p>
            
            <div className="blur-header">
              <h4>Monday - Lunch</h4>
              <span className="blur-badge">520 cal</span>
            </div>
            <p className="blur-recipe">Grilled chicken salad with quinoa...</p>
            
            <div className="blur-header">
              <h4>Monday - Dinner</h4>
              <span className="blur-badge">680 cal</span>
            </div>
            <p className="blur-recipe">Baked salmon with roasted vegetables...</p>
          </div>
          
          <div className="blur-overlay">
            <Sparkles size={64} />
            <p>Generate your full meal plan</p>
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
            size="large"
            onClick={onGenerate}
            ariaLabel="Generate your meal plan"
          >
            Generate My Plan
            <ArrowRight size={20} />
          </Button>
        </div>
      </div>
    </div>
  )
}

function formatGoal(goal) {
  const goals = {
    'lose-weight': 'Lose Weight',
    'gain-muscle': 'Gain Muscle',
    'eat-healthy': 'Eat Healthy',
    'save-money': 'Save Money'
  }
  return goals[goal] || goal
}

function formatDiet(diet) {
  const diets = {
    'non-veg': 'Non-Vegetarian',
    'vegetarian': 'Vegetarian',
    'vegan': 'Vegan'
  }
  return diets[diet] || diet
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1)
}
