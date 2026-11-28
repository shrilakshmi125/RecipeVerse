import express from 'express';
import { createServer } from 'node:http';
import { randomUUID, scryptSync, timingSafeEqual } from 'node:crypto';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { hashPassword } from './database/db.js';
import { createToken, optionalAuth, requireAuth, SESSION_COOKIE_NAME, TOKEN_TTL_SECONDS } from './middleware/auth.js';

const categories = ['Breakfast', 'Lunch', 'Dinner', 'Dessert'];
const dietaryTypes = ['Vegan', 'Vegetarian', 'Meat'];
const difficulties = ['Easy', 'Medium', 'Hard'];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const here = dirname(fileURLToPath(import.meta.url));

function cleanString(value, maxLength) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function validateRecipe(input) {
  const data = {
    title: cleanString(input.title, 100),
    description: cleanString(input.description, 1000),
    imageUrl: cleanString(input.imageUrl, 2048),
    cuisine: cleanString(input.cuisine, 60),
    category: input.category,
    dietaryType: input.dietaryType,
    prepTime: Number(input.prepTime),
    cookTime: Number(input.cookTime),
    difficulty: input.difficulty,
    servings: Number(input.servings),
    ingredients: input.ingredients,
    instructions: input.instructions
  };
  const errors = [];
  if (data.title.length < 3) errors.push('Title must be between 3 and 100 characters.');
  if (data.description.length < 10) errors.push('Description must be at least 10 characters.');
  try {
    const image = new URL(data.imageUrl);
    if (!['https:', 'http:'].includes(image.protocol)) errors.push('Image URL must use HTTP or HTTPS.');
  } catch { errors.push('A valid image URL is required.'); }
  if (data.cuisine.length < 2) errors.push('Cuisine must be at least 2 characters.');
  if (!categories.includes(data.category)) errors.push('Choose a valid category.');
  if (!dietaryTypes.includes(data.dietaryType)) errors.push('Choose a valid dietary type.');
  if (!Number.isInteger(data.prepTime) || data.prepTime < 0 || data.prepTime > 1440) errors.push('Preparation time must be between 0 and 1440 minutes.');
  if (!Number.isInteger(data.cookTime) || data.cookTime < 0 || data.cookTime > 1440) errors.push('Cooking time must be between 0 and 1440 minutes.');
  if (!difficulties.includes(data.difficulty)) errors.push('Choose a valid difficulty.');
  if (!Number.isInteger(data.servings) || data.servings < 1 || data.servings > 100) errors.push('Servings must be between 1 and 100.');
  if (!Array.isArray(data.ingredients) || data.ingredients.length < 1 || data.ingredients.length > 50 ||
      data.ingredients.some((item) => !item || typeof item.name !== 'string' || cleanString(item.name, 100).length < 1 ||
        typeof item.amount !== 'string' || cleanString(item.amount, 80).length < 1)) {
    errors.push('Add between 1 and 50 ingredients, each with a name and amount.');
  }
  if (!Array.isArray(data.instructions) || data.instructions.length < 7 || data.instructions.length > 40 ||
      data.instructions.some((step) => typeof step !== 'string' || cleanString(step, 1000).length < 5)) {
    errors.push('Add between 7 and 40 instructions, each at least 5 characters.');
  }
  if (errors.length) return { errors };
  data.ingredients = data.ingredients.map((item) => ({ name: cleanString(item.name, 100), amount: cleanString(item.amount, 80) }));
  data.instructions = data.instructions.map((step) => cleanString(step, 1000));
  return { data };
}

