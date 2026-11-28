import { Clock3, Heart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { imageFallback } from '../api.js';

export default function RecipeCard({ recipe, onFavourite, user }) {
  const totalTime = recipe.prep_time + recipe.cook_time;
  return (
    <article className="recipe-card">
      <Link to={`/recipes/${recipe.id}`} className="card-image-link" aria-label={`View ${recipe.title}`}>
        <img className="card-image" src={recipe.image_url} alt={recipe.title} onError={imageFallback} />
        <span className="card-badges">
          <span className="category-pill">{recipe.category}</span>
          <span className={`dietary-pill dietary-${recipe.dietary_type?.toLowerCase()}`}>{recipe.dietary_type}</span>
        </span>
      </Link>
      <div className="card-content">
        <div className="card-meta">
          <span>{recipe.cuisine}</span>
          <span className="meta-dot">·</span>
          <span><Clock3 size={14} /> {totalTime} min</span>
        </div>
        <Link to={`/recipes/${recipe.id}`} className="card-title-link"><h3>{recipe.title}</h3></Link>
        <p className="card-description">{recipe.description}</p>
        {recipe.image_credit_url && <a className="card-photo-credit" href={recipe.image_credit_url} target="_blank" rel="noreferrer">Photo: {recipe.image_credit}</a>}
        <div className="card-footer">
          <Link to={`/people/${recipe.user_id}`} className="author-link">
            <span className="avatar avatar-small">{recipe.author_name?.charAt(0) || 'R'}</span>
            <span>{recipe.author_name || 'RecipeVerse cook'}</span>
          </Link>
          <div className="card-stats">
            {recipe.average_rating && <span className="rating-stat"><Star size={14} fill="currentColor" /> {recipe.average_rating}</span>}
            <span className="like-stat" aria-label={`${recipe.like_count || 0} likes`}><Heart size={14} /> {recipe.like_count || 0}</span>
            <button
              type="button"
              className={`icon-stat ${recipe.favourited ? 'is-active' : ''}`}
              onClick={() => onFavourite?.(recipe)}
              aria-label={recipe.favourited ? 'Remove from saved recipes' : 'Save recipe'}
              title={user ? (recipe.favourited ? 'Remove from saved' : 'Save recipe') : 'Sign in to save'}
            >
              <Heart size={16} fill={recipe.favourited ? 'currentColor' : 'none'} /> {recipe.favourite_count || 0}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
