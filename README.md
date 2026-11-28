# RecipeVerse

**A cozy corner for recipes worth sharing.** RecipeVerse is a full-stack community cookbook where home cooks can discover, search, save and share recipes.

## Features

- Responsive recipe discovery with live title, cuisine and ingredient search, meal categories, dietary filters and sorting.
- 65 seeded recipes, including 10 new desserts from cuisines around the world; every recipe has at least seven ordered cooking steps.
- A dedicated Indian food page with separate North Indian and South Indian collections.
- A separate all-cuisine Desserts collection, with dish-matched photos and linked creator/license credits.
- Dish-matched Indian food photos with source and license credits linked from recipe cards and details.
- Recipe pages with ingredient checklists, ordered cooking steps, prep/cook times and servings.
- Secure registration and login, author profiles, and a personal kitchen dashboard.
- Create, edit and delete your own recipes; ingredient and instruction lists are editable.
- Idempotent likes and favourites with live counts in recipe cards and details.
- Ratings, written reviews and recipe comments.
- SQLite persistence, foreign keys, useful indexes and sample recipes for a fresh database.
- One-service production mode: Express serves both the REST API and the built React app.

## Technology

- **Frontend:** React 19, Vite, React Router, Lucide icons, custom responsive CSS.
- **Backend:** Node.js 22.13+ and Express 5.
- **Database:** Node's built-in `node:sqlite` (`DatabaseSync`); no native SQLite addon to compile.
- **Tests:** Node's built-in test runner and `fetch`.

## Project layout

```text
RecipeVerse/
├── backend/
│   ├── src/
│   │   ├── app.js                 # REST routes and production static serving
│   │   ├── database/db.js         # Schema, migrations-on-start and seed data
│   │   ├── middleware/auth.js     # Signed HttpOnly-cookie sessions
│   │   └── server.js
│   ├── test/api.test.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── Dockerfile
├── .env.example
└── package.json
```

## Requirements and local setup

Use Node.js **22.13 or later** (Node 24 LTS or later recommended) and npm. The app uses the built-in SQLite module shipped with current Node releases.

```sh
npm install
```

Copy `.env.example` to `.env` and set a unique, long `JWT_SECRET`. The development secret fallback is for local use only. The SQLite database is created automatically at `backend/data/recipeverse.sqlite` when the backend workspace is started from the project root (or at the path specified by `DATABASE_PATH`).

Start the API and frontend together:

```sh
npm run dev
```

- Web app: <http://localhost:5173>
- API health: <http://localhost:3001/api/health>

Or run each service in its own terminal:

```sh
npm run dev --workspace backend
npm run dev --workspace frontend
```

The Vite development server proxies `/api` requests to the backend. In production, Express serves `frontend/dist` from the same origin.

### Demo accounts (local development only)

The empty database is seeded automatically with recipes and these accounts:

| Email | Password |
| --- | --- |
| `maya@recipeverse.demo` | `demo-password` |
| `jules@recipeverse.demo` | `demo-password` |
| `amelia@recipeverse.demo` | `demo-password` |

Register a new account to publish and manage your own recipes.
Seeded demo accounts cannot sign in when `NODE_ENV=production`.

## Database schema

SQLite enables foreign-key enforcement. Schema creation and indexes are applied when the server starts; versioned seed data adds missing demo recipes and updates seeded images without replacing user-created recipes.

- `users`: account identity, unique email, scrypt password hash, profile bio.
- `recipes`: author, description, photo URL and attribution, meal category, dietary type, timing, difficulty and servings.
- `ingredients`: ordered recipe ingredients and amounts, with one row per recipe position; cascades when a recipe is deleted.
- `instructions`: ordered cooking steps, with one row per recipe position; cascades when a recipe is deleted.
- `likes`: user/recipe composite primary key prevents duplicate likes.
- `favourites`: user/recipe composite primary key prevents duplicate favourites.
- `reviews`: one 1–5-star review per user and recipe.
- `comments`: user-authored recipe comments.

Indexes cover recipe categories and dates, ingredient names, likes, favourites, reviews and comments. A persistent local SQLite file preserves data across process restarts. Hosting storage policies still apply.

## REST API

All request/response data is JSON unless noted. Browser authentication uses a seven-day, `HttpOnly`, `SameSite=Lax` session cookie; it is not exposed to JavaScript or stored in `localStorage`. `POST /api/auth/logout` clears the cookie. Login and registration are rate-limited to 10 attempts per IP per 15 minutes.

