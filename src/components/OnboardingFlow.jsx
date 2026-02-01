import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import WelcomeScreen from './screens/WelcomeScreen'
import GoalScreen from './screens/GoalScreen'
import ProfileScreen from './screens/ProfileScreen'
import DietaryScreen from './screens/DietaryScreen'
import PersonalizationScreen from './screens/PersonalizationScreen'
import PreviewScreen from './screens/PreviewScreen'

export default function OnboardingFlow() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(0)
  const [userData, setUserData] = useState({
    goal: '',
    gender: '',
    currentWeight: '',
    targetWeight: '',
    diet: '',
    allergies: [],
    cuisines: [],
    cookingTime: 30,
    budget: 2000,
    mealsPerDay: 3
  })

  const handleGoalSelect = (goal) => {
    setUserData({ ...userData, goal })
  }

  const handleGenderSelect = (gender) => {
    setUserData({ ...userData, gender })
  }

  const handleCurrentWeightChange = (currentWeight) => {
    setUserData({ ...userData, currentWeight })
  }

  const handleTargetWeightChange = (targetWeight) => {
    setUserData({ ...userData, targetWeight })
  }

  const handleDietSelect = (diet) => {
    setUserData({ ...userData, diet })
  }

  const handleAllergyToggle = (allergy) => {
    const allergies = userData.allergies.includes(allergy)
      ? userData.allergies.filter(a => a !== allergy)
      : [...userData.allergies, allergy]
    setUserData({ ...userData, allergies })
  }

  const handleCuisineToggle = (cuisine) => {
    const cuisines = userData.cuisines.includes(cuisine)
      ? userData.cuisines.filter(c => c !== cuisine)
      : [...userData.cuisines, cuisine]
    setUserData({ ...userData, cuisines })
  }

  const handleCookingTimeChange = (cookingTime) => {
    setUserData({ ...userData, cookingTime })
  }

  const handleBudgetChange = (budget) => {
    setUserData({ ...userData, budget })
  }

  const handleMealsChange = (mealsPerDay) => {
    setUserData({ ...userData, mealsPerDay })
  }

  const handleNext = () => {
    setCurrentStep(currentStep + 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBack = () => {
    setCurrentStep(currentStep - 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSkip = () => {
    handleNext()
  }

  const handleGenerate = () => {
    // Store user data in localStorage for demo
    localStorage.setItem('mealPlanData', JSON.stringify(userData))
    navigate('/dashboard')
  }

  const screens = [
    <WelcomeScreen 
      key="welcome"
      onNext={handleNext}
    />,
    <GoalScreen 
      key="goal"
      selectedGoal={userData.goal}
      onGoalSelect={handleGoalSelect}
      onNext={handleNext}
      onBack={handleBack}
    />,
    <ProfileScreen 
      key="profile"
      selectedGender={userData.gender}
      currentWeight={userData.currentWeight}
      targetWeight={userData.targetWeight}
      onGenderSelect={handleGenderSelect}
      onCurrentWeightChange={handleCurrentWeightChange}
      onTargetWeightChange={handleTargetWeightChange}
      onNext={handleNext}
      onBack={handleBack}
    />,
    <DietaryScreen 
      key="dietary"
      selectedDiet={userData.diet}
      selectedAllergies={userData.allergies}
      selectedCuisines={userData.cuisines}
      onDietSelect={handleDietSelect}
      onAllergyToggle={handleAllergyToggle}
      onCuisineToggle={handleCuisineToggle}
      onNext={handleNext}
      onBack={handleBack}
    />,
    <PersonalizationScreen 
      key="personalization"
      cookingTime={userData.cookingTime}
      budget={userData.budget}
      mealsPerDay={userData.mealsPerDay}
      onCookingTimeChange={handleCookingTimeChange}
      onBudgetChange={handleBudgetChange}
      onMealsChange={handleMealsChange}
      onNext={handleNext}
      onBack={handleBack}
      onSkip={handleSkip}
    />,
    <PreviewScreen 
      key="preview"
      userData={userData}
      onGenerate={handleGenerate}
      onBack={handleBack}
    />
  ]

  return (
    <div className="onboarding-flow">
      {screens[currentStep]}
    </div>
  )
}
