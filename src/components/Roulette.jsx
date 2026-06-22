import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRecipes } from '../contexts/RecipeContext';
import { useSpinLimit } from '../hooks/useSpinLimit';
import RouletteWheel from './RouletteWheel';
import RecipeResult from './RecipeResult';
import './Roulette.css';

const MEAL_TYPES = ['All', 'Breakfast', 'Lunch', 'Dinner'];

export default function Roulette() {
  const navigate = useNavigate();
  const { recipes, getRecipesByMealType, loading } = useRecipes();
  const { spinsLeft, useSpin, maxSpins } = useSpinLimit();
  const [selectedMealType, setSelectedMealType] = useState('All');
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const filteredRecipes = getRecipesByMealType(selectedMealType);
  const canSpin = spinsLeft > 0 && !isSpinning && filteredRecipes.length > 0;

  const handleSpinStart = useCallback(() => {
    setIsSpinning(true);
    setShowResult(false);
    setSelectedRecipe(null);
  }, []);

  const handleSpinComplete = useCallback((recipe) => {
    setIsSpinning(false);
    setSelectedRecipe(recipe);
    setShowResult(true);
  }, []);

  const handleSpin = () => {
    if (!canSpin) return;
    const success = useSpin();
    if (success) {
      handleSpinStart();
    }
  };

  const handleCloseResult = () => {
    setShowResult(false);
    setSelectedRecipe(null);
  };

  const handleMealTypeChange = (e) => {
    setSelectedMealType(e.target.value);
    setShowResult(false);
    setSelectedRecipe(null);
  };

  if (loading) {
    return (
      <div className="roulette">
        <div className="loading">Loading recipes...</div>
      </div>
    );
  }

  return (
    <div className="roulette">
      <header className="roulette-header">
        <button className="back-btn" onClick={() => navigate('/')}>
          ← Back
        </button>
        <h1>Recipe Roulette</h1>
      </header>

      <div className="meal-type-selector">
        <label htmlFor="meal-type">Meal Type:</label>
        <select 
          id="meal-type" 
          value={selectedMealType} 
          onChange={handleMealTypeChange}
          disabled={isSpinning}
        >
          {MEAL_TYPES.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      <div className="spin-info">
        <span className={`spins-left ${spinsLeft === 0 ? 'no-spins' : ''}`}>
          Spins left today: {spinsLeft} / {maxSpins}
        </span>
      </div>

      {filteredRecipes.length === 0 ? (
        <div className="no-recipes">
          <span className="no-recipes-icon">🍽️</span>
          <h3>No recipes found for this meal type</h3>
          <p>Try another category or add a new recipe.</p>
          <button 
            className="btn btn-primary"
            onClick={() => navigate('/recipes')}
          >
            Manage Recipes
          </button>
        </div>
      ) : (
        <>
          <div className="wheel-wrapper">
            <RouletteWheel
              items={filteredRecipes}
              onSpinComplete={handleSpinComplete}
              isSpinning={isSpinning}
              onSpinStart={handleSpinStart}
            />
          </div>

          {!isSpinning && !showResult && (
            <div className="spin-hint">
              {canSpin ? 'Tap the wheel to spin!' : ''}
              {spinsLeft === 0 && !isSpinning && (
                <p className="spin-limit-message">
                  You have used all your extra spins for today. Come back tomorrow!
                </p>
              )}
            </div>
          )}

          {showResult && selectedRecipe && (
            <RecipeResult recipe={selectedRecipe} onClose={handleCloseResult} />
          )}
        </>
      )}
    </div>
  );
}
