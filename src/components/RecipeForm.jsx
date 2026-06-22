import { useState, useEffect } from 'react';
import { useRecipes } from '../contexts/RecipeContext';
import './RecipeForm.css';

const MEAL_TYPES = ['Breakfast', 'Lunch', 'Dinner'];

export default function RecipeForm({ recipe, onClose, onSuccess }) {
  const { addRecipe, updateRecipe } = useRecipes();
  const [formData, setFormData] = useState({
    name: '',
    ingredients: '',
    preparation_instructions: '',
    estimated_time: '',
    meal_category: 'Dinner'
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (recipe) {
      setFormData({
        name: recipe.name || '',
        ingredients: recipe.ingredients || '',
        preparation_instructions: recipe.preparation_instructions || '',
        estimated_time: recipe.estimated_time || '',
        meal_category: recipe.meal_category || 'Dinner'
      });
    }
  }, [recipe]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Recipe name is required';
    }
    if (!formData.meal_category) {
      newErrors.meal_category = 'Meal category is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      if (recipe) {
        await updateRecipe(recipe.id, formData);
      } else {
        await addRecipe(formData);
      }
      onSuccess();
    } catch (err) {
      alert('Failed to save recipe: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-overlay" onClick={onClose}>
      <div className="form-container" onClick={(e) => e.stopPropagation()}>
        <div className="form-header">
          <h2>{recipe ? 'Edit Recipe' : 'Add New Recipe'}</h2>
          <button className="form-close" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Recipe Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Grandma's Apple Pie"
              className={errors.name ? 'error' : ''}
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="meal_category">Meal Category *</label>
            <select
              id="meal_category"
              name="meal_category"
              value={formData.meal_category}
              onChange={handleChange}
              className={errors.meal_category ? 'error' : ''}
            >
              {MEAL_TYPES.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            {errors.meal_category && <span className="error-message">{errors.meal_category}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="estimated_time">Estimated Preparation Time</label>
            <input
              type="text"
              id="estimated_time"
              name="estimated_time"
              value={formData.estimated_time}
              onChange={handleChange}
              placeholder="e.g., 30 minutes, 1 hour"
            />
          </div>

          <div className="form-group">
            <label htmlFor="ingredients">Ingredients</label>
            <textarea
              id="ingredients"
              name="ingredients"
              value={formData.ingredients}
              onChange={handleChange}
              placeholder="List your ingredients here..."
              rows={4}
            />
          </div>

          <div className="form-group">
            <label htmlFor="preparation_instructions">Preparation Instructions</label>
            <textarea
              id="preparation_instructions"
              name="preparation_instructions"
              value={formData.preparation_instructions}
              onChange={handleChange}
              placeholder="Describe how to prepare this recipe..."
              rows={5}
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Saving...' : (recipe ? 'Update Recipe' : 'Add Recipe')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
