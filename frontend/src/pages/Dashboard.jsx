import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Heart, Plus, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import RecipeCard from '../components/RecipeCard.jsx';

export default function Dashboard({ user, requireSignIn, notify }) {
  const [data, setData] = useState({ recipes: [], favourites: [] });
  const [tab, setTab] = useState('recipes');
  const [error, setError] = useState('');

  useEffect(() => { api('/dashboard').then(setData).catch((requestError) => setError(requestError.message)); }, []);

  async function toggleFavourite(recipe) {
    if (!user) return requireSignIn();
    const removing = recipe.favourited;
    const previousData = data;
    setData((current) => ({
      recipes: current.recipes.map((item) => item.id === recipe.id
        ? { ...item, favourited: !removing, favourite_count: Math.max(0, item.favourite_count + (removing ? -1 : 1)) }
        : item),
      favourites: removing
        ? current.favourites.filter((item) => item.id !== recipe.id)
        : current.favourites.some((item) => item.id === recipe.id)
          ? current.favourites
          : [{ ...recipe, favourited: true, favourite_count: recipe.favourite_count + 1 }, ...current.favourites]
    }));
    try {
      const { count } = await api(`/recipes/${recipe.id}/favourite`, { method: removing ? 'DELETE' : 'POST' });
      setData((current) => ({
        recipes: current.recipes.map((item) => item.id === recipe.id ? { ...item, favourite_count: count } : item),
        favourites: current.favourites.map((item) => item.id === recipe.id ? { ...item, favourite_count: count } : item)
      }));
    } catch (requestError) {
      setData(previousData);
      notify(requestError.message, 'error');
    }
  }

  const shown = tab === 'recipes' ? data.recipes : data.favourites;
  return <main className="dashboard-page page-wrap">
    <div className="dashboard-welcome"><div><span className="eyebrow"><Sparkles size={14} /> YOUR LITTLE CORNER</span><h1>Good to see you,<br /><em>{user.name.split(' ')[0]}.</em></h1><p>Your kitchen stories, all in one place.</p></div><Link to="/submit" className="button button-primary"><Plus size={17} /> Share a recipe</Link></div>
    {error && <div className="notice notice-error">{error}</div>}
    <div className="dashboard-stats"><div><span className="stat-icon"><BookOpen size={19} /></span><span><strong>{data.recipes.length}</strong><small>recipes shared</small></span></div><div><span className="stat-icon stat-peach"><Heart size={19} /></span><span><strong>{data.favourites.length}</strong><small>recipes saved</small></span></div><Link to={`/people/${user.id}`} className="profile-link">View your public profile <ArrowRight size={16} /></Link></div>
    <div className="dashboard-tabs"><button type="button" onClick={() => setTab('recipes')} className={tab === 'recipes' ? 'selected' : ''}>My recipes <span>{data.recipes.length}</span></button><button type="button" onClick={() => setTab('favourites')} className={tab === 'favourites' ? 'selected' : ''}>Saved recipes <span>{data.favourites.length}</span></button></div>
    {shown.length ? <div className="recipe-grid">{shown.map((recipe) => <RecipeCard key={recipe.id} recipe={{ ...recipe, favourited: tab === 'favourites' || recipe.favourited }} user={user} onFavourite={toggleFavourite} />)}</div> :
      <div className="empty-state"><span>{tab === 'recipes' ? '🍳' : '♡'}</span><h3>{tab === 'recipes' ? 'Your first recipe is waiting.' : 'Nothing saved just yet.'}</h3><p>{tab === 'recipes' ? 'Share something you love to make — it might become someone else’s new favorite.' : 'Find a recipe that speaks to you and keep it close.'}</p><Link className="text-link" to={tab === 'recipes' ? '/submit' : '/'}>{tab === 'recipes' ? 'Share your first recipe' : 'Explore recipes'} <ArrowRight size={15} /></Link></div>}
  </main>;
}
