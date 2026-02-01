import { Target, TrendingDown, Dumbbell, Heart, DollarSign } from 'lucide-react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import ProgressBar from '../ui/ProgressBar'
import './GoalScreen.css'

const goals = [
  {
    id: 'lose-weight',
    title: 'Lose Weight',
    description: 'Calorie deficit meal plans',
    icon: <TrendingDown size={32} />
  },
  {
    id: 'gain-muscle',
    title: 'Gain Muscle',
    description: 'High protein meals',
    icon: <Dumbbell size={32} />
  },
  {
    id: 'eat-healthy',
    title: 'Eat Healthy',
    description: 'Balanced nutrition',
    icon: <Heart size={32} />
  },
  {
    id: 'save-money',
    title: 'Save Money',
    description: 'Budget-friendly recipes',
    icon: <DollarSign size={32} />
  }
]

export default function GoalScreen({ selectedGoal, onGoalSelect, onNext, onBack }) {
  return (
    <div className="screen goal-screen">
      <div className="screen-container">
        <ProgressBar currentStep={0} totalSteps={4} />
        
        <div className="screen-header">
          <h2 className="screen-title">What's your main goal?</h2>
          <p className="screen-description">
            Choose one goal to help us personalize your meal plan
          </p>
        </div>
        
        <div className="goal-grid">
          {goals.map((goal) => (
            <Card
              key={goal.id}
              icon={goal.icon}
              title={goal.title}
              description={goal.description}
              selected={selectedGoal === goal.id}
              onClick={() => onGoalSelect(goal.id)}
              ariaLabel={`Select goal: ${goal.title}`}
            />
          ))}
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
            disabled={!selectedGoal}
            ariaLabel="Continue to next step"
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  )
}
