import { useEffect, useState } from 'react';
import { ArrowLeft, BookOpen, CalendarDays } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api.js';
import { imageFallback } from '../api.js';

export default function Profile() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api(`/users/${id}`).then(setProfile).catch((requestError) => setError(requestError.message)); }, [id]);
  if (error) return <main className="page-wrap"><Link to="/" className="back-link"><ArrowLeft size={16} /> Back to recipes</Link><div className="empty-state"><h2>{error}</h2></div></main>;
  if (!profile) return <main className="page-wrap"><div className="loading-message">Setting another place at the table…</div></main>;
  const { user, recipes } = profile;
  return <main className="profile-page page-wrap">
    <Link to="/" className="back-link"><ArrowLeft size={16} /> All recipes</Link>
    <section className="profile-hero"><span className="avatar avatar-large">{user.name.charAt(0)}</span><div><span className="eyebrow">A RECIPEVERSE COOK</span><h1>{user.name}</h1><p>{user.bio || 'Sharing a little something from the kitchen.'}</p><div className="profile-meta"><span><BookOpen size={15} /> {recipes.length} {recipes.length === 1 ? 'recipe' : 'recipes'}</span><span><CalendarDays size={15} /> Joined {new Date(`${user.created_at.replace(' ', 'T')}Z`).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</span></div></div></section>
    <div className="profile-recipes-heading"><div><span className="eyebrow">PASSED AROUND WITH LOVE</span><h2>{user.name.split(' ')[0]}’s recipes</h2></div></div>
    {recipes.length ? <div className="recipe-grid">{recipes.map((recipe) => <Link className="profile-recipe" key={recipe.id} to={`/recipes/${recipe.id}`}><img src={recipe.image_url} alt={recipe.title} onError={imageFallback} /><div><span className="profile-recipe-tags"><span className="category-pill">{recipe.category}</span><span className={`dietary-pill dietary-${recipe.dietary_type?.toLowerCase()}`}>{recipe.dietary_type}</span></span><h3>{recipe.title}</h3><span>{recipe.cuisine} · {recipe.prep_time + recipe.cook_time} min</span></div></Link>)}</div> : <div className="empty-state"><span>🥄</span><h3>No shared recipes yet.</h3><p>Check back soon for something lovely to make.</p></div>}
  </main>;
}
