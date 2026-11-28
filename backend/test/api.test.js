import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createDatabase } from '../src/database/db.js';
import { createApp } from '../src/app.js';
import demoRecipes from '../src/database/seedData.js';
import { createToken, SESSION_COOKIE_NAME } from '../src/middleware/auth.js';

let db;
let server;
let baseUrl;
let token;
let secondToken;
let recipeId;
const testDirectory = mkdtempSync(join(tmpdir(), 'recipeverse-test-'));

const recipePayload = {
  title: 'Sunday tomato pasta',
  description: 'A slow-simmered tomato pasta made for long Sunday lunches.',
  imageUrl: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800',
  cuisine: 'Italian',
  category: 'Lunch',
  dietaryType: 'Vegetarian',
  prepTime: 15,
  cookTime: 30,
  difficulty: 'Easy',
  servings: 4,
  ingredients: [{ name: 'Cherry tomatoes', amount: '2 cups' }, { name: 'Pasta', amount: '300 g' }],
  instructions: [
    'Warm the olive oil and garlic in a pan.',
    'Add the tomatoes and simmer until they soften.',
    'Season the sauce with salt and black pepper.',
    'Bring a large pot of salted water to a boil.',
    'Cook the pasta until it is just tender.',
    'Reserve a little pasta water before draining.',
    'Toss the pasta with the tomato sauce and serve warm.'
  ]
};

async function request(path, { method = 'GET', body, auth = token } = {}) {
  const response = await fetch(`${baseUrl}/api${path}`, {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(auth ? { Cookie: auth } : {})
    },
    ...(body ? { body: JSON.stringify(body) } : {})
  });
  return { response, data: response.status === 204 ? null : await response.json() };
}

function getSessionCookie(response) {
  const cookie = response.headers.get('set-cookie');
  assert.ok(cookie);
  return cookie.split(';', 1)[0];
}

