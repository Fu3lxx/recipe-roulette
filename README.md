# Recipe Roulette App

A modern recipe roulette application where users can randomly choose what to eat based on saved recipes. Built with React + Vite and Supabase for cloud sync.

## Features

- **Roulette Wheel**: Circular wheel with smooth spin animation to randomly select recipes
- **Meal Type Filter**: Filter by Breakfast, Lunch, Dinner, or All
- **Daily Spin Limit**: 3 extra spins per day per device (stored in localStorage)
- **Recipe Management**: Full CRUD operations (Add, Edit, Delete)
- **Cloud Sync**: All recipes stored in Supabase, synced across all family members
- **Responsive Design**: Mobile-first design that works on all screen sizes
- **Validation**: Required field validation with helpful error messages

## Tech Stack

- **Frontend**: React 19 + Vite
- **Routing**: React Router DOM
- **Database**: Supabase (PostgreSQL)
- **Styling**: Custom CSS with modern design

## Project Structure

```
recipe-roulette/
├── src/
│   ├── components/
│   │   ├── Home.jsx / Home.css          # Home screen
│   │   ├── Roulette.jsx / Roulette.css  # Roulette screen
│   │   ├── RouletteWheel.jsx / RouletteWheel.css  # Wheel component
│   │   ├── RecipeResult.jsx / RecipeResult.css    # Result modal
│   │   ├── RecipeManager.jsx / RecipeManager.css  # Recipe list
│   │   ├── RecipeForm.jsx / RecipeForm.css        # Add/Edit form
│   │   └── RecipeCard.jsx / RecipeCard.css        # Recipe card
│   ├── contexts/
│   │   └── RecipeContext.jsx            # Recipe state management
│   ├── hooks/
│   │   └── useSpinLimit.js             # Daily spin limit hook
│   ├── lib/
│   │   └── supabase.js                  # Supabase client
│   ├── App.jsx / App.css
│   ├── main.jsx
│   └── index.css
├── supabase-setup.sql                   # Database schema
├── .env.example                         # Environment variables template
└── package.json
```

## Setup Instructions

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/log in
2. Create a new project
3. Wait for the project to be ready

### 2. Set Up the Database

1. In your Supabase project, go to the **SQL Editor**
2. Copy the contents of `supabase-setup.sql` in this project
3. Paste and run the SQL to create the `recipes` table and sample data

### 3. Configure Environment Variables

1. In Supabase, go to **Project Settings** → **API**
2. Copy your **Project URL** and **anon/public key**
3. Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Install Dependencies

```bash
cd recipe-roulette
npm install
```

### 5. Run Development Server

```bash
npm run dev
```

### 6. Build for Production

```bash
npm run build
```

## Deploying to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com) and create a new site
3. Connect your GitHub repository
4. Set build command: `npm run build`
5. Set publish directory: `dist`
6. Add environment variables in Netlify:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
7. Deploy!

## Recipe Data Structure

Each recipe contains:

| Field | Type | Description |
|-------|------|-------------|
| `id` | UUID | Auto-generated unique ID |
| `name` | TEXT | Recipe name (required) |
| `ingredients` | TEXT | Ingredients list |
| `preparation_instructions` | TEXT | How to prepare |
| `estimated_time` | TEXT | e.g., "30 minutes" |
| `meal_category` | TEXT | Breakfast, Lunch, or Dinner |
| `created_at` | TIMESTAMP | Creation date |
| `updated_at` | TIMESTAMP | Last update date |

## How It Works

### Roulette Screen
1. Select a meal type filter (default: All)
2. Tap/click the wheel to spin
3. Watch the smooth animation
4. See the selected recipe in a beautiful card

### Daily Spins
- Each device gets 3 extra spins per day
- Spins reset at midnight (local time)
- Stored in localStorage, so each family member has their own count

### Recipe Management
- Add new recipes with all required fields
- Edit existing recipes
- Delete with confirmation dialog
- All changes sync instantly to the cloud

## Customization

### Colors
Edit the color values in component CSS files:
- `Home.css` - Gradient background
- `RouletteWheel.jsx` - Wheel slice colors
- `RecipeCard.jsx` - Card header colors

### Spin Limit
Change `MAX_SPINS_PER_DAY` in `src/hooks/useSpinLimit.js`

### Meal Categories
Update `MEAL_TYPES` in `src/components/Roulette.jsx` and `MEAL_TYPES` in `src/components/RecipeForm.jsx`

## License

MIT
