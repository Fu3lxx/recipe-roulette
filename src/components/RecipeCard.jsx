import './RecipeCard.css';

const MEAL_COLORS = {
  'Breakfast': '#FF6B6B',
  'Lunch': '#4ECDC4',
  'Dinner': '#45B7D1'
};

const MEAL_ICONS = {
  'Breakfast': '🌅',
  'Lunch': '☀️',
  'Dinner': '🌙'
};

export default function RecipeCard({ recipe, onEdit, onDelete }) {
  return (
    <div className="recipe-card">
      <div className="card-header" style={{ background: MEAL_COLORS[recipe.meal_category] || '#667eea' }}>
        <span className="meal-icon">{MEAL_ICONS[recipe.meal_category] || '🍽️'}</span>
        <h3>{recipe.name}</h3>
        <span className="meal-badge">{recipe.meal_category}</span>
      </div>

      <div className="card-body">
        {recipe.estimated_time && (
          <div className="card-info">
            <span className="info-icon">⏱️</span>
            <span>{recipe.estimated_time}</span>
          </div>
        )}
        
        {recipe.ingredients && (
          <div className="card-info">
            <span className="info-icon">🥘</span>
            <span className="info-text">{recipe.ingredients.substring(0, 100)}{recipe.ingredients.length > 100 ? '...' : ''}</span>
          </div>
        )}
      </div>

      <div className="card-actions">
        <button className="btn btn-edit" onClick={onEdit}>
          ✏️ Edit
        </button>
        <button className="btn btn-delete" onClick={onDelete}>
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}