function fullRecipe(db, recipeId, userId) {
  const recipe = db.prepare(`
    SELECT r.*, u.name AS author_name, u.bio AS author_bio,
      (SELECT COUNT(*) FROM likes WHERE recipe_id=r.id) AS like_count,
      (SELECT COUNT(*) FROM favourites WHERE recipe_id=r.id) AS favourite_count,
      (SELECT ROUND(AVG(rating),1) FROM reviews WHERE recipe_id=r.id) AS average_rating,
      (SELECT COUNT(*) FROM reviews WHERE recipe_id=r.id) AS review_count,
      EXISTS(SELECT 1 FROM likes WHERE recipe_id=r.id AND user_id=?) AS liked,
      EXISTS(SELECT 1 FROM favourites WHERE recipe_id=r.id AND user_id=?) AS favourited
    FROM recipes r JOIN users u ON u.id=r.user_id WHERE r.id=?
  `).get(userId || '', userId || '', recipeId);
  if (!recipe) return null;
  recipe.ingredients = db.prepare('SELECT name,amount FROM ingredients WHERE recipe_id=? ORDER BY position').all(recipeId);
  recipe.instructions = db.prepare('SELECT body FROM instructions WHERE recipe_id=? ORDER BY position').all(recipeId).map((row) => row.body);
  return recipe;
}

function recipeList(db, userId, query = {}) {
  const search = cleanString(query.search || '', 100);
  const category = categories.includes(query.category) ? query.category : '';
  const dietaryType = dietaryTypes.includes(query.diet) ? query.diet : '';
  const cuisine = cleanString(query.cuisine || '', 60);
  const orderBy = {
    newest: 'r.created_at DESC',
    popular: 'like_count DESC, r.created_at DESC',
    quickest: '(r.prep_time + r.cook_time) ASC',
    rating: 'average_rating DESC, review_count DESC'
  }[query.sort] || 'r.created_at DESC';
  const rows = db.prepare(`
    SELECT r.*, u.name AS author_name, u.bio AS author_bio,
      (SELECT COUNT(*) FROM likes WHERE recipe_id=r.id) AS like_count,
      (SELECT COUNT(*) FROM favourites WHERE recipe_id=r.id) AS favourite_count,
      (SELECT ROUND(AVG(rating),1) FROM reviews WHERE recipe_id=r.id) AS average_rating,
      (SELECT COUNT(*) FROM reviews WHERE recipe_id=r.id) AS review_count,
      EXISTS(SELECT 1 FROM likes WHERE recipe_id=r.id AND user_id=?) AS liked,
      EXISTS(SELECT 1 FROM favourites WHERE recipe_id=r.id AND user_id=?) AS favourited
    FROM recipes r JOIN users u ON u.id=r.user_id
    WHERE (?='' OR r.category=?) AND (?='' OR r.dietary_type=?)
      AND (?='' OR r.cuisine LIKE ?)
      AND (?='' OR r.title LIKE ? OR r.description LIKE ? OR r.cuisine LIKE ?
        OR EXISTS(SELECT 1 FROM ingredients i WHERE i.recipe_id=r.id AND i.name LIKE ?))
    ORDER BY ${orderBy}
  `).all(userId || '', userId || '', category, category, dietaryType, dietaryType, cuisine, `%${cuisine}%`,
    search, `%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`);
  return rows;
}