before(async () => {
  process.env.JWT_SECRET = 'test-secret-with-enough-entropy';
  db = createDatabase(':memory:');
  const app = createApp(db, { serveFrontend: false });
  server = app.createServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(() => {
  server?.close();
  db?.close();
  rmSync(testDirectory, { recursive: true, force: true });
  delete process.env.JWT_SECRET;
});

test('health endpoint responds and demo recipes are seeded', async () => {
  assert.equal(demoRecipes.length, 65);
  assert.equal(new Set(demoRecipes.map((recipe) => recipe.imageUrl)).size, 65);
  assert.equal(demoRecipes.filter((recipe) => recipe.category === 'Dessert').length, 22);
  assert.equal(demoRecipes.filter((recipe) => recipe.cuisine === 'North Indian').length, 8);
  assert.equal(demoRecipes.filter((recipe) => recipe.cuisine === 'South Indian').length, 7);
  const addedDesserts = demoRecipes.slice(55);
  assert.equal(addedDesserts.length, 10);
  assert.ok(addedDesserts.every((recipe) => recipe.category === 'Dessert'
    && recipe.imageCredit && recipe.imageCreditUrl
    && recipe.ingredients.length >= 5 && recipe.instructions.length >= 7));
  const creditedPhotos = demoRecipes.filter((recipe) => recipe.imageCreditUrl);
  assert.equal(creditedPhotos.length, 25);
  assert.ok(creditedPhotos.every((recipe) => recipe.imageCredit));
  const health = await request('/health', { auth: null });
  assert.equal(health.response.status, 200);
  assert.equal(health.data.status, 'ok');
  assert.equal(health.response.headers.get('x-content-type-options'), 'nosniff');
  assert.match(health.response.headers.get('content-security-policy'), /default-src 'self'/);
  const list = await request('/recipes', { auth: null });
  assert.equal(list.data.recipes.length, 65);
  for (const category of ['Breakfast', 'Lunch', 'Dinner', 'Dessert']) {
    assert.ok(list.data.recipes.filter((recipe) => recipe.category === category).length >= 10);
  }
  const steps = db.prepare('SELECT MIN(step_count) AS minimum FROM (SELECT COUNT(*) AS step_count FROM instructions GROUP BY recipe_id)').get();
  assert.ok(steps.minimum >= 7);
});

test('registration, duplicate registration, login and auth protection', async () => {
  const signup = await request('/auth/register', { method: 'POST', auth: null, body: { name: 'Taylor Cook', email: 'taylor@example.com', password: 'a-secure-passphrase' } });
  assert.equal(signup.response.status, 201);
  assert.equal(signup.data.user.email, 'taylor@example.com');
  assert.equal(signup.data.token, undefined);
  token = getSessionCookie(signup.response);
  assert.match(token, new RegExp(`^${SESSION_COOKIE_NAME}=`));

  const duplicate = await request('/auth/register', { method: 'POST', auth: null, body: { name: 'Taylor', email: 'TAYLOR@example.com', password: 'a-secure-passphrase' } });
  assert.equal(duplicate.response.status, 409);

  const login = await request('/auth/login', { method: 'POST', auth: null, body: { email: 'taylor@example.com', password: 'a-secure-passphrase' } });
  assert.equal(login.response.status, 200);
  assert.equal(login.data.user.id, signup.data.user.id);
  assert.match(login.response.headers.get('set-cookie'), /HttpOnly/i);
  assert.match(getSessionCookie(login.response), new RegExp(`^${SESSION_COOKIE_NAME}=`));
  const wrongPassword = await request('/auth/login', { method: 'POST', auth: null, body: { email: 'taylor@example.com', password: 'incorrect-password' } });
  assert.equal(wrongPassword.response.status, 401);
  assert.equal((await request('/auth/me')).data.user.email, 'taylor@example.com');
  assert.equal((await request('/dashboard', { auth: null })).response.status, 401);

  const second = await request('/auth/register', { method: 'POST', auth: null, body: { name: 'Morgan', email: 'morgan@example.com', password: 'another-secure-pass' } });
  secondToken = getSessionCookie(second.response);
});

test('production rejects seeded demo accounts and their signed sessions', async () => {
  const previousEnvironment = process.env.NODE_ENV;
  process.env.NODE_ENV = 'production';
  try {
    const login = await request('/auth/login', {
      method: 'POST',
      auth: null,
      body: { email: 'maya@recipeverse.demo', password: 'demo-password' }
    });
    assert.equal(login.response.status, 401);

    const registration = await request('/auth/register', {
      method: 'POST',
      auth: null,
      body: { name: 'Production User', email: 'production@example.com', password: 'a-production-passphrase' }
    });
    assert.equal(registration.response.status, 201);
    assert.match(registration.response.headers.get('set-cookie'), /HttpOnly/i);
    assert.match(registration.response.headers.get('set-cookie'), /Secure/i);

    const demoCookie = `${SESSION_COOKIE_NAME}=${createToken('seed-maya')}`;
    const like = await request('/recipes/seed-recipe-1/like', { method: 'POST', auth: demoCookie });
    assert.equal(like.response.status, 401);
  } finally {
    if (previousEnvironment === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = previousEnvironment;
  }
});

test('recipe creation validates input, persists ingredients and enforces ownership', async () => {
  const unauthenticated = await request('/recipes', { method: 'POST', auth: null, body: recipePayload });
  assert.equal(unauthenticated.response.status, 401);

  const invalid = await request('/recipes', { method: 'POST', body: { ...recipePayload, category: 'Supper' } });
  assert.equal(invalid.response.status, 400);
  assert.ok(invalid.data.details.length);
  const tooFewSteps = await request('/recipes', { method: 'POST', body: { ...recipePayload, instructions: recipePayload.instructions.slice(0, 6) } });
  assert.equal(tooFewSteps.response.status, 400);

  const created = await request('/recipes', { method: 'POST', body: recipePayload });
  assert.equal(created.response.status, 201);
  recipeId = created.data.recipe.id;
  assert.deepEqual(created.data.recipe.ingredients.map((item) => item.name), ['Cherry tomatoes', 'Pasta']);
  assert.equal(created.data.recipe.instructions.length, 7);

  const detail = await request(`/recipes/${recipeId}`);
  assert.equal(detail.response.status, 200);
  assert.equal(detail.data.recipe.ingredients[0].amount, '2 cups');
  assert.equal(detail.data.recipe.instructions[6], 'Toss the pasta with the tomato sauce and serve warm.');

  const forbiddenEdit = await request(`/recipes/${recipeId}`, { method: 'PUT', auth: secondToken, body: recipePayload });
  assert.equal(forbiddenEdit.response.status, 403);
  const forbiddenDelete = await request(`/recipes/${recipeId}`, { method: 'DELETE', auth: secondToken });
  assert.equal(forbiddenDelete.response.status, 403);
});

test('recipe search and category filters include ingredient matches', async () => {
  const byIngredient = await request('/recipes?search=cherry%20tomatoes', { auth: null });
  assert.ok(byIngredient.data.recipes.some((recipe) => recipe.id === recipeId));
  const byTitle = await request('/recipes?search=Sunday%20tomato', { auth: null });
  assert.ok(byTitle.data.recipes.some((recipe) => recipe.id === recipeId));
  const lunches = await request('/recipes?category=Lunch', { auth: null });
  assert.ok(lunches.data.recipes.length > 0);
  assert.ok(lunches.data.recipes.every((recipe) => recipe.category === 'Lunch'));
  const veganLunches = await request('/recipes?category=Lunch&diet=Vegan', { auth: null });
  assert.ok(veganLunches.data.recipes.length > 0);
  assert.ok(veganLunches.data.recipes.every((recipe) => recipe.category === 'Lunch' && recipe.dietary_type === 'Vegan'));
  const meatDinners = await request('/recipes?category=Dinner&diet=Meat', { auth: null });
  assert.equal(meatDinners.data.recipes.length, 8);
  assert.ok(meatDinners.data.recipes.every((recipe) => recipe.dietary_type === 'Meat'));
  const indianRecipes = await request('/recipes?cuisine=Indian', { auth: null });
  assert.equal(indianRecipes.data.recipes.length, 18);
  const northIndian = await request('/recipes?cuisine=North%20Indian', { auth: null });
  assert.equal(northIndian.data.recipes.length, 8);
  const southIndian = await request('/recipes?cuisine=South%20Indian', { auth: null });
  assert.equal(southIndian.data.recipes.length, 7);
  assert.ok([...northIndian.data.recipes, ...southIndian.data.recipes].every((recipe) => recipe.image_credit && recipe.image_credit_url));
  const desserts = await request('/recipes?category=Dessert', { auth: null });
  assert.equal(desserts.data.recipes.length, 22);
  const invalidCategory = await request('/recipes?category=Nope', { auth: null });
  assert.equal(invalidCategory.data.recipes.length, 66);
});

test('likes and favourites are idempotent, update counts, and can be removed', async () => {
  const firstLike = await request(`/recipes/${recipeId}/like`, { method: 'POST' });
  const duplicateLike = await request(`/recipes/${recipeId}/like`, { method: 'POST' });
  assert.equal(firstLike.data.count, 1);
  assert.equal(duplicateLike.data.count, 1);
  const secondUserLike = await request(`/recipes/${recipeId}/like`, { method: 'POST', auth: secondToken });
  assert.equal(secondUserLike.data.count, 2);
  const unlike = await request(`/recipes/${recipeId}/like`, { method: 'DELETE' });
  assert.equal(unlike.data.count, 1);
  await request(`/recipes/${recipeId}/like`, { method: 'DELETE' });
  assert.equal((await request(`/recipes/${recipeId}`)).data.recipe.like_count, 1);

  const favourite = await request(`/recipes/${recipeId}/favourite`, { method: 'POST' });
  const duplicateFavourite = await request(`/recipes/${recipeId}/favourite`, { method: 'POST' });
  assert.equal(favourite.data.count, 1);
  assert.equal(duplicateFavourite.data.count, 1);
  assert.equal((await request('/dashboard')).data.favourites.length, 1);
  assert.equal((await request(`/recipes/${recipeId}/favourite`, { method: 'DELETE' })).data.count, 0);
});

test('ratings, reviews and comments validate input and appear in recipe details', async () => {
  const created = await request('/recipes', { method: 'POST', body: recipePayload });
  const id = created.data.recipe.id;
  assert.equal((await request(`/recipes/${id}/reviews`, { method: 'POST', body: { rating: 6, body: 'Too many stars' } })).response.status, 400);
  const review = await request(`/recipes/${id}/reviews`, { method: 'POST', body: { rating: 5, body: 'Bright and simple, just right.' } });
  assert.equal(review.response.status, 201);
  const duplicateReview = await request(`/recipes/${id}/reviews`, { method: 'POST', body: { rating: 4, body: 'Changed my mind.' } });
  assert.equal(duplicateReview.response.status, 409);
  const comment = await request(`/recipes/${id}/comments`, { method: 'POST', body: { body: 'Made this for lunch and loved it.' } });
  assert.equal(comment.response.status, 201);
  const detail = await request(`/recipes/${id}`);
  assert.equal(detail.data.recipe.average_rating, 5);
  assert.equal(detail.data.reviews[0].body, 'Bright and simple, just right.');
  assert.equal(detail.data.comments[0].body, 'Made this for lunch and loved it.');
});

test('recipe edits replace their child rows and owners can delete', async () => {
  const updatedPayload = {
    ...recipePayload,
    title: 'Sunday tomato pasta, revised',
    ingredients: [{ name: 'Rigatoni', amount: '350 g' }],
    instructions: [
      'Bring a large pot of salted water to a boil.',
      'Add rigatoni and stir to keep the pasta from sticking.',
      'Cook until the pasta is just shy of al dente.',
      'Warm the tomato sauce in a wide skillet.',
      'Reserve a cup of pasta water before draining.',
      'Add rigatoni and a splash of pasta water to the sauce.',
      'Toss until glossy and finish with fresh herbs.'
    ]
  };
  const updated = await request(`/recipes/${recipeId}`, { method: 'PUT', body: updatedPayload });
  assert.equal(updated.response.status, 200);
  assert.equal(updated.data.recipe.title, updatedPayload.title);
  assert.deepEqual(updated.data.recipe.ingredients, [{ name: 'Rigatoni', amount: '350 g' }]);
  assert.equal(updated.data.recipe.instructions.length, 7);

  const deleted = await request(`/recipes/${recipeId}`, { method: 'DELETE' });
  assert.equal(deleted.response.status, 204);
  assert.equal((await request(`/recipes/${recipeId}`, { auth: null })).response.status, 404);
});

test('SQLite records survive closing and reopening the database', async () => {
  const dbPath = join(testDirectory, 'persistent.sqlite');
  const first = createDatabase(dbPath, false);
  first.prepare('INSERT INTO users (id,name,email,password_hash) VALUES (?,?,?,?)')
    .run('persist-user', 'Persist User', 'persist@example.com', 'unused');
  first.prepare(`INSERT INTO recipes
    (id,user_id,title,description,image_url,cuisine,category,prep_time,cook_time,difficulty,servings)
    VALUES (?,?,?,?,?,?,?,?,?,?,?)`)
    .run('persist-recipe', 'persist-user', 'Persistent soup', 'A recipe that remains after the database is reopened.',
      'https://example.com/soup.jpg', 'Home-style', 'Lunch', 10, 25, 'Easy', 2);
  first.close();
  const reopened = createDatabase(dbPath, false);
  assert.equal(reopened.prepare('SELECT title FROM recipes WHERE id=?').get('persist-recipe').title, 'Persistent soup');
  reopened.close();
});

test('existing demo recipes receive unique photos without changing user recipes', () => {
  const dbPath = join(testDirectory, 'photo-seed.sqlite');
  const first = createDatabase(dbPath);
  first.prepare("UPDATE app_meta SET value='2' WHERE key='seed_version'").run();
  first.prepare("UPDATE recipes SET image_url='https://example.com/repeated.jpg' WHERE id LIKE 'seed-recipe-%'").run();
  first.prepare(`INSERT INTO recipes
    (id,user_id,title,description,image_url,cuisine,category,prep_time,cook_time,difficulty,servings)
    VALUES (?,?,?,?,?,?,?,?,?,?,?)`)
    .run('user-recipe', 'seed-maya', 'My recipe', 'A recipe owned by a user.', 'https://example.com/user.jpg',
      'Home', 'Lunch', 10, 20, 'Easy', 2);
  first.close();

  const migrated = createDatabase(dbPath);
  try {
    const photoCount = migrated.prepare("SELECT COUNT(DISTINCT image_url) AS count FROM recipes WHERE id LIKE 'seed-recipe-%'").get();
    assert.equal(photoCount.count, 65);
    assert.equal(migrated.prepare("SELECT image_credit_url FROM recipes WHERE id='seed-recipe-41'").get().image_credit_url, demoRecipes[40].imageCreditUrl);
    assert.equal(migrated.prepare("SELECT image_url FROM recipes WHERE id='user-recipe'").get().image_url, 'https://example.com/user.jpg');
  } finally {
    migrated.close();
  }
});

test('version 5 databases keep existing recipes unchanged while adding new desserts', () => {
  const dbPath = join(testDirectory, 'dessert-seed.sqlite');
  const first = createDatabase(dbPath);
  for (let index = 56; index <= 65; index += 1) {
    const id = `seed-recipe-${index}`;
    first.prepare('DELETE FROM ingredients WHERE recipe_id=?').run(id);
    first.prepare('DELETE FROM instructions WHERE recipe_id=?').run(id);
    first.prepare('DELETE FROM recipes WHERE id=?').run(id);
  }
  first.prepare("UPDATE app_meta SET value='5' WHERE key='seed_version'").run();
  first.prepare('UPDATE recipes SET title=?,image_url=? WHERE id=?')
    .run('My preserved breakfast', 'https://example.com/preserved.jpg', 'seed-recipe-1');
  first.close();

  const migrated = createDatabase(dbPath);
  try {
    const preserved = migrated.prepare('SELECT title,image_url FROM recipes WHERE id=?').get('seed-recipe-1');
    assert.equal(preserved.title, 'My preserved breakfast');
    assert.equal(preserved.image_url, 'https://example.com/preserved.jpg');
    assert.equal(migrated.prepare("SELECT COUNT(*) AS count FROM recipes WHERE id LIKE 'seed-recipe-%'").get().count, 65);
    assert.equal(migrated.prepare('SELECT title FROM recipes WHERE id=?').get('seed-recipe-65').title, 'Strawberry daifuku mochi');
  } finally {
    migrated.close();
  }
});

test('duplicate ingredient and instruction rows are repaired on database startup', () => {
  const dbPath = join(testDirectory, 'duplicate-children.sqlite');
  const first = createDatabase(dbPath);
  const recipeId = 'seed-recipe-55';
  first.exec('DROP INDEX ingredients_recipe_position_idx; DROP INDEX instructions_recipe_position_idx;');
  const ingredient = first.prepare('SELECT name,amount FROM ingredients WHERE recipe_id=? ORDER BY position LIMIT 1').get(recipeId);
  const instruction = first.prepare('SELECT body FROM instructions WHERE recipe_id=? ORDER BY position LIMIT 1').get(recipeId);
  first.prepare('INSERT INTO ingredients (recipe_id,name,amount,position) VALUES (?,?,?,?)')
    .run(recipeId, ingredient.name, ingredient.amount, 0);
  first.prepare('INSERT INTO instructions (recipe_id,body,position) VALUES (?,?,?)')
    .run(recipeId, instruction.body, 0);
  first.prepare("UPDATE app_meta SET value='4' WHERE key='seed_version'").run();
  first.close();

  const repaired = createDatabase(dbPath);
  try {
    const ingredients = repaired.prepare('SELECT name,amount FROM ingredients WHERE recipe_id=? ORDER BY position').all(recipeId);
    const instructions = repaired.prepare('SELECT body FROM instructions WHERE recipe_id=? ORDER BY position').all(recipeId);
    assert.deepEqual(ingredients.map((item) => [item.name, item.amount]), demoRecipes[54].ingredients);
    assert.deepEqual(instructions.map((item) => item.body), demoRecipes[54].instructions);
  } finally {
    repaired.close();
  }
});

test('legacy Vegan category migrates to meal category and dietary type', () => {
  const dbPath = join(testDirectory, 'legacy.sqlite');
  const legacy = new DatabaseSync(dbPath);
  legacy.exec(`
    CREATE TABLE users (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL, bio TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE recipes (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title TEXT NOT NULL, description TEXT NOT NULL, image_url TEXT NOT NULL,
      cuisine TEXT NOT NULL, category TEXT NOT NULL CHECK(category IN ('Breakfast','Lunch','Dessert','Vegan')),
      prep_time INTEGER NOT NULL CHECK(prep_time >= 0), cook_time INTEGER NOT NULL CHECK(cook_time >= 0),
      difficulty TEXT NOT NULL CHECK(difficulty IN ('Easy','Medium','Hard')), servings INTEGER NOT NULL CHECK(servings > 0),
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE ingredients (
      id INTEGER PRIMARY KEY AUTOINCREMENT, recipe_id TEXT NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
      name TEXT NOT NULL, amount TEXT NOT NULL, position INTEGER NOT NULL
    );
    CREATE TABLE instructions (
      id INTEGER PRIMARY KEY AUTOINCREMENT, recipe_id TEXT NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
      body TEXT NOT NULL, position INTEGER NOT NULL
    );
    CREATE TABLE likes (
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      recipe_id TEXT NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(user_id, recipe_id)
    );
    CREATE TABLE favourites (
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      recipe_id TEXT NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(user_id, recipe_id)
    );
    INSERT INTO users (id,name,email,password_hash) VALUES ('old-author','Old Author','old@example.com','unused');
    INSERT INTO recipes (id,user_id,title,description,image_url,cuisine,category,prep_time,cook_time,difficulty,servings)
      VALUES ('old-vegan','old-author','Legacy salad','A legacy recipe migrated from the old category setup.',
        'https://example.com/salad.jpg','Home','Vegan',10,0,'Easy',2);
    INSERT INTO ingredients (recipe_id,name,amount,position) VALUES ('old-vegan','Chickpeas','1 can',0);
    INSERT INTO instructions (recipe_id,body,position) VALUES ('old-vegan','Mix and serve the legacy salad.',0);
    INSERT INTO likes (user_id,recipe_id) VALUES ('old-author','old-vegan');
    INSERT INTO favourites (user_id,recipe_id) VALUES ('old-author','old-vegan');
  `);
  legacy.close();

  const migrated = createDatabase(dbPath, false);
  try {
    const recipe = migrated.prepare('SELECT category,dietary_type FROM recipes WHERE id=?').get('old-vegan');
    assert.equal(recipe.category, 'Lunch');
    assert.equal(recipe.dietary_type, 'Vegan');
    assert.equal(migrated.prepare('SELECT COUNT(*) AS count FROM ingredients WHERE recipe_id=?').get('old-vegan').count, 1);
    assert.equal(migrated.prepare('SELECT COUNT(*) AS count FROM instructions WHERE recipe_id=?').get('old-vegan').count, 1);
    assert.equal(migrated.prepare('SELECT COUNT(*) AS count FROM likes WHERE recipe_id=?').get('old-vegan').count, 1);
    assert.equal(migrated.prepare('SELECT COUNT(*) AS count FROM favourites WHERE recipe_id=?').get('old-vegan').count, 1);
    assert.deepEqual(migrated.prepare('PRAGMA foreign_key_check').all(), []);
  } finally {
    migrated.close();
  }
});

test('authentication endpoints rate-limit repeated attempts and logout clears the session cookie', async () => {
  const attempts = await Promise.all(Array.from({ length: 12 }, () => request('/auth/login', {
    method: 'POST',
    auth: null,
    body: { email: 'unknown@example.com', password: 'not-a-real-password' }
  })));
  assert.ok(attempts.some(({ response }) => response.status === 429));

  const logout = await request('/auth/logout', { method: 'POST' });
  assert.equal(logout.response.status, 204);
  assert.match(logout.response.headers.get('set-cookie'), /Max-Age=0|Expires=/i);
});
