import React from 'react';

const RecipeCard = ({ recipe, onEdit, onDelete, isOwner }) => {
  // Converts YouTube links into an embeddable format
  const formatYouTubeEmbed = (url) => {
    try {
      if (url.includes('watch?v=')) {
        return url.replace('watch?v=', 'embed/');
      } else if (url.includes('youtu.be/')) {
        const id = url.split('youtu.be/')[1];
        return `https://www.youtube.com/embed/${id}`;
      }
      return '';
    } catch {
      return '';
    }
  };

  return (
    <div className="recipe-card">
      <h3>{recipe.title}</h3>
      
      {recipe.userEmail && (
        <p className="recipe-meta-author">
          🧑‍🍳 Posted by: <strong>
            {recipe.userEmail.split('@')[0].charAt(0).toUpperCase() + recipe.userEmail.split('@')[0].slice(1)}
          </strong>
        </p>
      )}

      <p className="recipe-meta-time">⏱ <strong>Prep Time:</strong> {recipe.preparationTime}</p>

      <h4 className="recipe-section-title">🧂 Ingredients</h4>
      <ul>
        {recipe.ingredients.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>

      <h4 className="recipe-section-title">📖 Instructions</h4>
      <ol>
        {recipe.instructions.map((step, idx) => (
          <li key={idx}>{step}</li>
        ))}
      </ol>

      {/* Embedded YouTube video */}
      {recipe.youtubeLink && (
        <div style={{ marginTop: '1.25rem' }}>
          <h4 className="recipe-section-title">🎥 Video Tutorial</h4>
          <div className="video-wrapper">
            <iframe
              src={formatYouTubeEmbed(recipe.youtubeLink)}
              title="YouTube tutorial"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}

      {/* Buttons for owner */}
      {isOwner && (
        <div className="recipe-actions">
          <button onClick={() => onEdit(recipe)} className="btn btn-secondary btn-sm">
            ✏️ Edit
          </button>
          <button onClick={() => onDelete(recipe._id)} className="btn btn-danger btn-sm">
            🗑️ Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default RecipeCard;
