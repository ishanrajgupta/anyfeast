import { ArrowRight, Sparkles } from 'lucide-react'
import Button from '../ui/Button'
import './WelcomeScreen.css'

export default function WelcomeScreen({ onNext }) {
  return (
    <div className="screen welcome-screen">
      <div className="welcome-content">
        <div className="welcome-logo">
          <img src="/250515_AnyFeast_Logo_Brush_New (4).webp" alt="AnyFeast Logo" />
        </div>
        
        <h1 className="welcome-headline">
          Create Your AI-Powered Meal Plan in Seconds
        </h1>
        
        <p className="welcome-subtext">
          Personalized meals based on your goals and diet. No credit card required.
        </p>
        
        <div className="welcome-features">
          <div className="feature-item">
            <span className="feature-icon">🎯</span>
            <span className="feature-text">Achieve your health goals</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🍽️</span>
            <span className="feature-text">Match your dietary needs</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">⚡</span>
            <span className="feature-text">Ready in under 60 seconds</span>
          </div>
        </div>
        
        <Button 
          variant="primary" 
          size="large" 
          fullWidth 
          onClick={onNext}
          ariaLabel="Get started with meal planning"
        >
          Get Started
          <ArrowRight size={20} />
        </Button>
        
        <p className="welcome-footer">
          Takes less than a minute • No signup required yet
        </p>
      </div>
    </div>
  )
}
