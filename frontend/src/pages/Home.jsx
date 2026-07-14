import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RecipeCard from '../components/RecipeCard';
import { fetchRecipes, deleteRecipe } from '../utils/api';

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const navigate = useNavigate();

  const token = localStorage.getItem('token');
  const userId = token ? JSON.parse(atob(token.split('.')[1])).id : null;

  useEffect(() => {
    const loadRecipes = async () => {
      try {
        const response = await fetchRecipes(searchTerm, page);
        setRecipes(response.data);
        setTotalPages(response.totalPages);
      } catch (err) {
        console.error('Failed to load recipes:', err.message);
      }
    };

    loadRecipes();
  }, [searchTerm, page]);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this recipe?');

    if (!confirmDelete) return;

    try {
      await deleteRecipe(id, token);
      const response = await fetchRecipes(searchTerm, page);
      setRecipes(response.data);
      setTotalPages(response.totalPages);
    } catch (err) {
      console.error('Failed to delete recipe:', err.message);
      alert('❌ Could not delete the recipe.');
    }
  };

  const handleEdit = (recipe) => {
    navigate(`/edit/${recipe._id}`);
  };

  return (
    <div className="app-container">
      {/* Search input */}
      <div className="search-wrapper">
        <input
          type="text"
          className="search-input"
          placeholder="🔍 Search by dish name..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setPage(1); // Reset to first page on new search
          }}
        />
      </div>

      {/* Recipe list or no-results UI */}
      {recipes.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-text">
            <h2>No recipes found</h2>
            <p>Try searching for something else!</p>
          </div>
          <img
            src="https://cdn-icons-png.flaticon.com/512/4065/4065579.png"
            alt="No recipes"
            className="empty-state-img"
          />
        </div>
      ) : (
        <div className="recipe-grid">
          {recipes.map((recipe) => (
            <RecipeCard
              key={recipe._id}
              recipe={recipe}
              onEdit={handleEdit}
              onDelete={handleDelete}
              isOwner={userId === recipe.userId}
            />
          ))}
        </div>
      )}

      {/* Pagination controls */}
      <div className="pagination-container">
        <button
          onClick={() => setPage(page - 1)}
          disabled={page <= 1}
          className="btn btn-secondary btn-sm"
        >
          ⬅️ Previous
        </button>

        <span className="pagination-text">
          Page {page} of {totalPages}
        </span>

        <button
          onClick={() => setPage(page + 1)}
          disabled={page >= totalPages}
          className="btn btn-secondary btn-sm"
        >
          Next ➡️
        </button>
      </div>
    </div>
  );
};

export default Home;
