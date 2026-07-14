import React from 'react';
import { useNavigate } from 'react-router-dom';
import RecipeForm from '../components/RecipeForm';
import { createRecipe } from '../utils/api';

const AddRecipe = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleRecipeSubmit = async (newRecipe) => {
    try {
      await createRecipe(newRecipe, token);
      navigate('/');
    } catch (err) {
      console.error('Error adding recipe:', err.message);
      alert('❌ Could not add recipe. Please log in and try again.');
    }
  };

  return (
    <div className="form-page-container">
      <div className="form-card">
        <h2 className="form-title">🍳 Add Recipe</h2>
        <RecipeForm onSubmit={handleRecipeSubmit} />
      </div>
    </div>
  );
};

export default AddRecipe;
