import { useEffect, useState } from 'react';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api, imageFallback } from '../api.js';

const empty = {
  title: '', description: '', imageUrl: '', cuisine: '', category: 'Breakfast', dietaryType: 'Vegetarian',
  prepTime: 15, cookTime: 20, difficulty: 'Easy', servings: 2,
  ingredients: [{ name: '', amount: '' }], instructions: Array(7).fill('')
};

export default function RecipeForm({ notify }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(Boolean(id));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    api(`/recipes/${id}`).then(({ recipe }) => {
      const instructions = [...recipe.instructions];
      while (instructions.length < 7) instructions.push('');
      setForm({
        title: recipe.title, description: recipe.description, imageUrl: recipe.image_url,
        cuisine: recipe.cuisine, category: recipe.category, dietaryType: recipe.dietary_type,
        prepTime: recipe.prep_time, cookTime: recipe.cook_time,
        difficulty: recipe.difficulty, servings: recipe.servings,
        ingredients: recipe.ingredients.map((item) => ({ ...item })), instructions
      });
    }).catch((requestError) => setError(requestError.message)).finally(() => setLoading(false));
  }, [id]);

  function update(key, value) { setForm((current) => ({ ...current, [key]: value })); }
  function updateIngredient(index, key, value) {
    update('ingredients', form.ingredients.map((item, current) => current === index ? { ...item, [key]: value } : item));
  }

  async function submit(event) {
    event.preventDefault();
    setError('');
    setSaving(true);
    try {
      const { recipe } = await api(id ? `/recipes/${id}` : '/recipes', {
        method: id ? 'PUT' : 'POST',
        body: JSON.stringify({ ...form, prepTime: Number(form.prepTime), cookTime: Number(form.cookTime), servings: Number(form.servings) })
      });
      notify(id ? 'Your recipe has been updated.' : 'Your recipe is ready to share!');
      navigate(`/recipes/${recipe.id}`);
    } catch (requestError) {
      setError(requestError.message);
    } finally { setSaving(false); }
  }

  if (loading) return <main className="page-wrap"><div className="loading-message">Gathering your recipe…</div></main>;
  return (
    <main className="form-page page-wrap">
      <Link to={id ? `/recipes/${id}` : '/'} className="back-link"><ArrowLeft size={16} /> Back</Link>
      <div className="form-intro"><span className="eyebrow">PULL UP A CHAIR</span><h1>{id ? 'Your recipe, refined.' : 'Let’s make room for yours.'}</h1><p>Tell us what makes this one special. The best recipes are the ones we pass along.</p></div>
      {error && <div className="notice notice-error" role="alert">{error}</div>}
      <form className="recipe-form" onSubmit={submit}>
        <section className="form-card">
          <div className="form-section-title"><span>01</span><div><h2>The introduction</h2><p>A few details to help everyone find their way in.</p></div></div>
          <label>Recipe title<input required minLength="3" maxLength="100" value={form.title} onChange={(event) => update('title', event.target.value)} placeholder="e.g. Sunday lemon ricotta pancakes" /></label>
          <label>A little about it<textarea required minLength="10" maxLength="1000" rows="3" value={form.description} onChange={(event) => update('description', event.target.value)} placeholder="What makes this dish worth making?" /></label>
          <label>Photo URL<input required type="url" value={form.imageUrl} onChange={(event) => update('imageUrl', event.target.value)} placeholder="https://…" /></label>
          {form.imageUrl && <img className="form-image-preview" src={form.imageUrl} onError={imageFallback} alt="Recipe preview" />}
          <div className="form-two-col">
            <label>Cuisine<input required maxLength="60" value={form.cuisine} onChange={(event) => update('cuisine', event.target.value)} placeholder="e.g. Mediterranean" /></label>
            <label>Meal<select value={form.category} onChange={(event) => update('category', event.target.value)}>{['Breakfast', 'Lunch', 'Dinner', 'Dessert'].map((category) => <option key={category}>{category}</option>)}</select></label>
          </div>
          <label className="dietary-select">Dietary type<select value={form.dietaryType} onChange={(event) => update('dietaryType', event.target.value)}>{['Vegan', 'Vegetarian', 'Meat'].map((type) => <option key={type}>{type}</option>)}</select></label>
        </section>
        <section className="form-card">
          <div className="form-section-title"><span>02</span><div><h2>Set the scene</h2><p>Help cooks know what they’re getting into.</p></div></div>
          <div className="form-three-col">
            <label>Prep time <span className="field-suffix">minutes</span><input type="number" min="0" max="1440" required value={form.prepTime} onChange={(event) => update('prepTime', event.target.value)} /></label>
            <label>Cook time <span className="field-suffix">minutes</span><input type="number" min="0" max="1440" required value={form.cookTime} onChange={(event) => update('cookTime', event.target.value)} /></label>
            <label>Serves <span className="field-suffix">people</span><input type="number" min="1" max="100" required value={form.servings} onChange={(event) => update('servings', event.target.value)} /></label>
          </div>
          <label>Difficulty<select value={form.difficulty} onChange={(event) => update('difficulty', event.target.value)}>{['Easy', 'Medium', 'Hard'].map((level) => <option key={level}>{level}</option>)}</select></label>
        </section>
        <section className="form-card">
          <div className="form-section-title"><span>03</span><div><h2>What you’ll need</h2><p>List every ingredient, with an amount to make shopping easy.</p></div></div>
          <div className="list-editor">
            {form.ingredients.map((item, index) => <div className="ingredient-edit-row" key={`ingredient-${index}`}>
              <input aria-label={`Ingredient ${index + 1}`} required value={item.name} onChange={(event) => updateIngredient(index, 'name', event.target.value)} placeholder="Ingredient" />
              <input aria-label={`Amount ${index + 1}`} required value={item.amount} onChange={(event) => updateIngredient(index, 'amount', event.target.value)} placeholder="Amount" />
              <button type="button" className="remove-row" onClick={() => update('ingredients', form.ingredients.filter((_, current) => current !== index))} disabled={form.ingredients.length <= 1} aria-label="Remove ingredient"><Trash2 size={16} /></button>
            </div>)}
          </div>
          <button type="button" className="add-row-button" onClick={() => update('ingredients', [...form.ingredients, { name: '', amount: '' }])}><Plus size={16} /> Add an ingredient</button>
        </section>
        <section className="form-card">
          <div className="form-section-title"><span>04</span><div><h2>How it comes together</h2><p>One step at a time. Keep things as clear as you can.</p></div></div>
          <div className="list-editor">
            {form.instructions.map((step, index) => <div className="instruction-edit-row" key={`step-${index}`}>
              <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
              <textarea aria-label={`Step ${index + 1}`} required minLength="5" maxLength="1000" rows="2" value={step} onChange={(event) => update('instructions', form.instructions.map((item, current) => current === index ? event.target.value : item))} placeholder="What happens next?" />
              <button type="button" className="remove-row" onClick={() => update('instructions', form.instructions.filter((_, current) => current !== index))} disabled={form.instructions.length <= 7} aria-label="Remove step"><Trash2 size={16} /></button>
            </div>)}
          </div>
          <button type="button" className="add-row-button" onClick={() => update('instructions', [...form.instructions, ''])}><Plus size={16} /> Add a step</button>
        </section>
        <div className="form-actions"><Link to={id ? `/recipes/${id}` : '/'} className="button button-outline">Cancel</Link><button className="button button-primary" disabled={saving}>{saving ? 'Saving…' : id ? 'Save changes' : 'Share your recipe'}</button></div>
      </form>
    </main>
  );
}