export function createApp(db, options = {}) {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', process.env.NODE_ENV === 'production' ? 1 : false);
  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        baseUri: ["'self'"],
        connectSrc: ["'self'"],
        fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
        formAction: ["'self'"],
        frameAncestors: ["'none'"],
        imgSrc: ["'self'", 'https:', 'data:'],
        objectSrc: ["'none'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", 'https://fonts.googleapis.com']
      }
    }
  }));
  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: 'Too many authentication attempts. Please try again later.' }
  });
  app.use((req, res, next) => {
    const allowed = process.env.CORS_ORIGIN || (process.env.NODE_ENV !== 'production' ? 'http://localhost:5173' : '');
    if (allowed && req.get('origin') === allowed) {
      res.set('Access-Control-Allow-Origin', allowed);
      res.set('Vary', 'Origin');
      res.set('Access-Control-Allow-Credentials', 'true');
      res.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
      res.set('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    }
    if (req.method === 'OPTIONS') return res.sendStatus(204);
    next();
  });
  app.use(express.json({ limit: '1mb' }));
  app.use(optionalAuth);

  app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

  app.post('/api/auth/register', authLimiter, (req, res) => {
    const name = cleanString(req.body?.name, 60);
    const email = cleanString(req.body?.email, 254).toLowerCase();
    const password = req.body?.password;
    if (name.length < 2 || !emailPattern.test(email) || typeof password !== 'string' || password.length < 8 || password.length > 128) {
      return res.status(400).json({ error: 'Enter a name, valid email, and password between 8 and 128 characters.' });
    }
    if (db.prepare('SELECT 1 FROM users WHERE email=?').get(email)) return res.status(409).json({ error: 'An account with this email already exists.' });
    const id = randomUUID();
    db.prepare('INSERT INTO users (id,name,email,password_hash) VALUES (?,?,?,?)').run(id, name, email, hashPassword(password));
    const user = db.prepare('SELECT id,name,email,bio FROM users WHERE id=?').get(id);
    res.cookie(SESSION_COOKIE_NAME, createToken(id), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: TOKEN_TTL_SECONDS * 1000
    });
    res.status(201).json({ user });
  });

  app.post('/api/auth/login', authLimiter, (req, res) => {
    const email = cleanString(req.body?.email, 254).toLowerCase();
    const password = req.body?.password;
    const user = db.prepare('SELECT * FROM users WHERE email=?').get(email);
    if (!user || typeof password !== 'string' ||
        (process.env.NODE_ENV === 'production' && user.id.startsWith('seed-'))) {
      return res.status(401).json({ error: 'Email or password is incorrect.' });
    }
    const [salt, storedHash] = user.password_hash.split(':');
    const actualHash = scryptSync(password, salt, 64);
    const expectedHash = Buffer.from(storedHash, 'hex');
    if (actualHash.length !== expectedHash.length || !timingSafeEqual(actualHash, expectedHash)) {
      return res.status(401).json({ error: 'Email or password is incorrect.' });
    }
    res.cookie(SESSION_COOKIE_NAME, createToken(user.id), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: TOKEN_TTL_SECONDS * 1000
    });
    res.json({ user: { id: user.id, name: user.name, email: user.email, bio: user.bio } });
  });

  app.post('/api/auth/logout', (_req, res) => {
    res.clearCookie(SESSION_COOKIE_NAME, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/'
    });
    res.sendStatus(204);
  });

  app.get('/api/auth/me', requireAuth, (req, res) => {
    const user = db.prepare('SELECT id,name,email,bio,created_at FROM users WHERE id=?').get(req.userId);
    if (!user) return res.status(401).json({ error: 'Account no longer exists.' });
    res.json({ user });
  });

  app.get('/api/recipes', (req, res) => res.json({ recipes: recipeList(db, req.userId, req.query) }));
  app.get('/api/recipes/:id', (req, res) => {
    const recipe = fullRecipe(db, req.params.id, req.userId);
    if (!recipe) return res.status(404).json({ error: 'Recipe not found.' });
    const comments = db.prepare(`SELECT c.id,c.body,c.created_at,u.id AS user_id,u.name AS author_name
      FROM comments c JOIN users u ON u.id=c.user_id WHERE c.recipe_id=? ORDER BY c.created_at DESC`).all(req.params.id);
    const reviews = db.prepare(`SELECT r.id,r.rating,r.body,r.created_at,u.id AS user_id,u.name AS author_name
      FROM reviews r JOIN users u ON u.id=r.user_id WHERE r.recipe_id=? ORDER BY r.created_at DESC`).all(req.params.id);
    res.json({ recipe, comments, reviews });
  });
  app.post('/api/recipes', requireAuth, (req, res) => {
    const { data, errors } = validateRecipe(req.body || {});
    if (errors) return res.status(400).json({ error: 'Please check the recipe details.', details: errors });
    const id = randomUUID();
    db.exec('BEGIN');
    try {
      db.prepare(`INSERT INTO recipes
        (id,user_id,title,description,image_url,cuisine,category,dietary_type,prep_time,cook_time,difficulty,servings)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`).run(id, req.userId, data.title, data.description, data.imageUrl, data.cuisine,
        data.category, data.dietaryType, data.prepTime, data.cookTime, data.difficulty, data.servings);
      const ingredient = db.prepare('INSERT INTO ingredients (recipe_id,name,amount,position) VALUES (?,?,?,?)');
      data.ingredients.forEach((item, index) => ingredient.run(id, item.name, item.amount, index));
      const instruction = db.prepare('INSERT INTO instructions (recipe_id,body,position) VALUES (?,?,?)');
      data.instructions.forEach((step, index) => instruction.run(id, step, index));
      db.exec('COMMIT');
    } catch (error) { db.exec('ROLLBACK'); throw error; }
    res.status(201).json({ recipe: fullRecipe(db, id, req.userId) });
  });
  app.put('/api/recipes/:id', requireAuth, (req, res) => {
    const current = db.prepare('SELECT user_id FROM recipes WHERE id=?').get(req.params.id);
    if (!current) return res.status(404).json({ error: 'Recipe not found.' });
    if (current.user_id !== req.userId) return res.status(403).json({ error: 'You can only edit your own recipes.' });
    const { data, errors } = validateRecipe(req.body || {});
    if (errors) return res.status(400).json({ error: 'Please check the recipe details.', details: errors });
    db.exec('BEGIN');
    try {
      db.prepare(`UPDATE recipes SET title=?,description=?,image_url=?,cuisine=?,category=?,dietary_type=?,prep_time=?,cook_time=?,
        difficulty=?,servings=?,image_credit='',image_credit_url='',updated_at=CURRENT_TIMESTAMP WHERE id=?`).run(data.title, data.description, data.imageUrl,
        data.cuisine, data.category, data.dietaryType, data.prepTime, data.cookTime, data.difficulty, data.servings, req.params.id);
      db.prepare('DELETE FROM ingredients WHERE recipe_id=?').run(req.params.id);
      db.prepare('DELETE FROM instructions WHERE recipe_id=?').run(req.params.id);
      const ingredient = db.prepare('INSERT INTO ingredients (recipe_id,name,amount,position) VALUES (?,?,?,?)');
      data.ingredients.forEach((item, index) => ingredient.run(req.params.id, item.name, item.amount, index));
      const instruction = db.prepare('INSERT INTO instructions (recipe_id,body,position) VALUES (?,?,?)');
      data.instructions.forEach((step, index) => instruction.run(req.params.id, step, index));
      db.exec('COMMIT');
    } catch (error) { db.exec('ROLLBACK'); throw error; }
    res.json({ recipe: fullRecipe(db, req.params.id, req.userId) });
  });
  app.delete('/api/recipes/:id', requireAuth, (req, res) => {
    const recipe = db.prepare('SELECT user_id FROM recipes WHERE id=?').get(req.params.id);
    if (!recipe) return res.status(404).json({ error: 'Recipe not found.' });
    if (recipe.user_id !== req.userId) return res.status(403).json({ error: 'You can only delete your own recipes.' });
    db.prepare('DELETE FROM recipes WHERE id=?').run(req.params.id);
    res.sendStatus(204);
  });

  app.get('/api/users/:id', (req, res) => {
    const user = db.prepare('SELECT id,name,bio,created_at FROM users WHERE id=?').get(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found.' });
    const recipes = db.prepare(`SELECT r.*,u.name AS author_name,
      (SELECT COUNT(*) FROM likes WHERE recipe_id=r.id) AS like_count,
      (SELECT COUNT(*) FROM favourites WHERE recipe_id=r.id) AS favourite_count
      FROM recipes r JOIN users u ON u.id=r.user_id WHERE r.user_id=? ORDER BY r.created_at DESC`).all(req.params.id);
    res.json({ user, recipes });
  });
  app.get('/api/dashboard', requireAuth, (req, res) => {
    res.json({
      recipes: db.prepare(`SELECT r.*,u.name AS author_name,
        (SELECT COUNT(*) FROM likes WHERE recipe_id=r.id) AS like_count,
        (SELECT COUNT(*) FROM favourites WHERE recipe_id=r.id) AS favourite_count,
        EXISTS(SELECT 1 FROM favourites f WHERE f.recipe_id=r.id AND f.user_id=?) AS favourited
        FROM recipes r JOIN users u ON u.id=r.user_id WHERE r.user_id=? ORDER BY r.created_at DESC`).all(req.userId, req.userId),
      favourites: db.prepare(`SELECT r.*,u.name AS author_name,
        (SELECT COUNT(*) FROM likes WHERE recipe_id=r.id) AS like_count,
        (SELECT COUNT(*) FROM favourites WHERE recipe_id=r.id) AS favourite_count,
        1 AS favourited
        FROM favourites f JOIN recipes r ON r.id=f.recipe_id JOIN users u ON u.id=r.user_id
        WHERE f.user_id=? ORDER BY f.created_at DESC`).all(req.userId)
    });
  });

  for (const [action, table] of [['like', 'likes'], ['favourite', 'favourites']]) {
    app.post(`/api/recipes/:id/${action}`, requireAuth, (req, res) => {
      if (!db.prepare('SELECT 1 FROM recipes WHERE id=?').get(req.params.id)) return res.status(404).json({ error: 'Recipe not found.' });
      db.prepare(`INSERT OR IGNORE INTO ${table} (user_id,recipe_id) VALUES (?,?)`).run(req.userId, req.params.id);
      const count = db.prepare(`SELECT COUNT(*) AS count FROM ${table} WHERE recipe_id=?`).get(req.params.id).count;
      res.json({ active: true, count });
    });
    app.delete(`/api/recipes/:id/${action}`, requireAuth, (req, res) => {
      if (!db.prepare('SELECT 1 FROM recipes WHERE id=?').get(req.params.id)) return res.status(404).json({ error: 'Recipe not found.' });
      db.prepare(`DELETE FROM ${table} WHERE user_id=? AND recipe_id=?`).run(req.userId, req.params.id);
      const count = db.prepare(`SELECT COUNT(*) AS count FROM ${table} WHERE recipe_id=?`).get(req.params.id).count;
      res.json({ active: false, count });
    });
  }

  app.post('/api/recipes/:id/reviews', requireAuth, (req, res) => {
    if (!db.prepare('SELECT 1 FROM recipes WHERE id=?').get(req.params.id)) return res.status(404).json({ error: 'Recipe not found.' });
    const rating = Number(req.body?.rating);
    const body = cleanString(req.body?.body, 1000);
    if (!Number.isInteger(rating) || rating < 1 || rating > 5 || body.length < 2) return res.status(400).json({ error: 'A rating from 1–5 and a review of at least 2 characters are required.' });
    try {
      db.prepare('INSERT INTO reviews (id,user_id,recipe_id,rating,body) VALUES (?,?,?,?,?)').run(randomUUID(), req.userId, req.params.id, rating, body);
    } catch (error) {
      if (error.code === 'ERR_SQLITE_ERROR' && error.message.includes('UNIQUE')) return res.status(409).json({ error: 'You have already reviewed this recipe.' });
      throw error;
    }
    res.status(201).json({ message: 'Review added.' });
  });
  app.post('/api/recipes/:id/comments', requireAuth, (req, res) => {
    if (!db.prepare('SELECT 1 FROM recipes WHERE id=?').get(req.params.id)) return res.status(404).json({ error: 'Recipe not found.' });
    const body = cleanString(req.body?.body, 1000);
    if (body.length < 2) return res.status(400).json({ error: 'Comment must be at least 2 characters.' });
    const id = randomUUID();
    db.prepare('INSERT INTO comments (id,user_id,recipe_id,body) VALUES (?,?,?,?)').run(id, req.userId, req.params.id, body);
    res.status(201).json({ id, body });
  });

  if (options.serveFrontend !== false) {
    const dist = resolve(here, '../../frontend/dist');
    if (existsSync(dist)) {
      app.use(express.static(dist));
      app.get('*path', (req, res, next) => {
        if (req.path.startsWith('/api/')) return next();
        res.sendFile(resolve(dist, 'index.html'));
      });
    }
  }
  app.use((error, _req, res, _next) => {
    if (error instanceof SyntaxError && 'body' in error) return res.status(400).json({ error: 'Request body must be valid JSON.' });
    console.error(error);
    res.status(500).json({ error: 'Something went wrong. Please try again.' });
  });
  return { app, createServer: () => createServer(app) };
}