| Method | Path | Purpose | Auth |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Health check | No |
| `POST` | `/api/auth/register` | Register `{ name, email, password }` | No |
| `POST` | `/api/auth/login` | Sign in `{ email, password }` | No |
| `GET` | `/api/auth/me` | Current account | Yes |
| `POST` | `/api/auth/logout` | Clear the current session cookie | No |
| `GET` | `/api/recipes` | List/search/filter recipes; `search`, `category`, `diet`, `cuisine`, `sort` query params | No |
| `GET` | `/api/recipes/:id` | Full recipe, ingredients, instructions, comments and reviews | No |
| `POST` | `/api/recipes` | Create a recipe | Yes |
| `PUT` | `/api/recipes/:id` | Edit an owned recipe | Yes |
| `DELETE` | `/api/recipes/:id` | Delete an owned recipe | Yes |
| `POST` / `DELETE` | `/api/recipes/:id/like` | Like / unlike | Yes |
| `POST` / `DELETE` | `/api/recipes/:id/favourite` | Save / unsave | Yes |
| `POST` | `/api/recipes/:id/reviews` | Add one `{ rating, body }` review | Yes |
| `POST` | `/api/recipes/:id/comments` | Add `{ body }` comment | Yes |
| `GET` | `/api/users/:id` | Public profile and contributed recipes | No |
| `GET` | `/api/dashboard` | Current user's recipes and saved recipes | Yes |

Recipe create/update fields: `title`, `description`, `imageUrl`, `cuisine`, `category`, `dietaryType`, `prepTime`, `cookTime`, `difficulty`, `servings`, `ingredients: [{ name, amount }]`, and `instructions: [string]`. Instructions must contain at least seven steps.

`sort` supports `newest` (default), `popular`, `quickest` and `rating`. Meal categories are `Breakfast`, `Lunch`, `Dinner` and `Dessert`; `diet` can filter by `Vegan`, `Vegetarian` or `Meat`.

The Indian food page filters the seeded `North Indian` and `South Indian` collections using the `cuisine` query parameter. The separate Desserts page shows all recipes in the `Dessert` meal category, regardless of cuisine.

Recipe create/update fields include `dietaryType` (`Vegan`, `Vegetarian` or `Meat`) and require at least seven cooking instructions. Existing RecipeVerse databases are migrated from the former Vegan category to a meal category plus dietary type without dropping user recipes or related records.

## Environment variables

| Name | Default | Description |
| --- | --- | --- |
| `PORT` | `3001` locally | HTTP port; hosting platforms can inject it. |
| `HOST` | `0.0.0.0` | Bind address. |
| `DATABASE_PATH` | `./data/recipeverse.sqlite` | SQLite file path, relative to the backend process. |
| `JWT_SECRET` | Local development fallback | Set a strong, private value before deployment. |
| `CORS_ORIGIN` | Vite localhost origin in development | Optional exact allowed origin; production frontend/API are same-origin. |
| `NODE_ENV` | — | Set to `production` for deployment. |

Never commit `.env` or use the development token secret in production.
The API sets security headers including a Content Security Policy. In production, the rate limiter trusts one reverse proxy hop for client IP reporting.

## Quality checks

```sh
npm test
npm run lint
npm run build
```

The backend tests cover registration/login, auth, recipe CRUD and ownership, search by title and ingredient, meal and Indian region filtering, dessert seed data, distinct seeded photos, ingredient/step retrieval, likes, duplicate prevention, favourites and database-file persistence.

## Deployment (Render)

The included Dockerfile builds the Vite site and starts the Express server as one Render web service. Create a **Web Service** from this repository, select **Docker**, and set:

- `NODE_ENV=production`
- `JWT_SECRET` to a long randomly generated secret
- `DATABASE_PATH=/var/data/recipeverse.sqlite` if attaching persistent storage
- `PORT` is supplied by Render; the server listens on it automatically.

On Render's free web service, the filesystem is **ephemeral**. The app can create its SQLite database there, but deploys/restarts may erase it, so user-created accounts, recipes, likes and reviews are **not guaranteed to persist**. Demo seed data is recreated when a fresh empty database is initialized. Use a persistent disk or an external database on a hosting plan that supports durable storage when persistence is required.

## Screenshots

Screenshots can be added here after running the application locally.
