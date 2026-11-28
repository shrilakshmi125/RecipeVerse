import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import RecipeCard from '../components/RecipeCard.jsx';

const regions = ['All regions', 'North Indian', 'South Indian'];

export default function IndianKitchen({ user, requireSignIn, notify }) {
  const [region, setRegion] = useState('All regions');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const visibleRecipes = region === 'All regions'
    ? recipes
    : recipes.filter((recipe) => recipe.cuisine === region);

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([
      api('/recipes?cuisine=North%20Indian&sort=newest'),
      api('/recipes?cuisine=South%20Indian&sort=newest')
    ])
      .then(([north, south]) => {
        if (active) {
          setRecipes([...north.recipes, ...south.recipes]);
          setError('');
        }
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [user]);

  async function toggleFavourite(recipe) {
    if (!user) return requireSignIn();
    const active = !recipe.favourited;
    setRecipes((list) => list.map((item) => item.id === recipe.id
      ? { ...item, favourited: active, favourite_count: Math.max(0, item.favourite_count + (active ? 1 : -1)) }
      : item));
    try {
      await api(`/recipes/${recipe.id}/favourite`, { method: active ? 'POST' : 'DELETE' });
    } catch (requestError) {
      setRecipes((list) => list.map((item) => item.id === recipe.id ? recipe : item));
      notify(requestError.message, 'error');
    }
  }

  return (
    <main className="page-wrap indian-page">
      <section className="indian-hero">
        <span className="eyebrow">A TASTE OF INDIA</span>
        <h1>From our kitchen<br /><em>to yours.</em></h1>
        <p>Explore comforting classics and regional favourites, gathered in one place. Choose a region to find your next dish.</p>
        <Link className="indian-hero-link" to="/#discover">Browse all recipes <ArrowRight size={15} /></Link>
      </section>

      <section className="indian-collection">
        <div className="indian-region-tabs" role="tablist" aria-label="Indian food region">
          {regions.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={region === item}
              className={`indian-region-tab ${region === item ? 'selected' : ''}`}
              onClick={() => setRegion(item)}
            >
              {item}
              {item === 'North Indian' && <span>8</span>}
              {item === 'South Indian' && <span>7</span>}
            </button>
          ))}
        </div>
        <div className="section-heading indian-section-heading">
          <div>
            <span className="eyebrow">THE REGIONAL TABLE</span>
            <h2>{region === 'All regions' ? 'Indian favourites' : `${region} favourites`}</h2>
          </div>
          <p>15 home-cooked recipes, each with a full ingredient list and step-by-step method.</p>
        </div>
        {error && <div className="notice notice-error">{error}</div>}
        {loading ? (
          <div className="recipe-grid">{[1, 2, 3].map((item) => <div className="recipe-skeleton" key={item} />)}</div>
        ) : visibleRecipes.length ? (
          <div className="recipe-grid">
            {visibleRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} user={user} onFavourite={toggleFavourite} />
            ))}
          </div>
        ) : (
          <div className="empty-state"><span>🍛</span><h3>No recipes in this region yet.</h3><p>Try another region or come back for more Indian favourites.</p></div>
        )}
        <div className="browse-bottom"><span>Made for sharing around the table.</span><span>{visibleRecipes.length} {visibleRecipes.length === 1 ? 'recipe' : 'recipes'}</span></div>
      </section>
    </main>
  );
}
