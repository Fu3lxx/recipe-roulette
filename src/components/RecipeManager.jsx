import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRecipes } from '../contexts/RecipeContext';
import RecipeForm from './RecipeForm';
import RecipeCard from './RecipeCard';
import './RecipeManager.css';

export default function RecipeManager() {
  const navigate = useNavigate();
  const { recipes, loading, deleteRecipe, fetchRecipes } = useRecipes();
  const [editingRecipe, setEditingRecipe] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const handleAddNew = () => {
    setEditingRecipe(null);
    setShowForm(true);
  };

  const handleEdit = (recipe) => {
    setEditingRecipe(recipe);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    try {
      await deleteRecipe(id);
      setDeleteConfirm(null);
    } catch (err) {
      alert('Failed to delete recipe: ' + err.message);
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingRecipe(null);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingRecipe(null);
    fetchRecipes();
  };

  if (loading) {
    return (
      <div className="recipe-manager">
        <div className="loading">Loading recipes...</div>
      </div>
    );
  }

  return (
    <div className="recipe-manager">
      <header className="manager-header">
        <button className="back-btn" onClick={() => navigate('/')}>
          ← Back
        </button>
        <h1>Manage Recipes</h1>
        <button className="btn btn-primary" onClick={handleAddNew}>
          + Add Recipe
        </button>
      </header>

      {recipes.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📋</span>
          <h3>You don't have any recipes yet</h3>
          <p>Add some recipes first to get started with the roulette!</p>
          <button className="btn btn-primary" onClick={handleAddNew}>
            Add Your First Recipe
          </button>
        </div>
      ) : (
        <div className="recipe-list">
          {recipes.map(recipe => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onEdit={() => handleEdit(recipe)}
              onDelete={() => setDeleteConfirm(recipe.id)}
            />
          ))}
        </div>
      )}

      {showForm && (
        <RecipeForm
          recipe={editingRecipe}
          onClose={handleFormClose}
          onSuccess={handleFormSuccess}
        />
      )}

      {deleteConfirm && (
        <div className="delete-confirm-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="delete-confirm" onClick={(e) => e.stopPropagation()}>
            <h3>Delete Recipe?</h3>
            <p>Are you sure you want to delete this recipe? This action cannot be undone.</p>
            <div className="delete-confirm-actions">
              <button 
                className="btn btn-secondary"
                onClick={() => setDeleteConfirm(null)}
              >
                Cancel
              </button>
              <button 
                className="btn btn-danger"
                onClick={() => handleDelete(deleteConfirm)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
