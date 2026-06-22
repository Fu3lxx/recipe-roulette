import './RecipeResult.css';

const MEAL_COLORS = {
  'Breakfast': '#FF6B6B',
  'Lunch': '#4ECDC4',
  'Dinner': '#45B7D1'
};

export default function RecipeResult({ recipe, onClose }) {
  return (
    <div className="result-overlay" onClick={onClose}>
      <div className="result-card" onClick={(e) => e.stopPropagation()}>
        <div className="result-header" style={{ background: MEAL_COLORS[recipe.meal_category] || '#667eea' }}>
          <span className="result-emoji">🎉</span>
          <h2>{recipe.name}</h2>
          <span className="result-category">{recipe.meal_category}</span>
        </div>

        <div className="result-body">
          <div className="result-section">
            <h3>⏱️ Preparation Time</h3>
            <p>{recipe.estimated_time}</p>
          </div>

          <div className="result-section">
            <h3>🥘 Ingredients</h3>
            <p className="ingredients-text">{recipe.ingredients}</p>
          </div>

          <div className="result-section">
            <h3>📝 Instructions</h3>
            <p className="instructions-text">{recipe.preparation_instructions}</p>
          </div>
        </div>

        <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
