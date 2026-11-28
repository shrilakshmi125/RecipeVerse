import { useEffect, useState } from 'react';
import { ArrowDownUp, ArrowRight, Search, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import RecipeCard from '../components/RecipeCard.jsx';

const categories = ['All recipes', 'Breakfast', 'Lunch', 'Dinner', 'Dessert'];
const dietaryTypes = ['All diets', 'Vegan', 'Vegetarian', 'Meat'];

export default function Home({ user, requireSignIn, notify }) {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All recipes');
  const [diet, setDiet] = useState('All diets');
  const [sort, setSort] = useState('newest');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      setLoading(true);
      api(`/recipes?search=${encodeURIComponent(search)}&category=${encodeURIComponent(category === 'All recipes' ? '' : category)}&diet=${encodeURIComponent(diet === 'All diets' ? '' : diet)}&sort=${sort}`)
        .then((result) => { if (active) { setRecipes(result.recipes); setError(''); } })
        .catch((requestError) => { if (active) setError(requestError.message); })
        .finally(() => { if (active) setLoading(false); });
    }, search ? 180 : 0);
    return () => { active = false; clearTimeout(timer); };
  }, [search, category, diet, sort, user]);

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
    <main>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><Sparkles size={14} /> GOOD FOOD, GOOD COMPANY</span>
          <h1>Find your next<br /><em>favorite thing</em><br />to cook.</h1>
          <p>Stories, supper ideas and recipes worth gathering for — all shared by people who love food as much as you do.</p>
          <a className="button button-dark" href="#discover">Find a recipe <ArrowRight size={17} /></a>
          <div className="hero-note">
            <div className="avatar-stack"><span className="avatar">M</span><span className="avatar avatar-peach">J</span><span className="avatar avatar-green">A</span></div>
            <span>Made and shared by<br /><strong>home cooks like you</strong></span>
          </div>
        </div>
        <div className="hero-photo-wrap">
          <img className="hero-photo" src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1400&q=90" alt="A table filled with colorful fresh food" />
          <div className="hero-photo-sticker"><span>made with</span><strong>a little<br />more love</strong><span>always 🌿</span></div>
          <div className="hero-caption"><span className="caption-dot" /> Your next dinner-party favorite is in here</div>
        </div>
      </section>

      <section className="discover-section section-wrap" id="discover">
        <div className="section-heading">
          <div><span className="eyebrow">THE GOOD STUFF</span><h2>A little inspiration<br className="mobile-break" /> for your table.</h2></div>
          <p>From slow Sunday breakfasts to weeknight winners.<br />Find something lovely to make.</p>
        </div>
        <div className="discover-controls">
          <div className="category-tabs" role="tablist" aria-label="Recipe category">
            {categories.map((item) => <button key={item} type="button" className={`category-tab ${category === item ? 'selected' : ''}`} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
          <div className="dietary-tabs" role="tablist" aria-label="Dietary preference">
            {dietaryTypes.map((item) => <button key={item} type="button" className={`dietary-tab ${diet === item ? 'selected' : ''}`} onClick={() => setDiet(item)}>{item}</button>)}
          </div>
          <div className="search-sort">
            <label className="search-box"><Search size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Try “tomato” or “pasta”…" aria-label="Search recipes" />{search && <button type="button" onClick={() => setSearch('')} aria-label="Clear search">×</button>}</label>
            <label className="sort-box"><ArrowDownUp size={15} /><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort recipes">
              <option value="newest">Latest</option><option value="popular">Most loved</option><option value="quickest">Quickest</option><option value="rating">Top rated</option>
            </select></label>
          </div>
        </div>
        {error && <div className="notice notice-error">{error}</div>}
        {loading ? <div className="recipe-grid">{[1, 2, 3].map((item) => <div className="recipe-skeleton" key={item} />)}</div> :
          recipes.length ? <div className="recipe-grid">{recipes.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} user={user} onFavourite={toggleFavourite} />)}</div> :
            <div className="empty-state"><span>🍋</span><h3>No recipes on this plate just yet.</h3><p>Try another search or be the first to share something delicious.</p><Link className="text-link" to="/submit">Share a recipe <ArrowRight size={15} /></Link></div>}
        <div className="browse-bottom"><span>A community cookbook, made by all of us.</span><span>{recipes.length} {recipes.length === 1 ? 'recipe' : 'recipes'} to explore</span></div>
      </section>
      <section className="community-banner section-wrap">
        <div className="community-decoration">✳</div>
        <div><span className="eyebrow">YOUR KITCHEN, YOUR STORY</span><h2>Every good recipe<br />has a story behind it.</h2><p>Pass yours around. Someone's next favorite meal could start right here.</p></div>
        <Link to="/submit" className="button button-cream">Share your recipe <ArrowRight size={16} /></Link>
      </section>
    </main>
  );
}
