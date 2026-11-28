import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import RecipeCard from '../components/RecipeCard.jsx';

export default function DessertKitchen({ user, requireSignIn, notify }) {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    api('/recipes?category=Dessert&sort=newest')
      .then((result) => {
        if (active) {
          setRecipes(result.recipes);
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
    <main className="page-wrap indian-page dessert-page">
      <section className="indian-hero dessert-hero">
        <span className="eyebrow">THE DESSERT TABLE</span>
        <h1>Save a little room<br /><em>for something sweet.</em></h1>
        <p>Find a new favourite, from delicate pastries to comforting puddings and chocolatey treats from kitchens around the world.</p>
        <Link className="indian-hero-link" to="/#discover">Browse all recipes <ArrowRight size={15} /></Link>
      </section>

      <section className="indian-collection">
        <div className="section-heading indian-section-heading">
          <div>
            <span className="eyebrow">SOMETHING FOR EVERY SWEET TOOTH</span>
            <h2>All the good things</h2>
          </div>
          <p>Explore desserts across cuisines, each with a full ingredient list and step-by-step method.</p>
        </div>
        {error && <div className="notice notice-error">{error}</div>}
        {loading ? (
          <div className="recipe-grid">{[1, 2, 3].map((item) => <div className="recipe-skeleton" key={item} />)}</div>
        ) : recipes.length ? (
          <div className="recipe-grid">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} user={user} onFavourite={toggleFavourite} />
            ))}
          </div>
        ) : (
          <div className="empty-state"><span>🍰</span><h3>No desserts on the menu just yet.</h3><p>Check back soon for something sweet.</p></div>
        )}
        <div className="browse-bottom"><span>A little sweetness from every corner.</span><span>{recipes.length} {recipes.length === 1 ? 'dessert' : 'desserts'}</span></div>
      </section>
    </main>
  );
}
