import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar, User, Settings, LogOut, ChevronRight } from 'lucide-react'
import Button from '../components/ui/Button'
import './Dashboard.css'

const sampleMealPlan = {
  Monday: [
    { type: 'Breakfast', name: 'Greek Yogurt Parfait', calories: 350, time: '15 min' },
    { type: 'Lunch', name: 'Grilled Chicken Salad', calories: 520, time: '25 min' },
    { type: 'Dinner', name: 'Baked Salmon with Quinoa', calories: 680, time: '35 min' }
  ],
  Tuesday: [
    { type: 'Breakfast', name: 'Avocado Toast with Eggs', calories: 420, time: '20 min' },
    { type: 'Lunch', name: 'Turkey & Veggie Wrap', calories: 480, time: '15 min' },
    { type: 'Dinner', name: 'Stir-fry Tofu & Vegetables', calories: 550, time: '30 min' }
  ],
  Wednesday: [
    { type: 'Breakfast', name: 'Protein Smoothie Bowl', calories: 380, time: '10 min' },
    { type: 'Lunch', name: 'Quinoa Buddha Bowl', calories: 540, time: '30 min' },
    { type: 'Dinner', name: 'Grilled Chicken Breast', calories: 620, time: '40 min' }
  ]
}

export default function Dashboard() {
  const navigate = useNavigate()
  const [userData, setUserData] = useState(null)
  const [selectedDay, setSelectedDay] = useState('Monday')

  useEffect(() => {
    const data = localStorage.getItem('mealPlanData')
    if (data) {
      setUserData(JSON.parse(data))
    } else {
      navigate('/')
    }
  }, [navigate])

  const handleStartOver = () => {
    localStorage.removeItem('mealPlanData')
    navigate('/')
  }

  if (!userData) {
    return null
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <div className="dashboard-logo">
            <img src="/250515_AnyFeast_Logo_Brush_New (4).webp" alt="AnyFeast" />
            <span className="dashboard-logo-text">AnyFeast</span>
          </div>
          <nav className="dashboard-nav">
            <button className="nav-button" aria-label="User profile">
              <User size={20} />
            </button>
            <button className="nav-button" aria-label="Settings">
              <Settings size={20} />
            </button>
            <button className="nav-button" onClick={handleStartOver} aria-label="Log out">
              <LogOut size={20} />
            </button>
          </nav>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-container">
          <section className="hero-section">
            <div className="hero-content">
              <h2 className="hero-title">Your Personalized Meal Plan</h2>
              <p className="hero-subtitle">
                Based on your goal: <strong>{formatGoal(userData.goal)}</strong>
              </p>
              <div className="hero-stats">
                <div className="stat-item">
                  <span className="stat-label">Diet</span>
                  <span className="stat-value">{formatDiet(userData.diet)}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Budget</span>
                  <span className="stat-value">₹{userData.budget}/week</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Meals</span>
                  <span className="stat-value">{userData.mealsPerDay}/day</span>
                </div>
              </div>
            </div>
          </section>

          <section className="meal-plan-section">
            <div className="section-header">
              <h3 className="section-title">
                <Calendar size={24} />
                Weekly Meal Plan
              </h3>
              <Button variant="primary" size="small">
                Download PDF
              </Button>
            </div>

            <div className="day-selector">
              {Object.keys(sampleMealPlan).map(day => (
                <button
                  key={day}
                  className={`day-tab ${selectedDay === day ? 'day-tab--active' : ''}`}
                  onClick={() => setSelectedDay(day)}
                  aria-label={`View ${day}'s meals`}
                >
                  {day}
                </button>
              ))}
            </div>

            <div className="meal-cards">
              {sampleMealPlan[selectedDay].map((meal, index) => (
                <div key={index} className="meal-card">
                  <div className="meal-header">
                    <h4 className="meal-type">{meal.type}</h4>
                    <span className="meal-calories">{meal.calories} cal</span>
                  </div>
                  <h3 className="meal-name">{meal.name}</h3>
                  <div className="meal-footer">
                    <span className="meal-time">⏱️ {meal.time}</span>
                    <button className="meal-action" aria-label={`View ${meal.name} recipe`}>
                      View Recipe
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="actions-section">
            <Button variant="primary" size="large" fullWidth>
              Generate New Plan
            </Button>
            <Button variant="secondary" size="medium" fullWidth onClick={handleStartOver}>
              Start Over
            </Button>
          </section>
        </div>
      </main>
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
