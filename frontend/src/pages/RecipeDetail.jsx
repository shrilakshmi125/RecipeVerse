import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, Bookmark, Clock3, Heart, MessageCircle, Pencil, Share2, Star, Trash2, Users } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api, imageFallback } from '../api.js';

export default function RecipeDetail({ user, requireSignIn, notify }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [checked, setChecked] = useState({});
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try { setData(await api(`/recipes/${id}`)); setError(''); }
    catch (requestError) { setError(requestError.message); }
  }, [id]);
  useEffect(() => { load(); }, [load]);

  async function toggle(action) {
    if (!user) return requireSignIn();
    const key = action === 'like' ? 'liked' : 'favourited';
    const countKey = action === 'like' ? 'like_count' : 'favourite_count';
    const oldRecipe = data.recipe;
    const active = !oldRecipe[key];
    setData((current) => ({ ...current, recipe: { ...current.recipe, [key]: active, [countKey]: Math.max(0, current.recipe[countKey] + (active ? 1 : -1)) } }));
    try { await api(`/recipes/${id}/${action}`, { method: active ? 'POST' : 'DELETE' }); }
    catch (requestError) { setData((current) => ({ ...current, recipe: oldRecipe })); notify(requestError.message, 'error'); }
  }

  async function addItem(kind, event) {
    event.preventDefault();
    if (!user) return requireSignIn();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    setBusy(true);
    try {
      await api(`/recipes/${id}/${kind}`, {
        method: 'POST',
        body: JSON.stringify(kind === 'reviews' ? { rating: Number(form.get('rating')), body: form.get('body') } : { body: form.get('body') })
      });
      formElement.reset();
      await load();
      notify(kind === 'reviews' ? 'Your review has been added.' : 'Your comment has been shared.');
    } catch (requestError) { notify(requestError.message, 'error'); }
    finally { setBusy(false); }
  }

  async function deleteRecipe() {
    if (!window.confirm('Delete this recipe? This cannot be undone.')) return;
    try {
      await api(`/recipes/${id}`, { method: 'DELETE' });
      notify('Recipe deleted.');
      navigate('/');
    } catch (requestError) { notify(requestError.message, 'error'); }
  }

  if (error) return <main className="page-wrap"><Link to="/" className="back-link"><ArrowLeft size={16} /> Back to recipes</Link><div className="empty-state"><h2>{error}</h2><Link className="text-link" to="/">Explore recipes</Link></div></main>;
  if (!data) return <main className="page-wrap"><div className="loading-message">Setting the table…</div></main>;
  const { recipe, comments, reviews } = data;
  const owner = user?.id === recipe.user_id;
  const totalTime = recipe.prep_time + recipe.cook_time;

  return (
    <main className="detail-page page-wrap">
      <Link to="/" className="back-link"><ArrowLeft size={16} /> All recipes</Link>
      <div className="detail-hero">
        <img src={recipe.image_url} alt={recipe.title} onError={imageFallback} />
        <div className="detail-hero-wash" />
        {recipe.image_credit_url && <a className="detail-photo-credit" href={recipe.image_credit_url} target="_blank" rel="noreferrer">Photo: {recipe.image_credit}</a>}
        <div className="detail-hero-copy">
          <span className="category-pill">{recipe.category}</span>
          <span className="detail-cuisine">{recipe.cuisine} <span>·</span> {recipe.dietary_type} <span>·</span> {recipe.difficulty}</span>
          <h1>{recipe.title}</h1>
          <p>{recipe.description}</p>
          <div className="detail-author"><span className="avatar">{recipe.author_name?.charAt(0)}</span><span>Shared by <Link to={`/people/${recipe.user_id}`}>{recipe.author_name}</Link></span></div>
        </div>
      </div>
      <div className="detail-action-bar">
        <div className="recipe-quick-facts">
          <span><Clock3 size={17} /><strong>{totalTime} min</strong><small>total time</small></span>
          <span><Users size={17} /><strong>{recipe.servings}</strong><small>servings</small></span>
          <span><Star size={17} /><strong>{recipe.average_rating || '—'}</strong><small>{recipe.review_count} reviews</small></span>
        </div>
        <div className="detail-actions">
          <button type="button" className={`button ${recipe.liked ? 'button-liked' : 'button-outline'}`} onClick={() => toggle('like')}><Heart size={17} fill={recipe.liked ? 'currentColor' : 'none'} /> {recipe.like_count}</button>
          <button type="button" className={`button ${recipe.favourited ? 'button-saved' : 'button-outline'}`} onClick={() => toggle('favourite')}><Bookmark size={16} fill={recipe.favourited ? 'currentColor' : 'none'} /> {recipe.favourite_count}</button>
          {owner && <><Link to={`/recipes/${id}/edit`} className="button button-outline" aria-label="Edit recipe"><Pencil size={16} /></Link><button type="button" className="button button-outline danger-button" onClick={deleteRecipe} aria-label="Delete recipe"><Trash2 size={16} /></button></>}
          <button type="button" className="button button-outline" onClick={() => { navigator.clipboard?.writeText(window.location.href).then(() => notify('Recipe link copied.')).catch(() => notify('Unable to copy the link.', 'error')); }} aria-label="Copy recipe link"><Share2 size={16} /></button>
        </div>
      </div>
      <div className="detail-columns">
        <aside className="ingredients-panel">
          <div className="detail-section-title"><span className="eyebrow">GATHER YOUR INGREDIENTS</span><h2>The shopping list</h2><p>Tap an item as it makes its way into your basket.</p></div>
          <div className="ingredient-checklist">
            {recipe.ingredients.map((item, index) => <label className={`ingredient-check ${checked[index] ? 'checked' : ''}`} key={`${item.name}-${index}`}>
              <input type="checkbox" checked={Boolean(checked[index])} onChange={(event) => setChecked((current) => ({ ...current, [index]: event.target.checked }))} />
              <span className="custom-check" /><span className="ingredient-name">{item.name}</span><span className="ingredient-amount">{item.amount}</span>
            </label>)}
          </div>
          <div className="serving-note"><Users size={16} /> Ingredients serve {recipe.servings}</div>
        </aside>
        <section className="instructions-panel">
          <div className="detail-section-title"><span className="eyebrow">A LITTLE PATIENCE, A LOT OF LOVE</span><h2>Let’s get cooking.</h2><p>Prep {recipe.prep_time} min <span>·</span> Cook {recipe.cook_time} min</p></div>
          <ol className="instructions-list">{recipe.instructions.map((step, index) => <li key={`${index}-${step}`}><span className="step-number">{String(index + 1).padStart(2, '0')}</span><p>{step}</p></li>)}</ol>
          <div className="note-card"><span>✳</span><p><strong>A note from {recipe.author_name}</strong><br />Every kitchen is a little different — trust your senses, taste as you go, and make it your own.</p></div>
        </section>
      </div>
      <section className="conversation-section">
        <div className="conversation-heading"><div><span className="eyebrow">AROUND THE TABLE</span><h2>Notes from the kitchen.</h2></div><span><MessageCircle size={16} /> {comments.length} notes</span></div>
        <form className="comment-form" onSubmit={(event) => addItem('comments', event)}>
          <label htmlFor="comment-body">Made this? Leave a little note.</label>
          <div><textarea id="comment-body" name="body" minLength="2" maxLength="1000" required placeholder={user ? 'Tell us how it went…' : 'Sign in to join the conversation.'} disabled={!user} /><button className="button button-primary" disabled={busy || !user}>Share note</button></div>
        </form>
        {comments.map((comment) => <article className="conversation-item" key={comment.id}><span className="avatar avatar-small">{comment.author_name.charAt(0)}</span><div><strong>{comment.author_name}</strong><p>{comment.body}</p><time>{new Date(`${comment.created_at.replace(' ', 'T')}Z`).toLocaleDateString()}</time></div></article>)}
        <div className="conversation-heading review-heading"><div><span className="eyebrow">TELL US WHAT YOU THINK</span><h2>Leave a review.</h2></div><span><Star size={16} /> {recipe.average_rating || '—'} / 5</span></div>
        <form className="review-form" onSubmit={(event) => addItem('reviews', event)}>
          <label>How many stars?<select name="rating" defaultValue="5"><option value="5">★★★★★ — Loved it</option><option value="4">★★★★ — Really good</option><option value="3">★★★ — Just right</option><option value="2">★★ — Needs a tweak</option><option value="1">★ — Not for me</option></select></label>
          <label>Your review<textarea name="body" minLength="2" maxLength="1000" required placeholder="What did you think?" /></label>
          <button className="button button-primary" disabled={busy || !user}>Post review</button>
          {!user && <span className="muted-copy">Sign in to share your review.</span>}
        </form>
        {reviews.map((review) => <article className="conversation-item" key={review.id}><span className="avatar avatar-small">{review.author_name.charAt(0)}</span><div><strong>{review.author_name}</strong><span className="review-stars">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span><p>{review.body}</p></div></article>)}
      </section>
    </main>
  );
}
