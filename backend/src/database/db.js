import { DatabaseSync } from 'node:sqlite';
import { scryptSync, randomBytes } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import demoRecipes from './seedData.js';

function hashPassword(password, salt = randomBytes(16).toString('hex')) {
  const hash = scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function createDatabase(path = process.env.DATABASE_PATH || './data/recipeverse.sqlite', seed = true) {
  if (path !== ':memory:') {
    mkdirSync(dirname(path), { recursive: true });
  }
  const db = new DatabaseSync(path);
  db.exec('PRAGMA foreign_keys = OFF; PRAGMA journal_mode = WAL;');
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL, bio TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS recipes (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title TEXT NOT NULL, description TEXT NOT NULL, image_url TEXT NOT NULL,
      image_credit TEXT NOT NULL DEFAULT '', image_credit_url TEXT NOT NULL DEFAULT '',
      cuisine TEXT NOT NULL, category TEXT NOT NULL CHECK(category IN ('Breakfast','Lunch','Dinner','Dessert')),
      dietary_type TEXT NOT NULL DEFAULT 'Vegetarian' CHECK(dietary_type IN ('Vegan','Vegetarian','Meat')),
      prep_time INTEGER NOT NULL CHECK(prep_time >= 0), cook_time INTEGER NOT NULL CHECK(cook_time >= 0),
      difficulty TEXT NOT NULL CHECK(difficulty IN ('Easy','Medium','Hard')),
      servings INTEGER NOT NULL CHECK(servings > 0),
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS ingredients (
      id INTEGER PRIMARY KEY AUTOINCREMENT, recipe_id TEXT NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
      name TEXT NOT NULL, amount TEXT NOT NULL, position INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS instructions (
      id INTEGER PRIMARY KEY AUTOINCREMENT, recipe_id TEXT NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
      body TEXT NOT NULL, position INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS likes (
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      recipe_id TEXT NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(user_id, recipe_id)
    );
    CREATE TABLE IF NOT EXISTS favourites (
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      recipe_id TEXT NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(user_id, recipe_id)
    );
    CREATE TABLE IF NOT EXISTS reviews (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      recipe_id TEXT NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
      rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5), body TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, UNIQUE(user_id, recipe_id)
    );
    CREATE TABLE IF NOT EXISTS comments (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      recipe_id TEXT NOT NULL REFERENCES recipes(id) ON DELETE CASCADE, body TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS ingredients_name_idx ON ingredients(name COLLATE NOCASE);
    CREATE INDEX IF NOT EXISTS likes_recipe_idx ON likes(recipe_id);
    CREATE INDEX IF NOT EXISTS favourites_user_idx ON favourites(user_id);
    CREATE INDEX IF NOT EXISTS comments_recipe_idx ON comments(recipe_id, created_at);
    CREATE INDEX IF NOT EXISTS reviews_recipe_idx ON reviews(recipe_id);
    CREATE TABLE IF NOT EXISTS app_meta (key TEXT PRIMARY KEY, value TEXT NOT NULL);
  `);

  const recipeColumns = db.prepare('PRAGMA table_info(recipes)').all();
  if (!recipeColumns.some((column) => column.name === 'dietary_type')) {
    // Rebuild the table because SQLite cannot alter the legacy category CHECK constraint.
    db.exec('BEGIN IMMEDIATE');
    try {
      db.exec(`
        CREATE TABLE recipes_new (
          id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          title TEXT NOT NULL, description TEXT NOT NULL, image_url TEXT NOT NULL,
          image_credit TEXT NOT NULL DEFAULT '', image_credit_url TEXT NOT NULL DEFAULT '',
          cuisine TEXT NOT NULL, category TEXT NOT NULL CHECK(category IN ('Breakfast','Lunch','Dinner','Dessert')),
          dietary_type TEXT NOT NULL DEFAULT 'Vegetarian' CHECK(dietary_type IN ('Vegan','Vegetarian','Meat')),
          prep_time INTEGER NOT NULL CHECK(prep_time >= 0), cook_time INTEGER NOT NULL CHECK(cook_time >= 0),
          difficulty TEXT NOT NULL CHECK(difficulty IN ('Easy','Medium','Hard')),
          servings INTEGER NOT NULL CHECK(servings > 0),
          created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        );
        INSERT INTO recipes_new (id,user_id,title,description,image_url,cuisine,category,dietary_type,prep_time,cook_time,difficulty,servings,created_at,updated_at)
        SELECT id,user_id,title,description,image_url,cuisine,
          CASE WHEN category='Vegan' AND id='seed-recipe-3' THEN 'Dinner'
               WHEN category='Vegan' THEN 'Lunch' ELSE category END,
          CASE WHEN category='Vegan' THEN 'Vegan' ELSE 'Vegetarian' END,
          prep_time,cook_time,difficulty,servings,created_at,updated_at
        FROM recipes;
        DROP TABLE recipes;
        ALTER TABLE recipes_new RENAME TO recipes;
      `);
      db.exec('COMMIT');
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
  }
  const currentRecipeColumns = db.prepare('PRAGMA table_info(recipes)').all();
  if (!currentRecipeColumns.some((column) => column.name === 'image_credit')) {
    db.exec("ALTER TABLE recipes ADD COLUMN image_credit TEXT NOT NULL DEFAULT ''");
  }
  if (!currentRecipeColumns.some((column) => column.name === 'image_credit_url')) {
    db.exec("ALTER TABLE recipes ADD COLUMN image_credit_url TEXT NOT NULL DEFAULT ''");
  }
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec(`
    CREATE INDEX IF NOT EXISTS recipes_category_idx ON recipes(category);
    CREATE INDEX IF NOT EXISTS recipes_dietary_idx ON recipes(dietary_type);
    CREATE INDEX IF NOT EXISTS recipes_created_idx ON recipes(created_at);
  `);
  db.exec(`
    DELETE FROM ingredients
    WHERE id NOT IN (SELECT MIN(id) FROM ingredients GROUP BY recipe_id, position);
    DELETE FROM instructions
    WHERE id NOT IN (SELECT MIN(id) FROM instructions GROUP BY recipe_id, position);
    CREATE UNIQUE INDEX IF NOT EXISTS ingredients_recipe_position_idx ON ingredients(recipe_id, position);
    CREATE UNIQUE INDEX IF NOT EXISTS instructions_recipe_position_idx ON instructions(recipe_id, position);
  `);

  if (seed) {
    const seedVersion = Number(db.prepare("SELECT value FROM app_meta WHERE key='seed_version'").get()?.value || 0);
    const seedUsers = [
      ['seed-maya', 'Maya Chen', 'maya@recipeverse.demo', hashPassword('demo-password'), 'Home cook, market wanderer, and enthusiastic butter believer.'],
      ['seed-jules', 'Jules Rivera', 'jules@recipeverse.demo', hashPassword('demo-password'), 'Plant-forward food for slow Sundays and busy Tuesdays.'],
      ['seed-amelia', 'Amelia Brooks', 'amelia@recipeverse.demo', hashPassword('demo-password'), 'Baker by morning, pasta enthusiast always.']
    ];
    const insertRecipe = db.prepare(`INSERT INTO recipes
      (id,user_id,title,description,image_url,cuisine,category,dietary_type,prep_time,cook_time,difficulty,servings,image_credit,image_credit_url)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`);
    const updateRecipe = db.prepare(`UPDATE recipes SET title=?,description=?,image_url=?,cuisine=?,category=?,dietary_type=?,
      prep_time=?,cook_time=?,difficulty=?,servings=?,image_credit=?,image_credit_url=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`);
    const insertIngredient = db.prepare('INSERT INTO ingredients (recipe_id,name,amount,position) VALUES (?,?,?,?)');
    const insertInstruction = db.prepare('INSERT INTO instructions (recipe_id,body,position) VALUES (?,?,?)');
    const findRecipe = db.prepare('SELECT 1 FROM recipes WHERE id=?');
    const updateSeedImage = db.prepare('UPDATE recipes SET image_url=?,image_credit=?,image_credit_url=? WHERE id=?');
    db.exec('BEGIN');
    try {
      const authors = seedUsers.map((user) => {
        let account = db.prepare('SELECT id FROM users WHERE id=? OR email=?').get(user[0], user[2]);
        if (!account) {
          db.prepare('INSERT INTO users (id,name,email,password_hash,bio) VALUES (?,?,?,?,?)').run(...user);
          account = { id: user[0] };
        }
        return account.id;
      });
      demoRecipes.forEach((recipe, index) => {
        const recipeId = `seed-recipe-${index + 1}`;
        if (findRecipe.get(recipeId)) {
          if (seedVersion < 2 && index < 6) {
            updateRecipe.run(recipe.title, recipe.description, recipe.imageUrl, recipe.cuisine, recipe.category,
              recipe.dietaryType, recipe.prepTime, recipe.cookTime, recipe.difficulty, recipe.servings,
              recipe.imageCredit || '', recipe.imageCreditUrl || '', recipeId);
            db.prepare('DELETE FROM ingredients WHERE recipe_id=?').run(recipeId);
            db.prepare('DELETE FROM instructions WHERE recipe_id=?').run(recipeId);
          } else if (seedVersion < 5) {
            updateSeedImage.run(recipe.imageUrl, recipe.imageCredit || '', recipe.imageCreditUrl || '', recipeId);
            return;
          } else {
            return;
          }
        } else {
          insertRecipe.run(recipeId, authors[index % authors.length], recipe.title, recipe.description, recipe.imageUrl,
            recipe.cuisine, recipe.category, recipe.dietaryType, recipe.prepTime, recipe.cookTime, recipe.difficulty,
            recipe.servings, recipe.imageCredit || '', recipe.imageCreditUrl || '');
        }
        recipe.ingredients.forEach(([name, amount], position) => insertIngredient.run(recipeId, name, amount, position));
        recipe.instructions.forEach((body, position) => insertInstruction.run(recipeId, body, position));
      });
      db.prepare("INSERT INTO app_meta (key,value) VALUES ('seed_version','6') ON CONFLICT(key) DO UPDATE SET value='6'").run();
      db.exec('COMMIT');
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
  }
  return db;
}

export { hashPassword };
