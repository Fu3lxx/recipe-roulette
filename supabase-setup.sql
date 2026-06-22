-- Recipe Roulette - Supabase Database Setup
-- Run this SQL in your Supabase project's SQL Editor

-- Create the recipes table
CREATE TABLE IF NOT EXISTS recipes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  ingredients TEXT,
  preparation_instructions TEXT,
  estimated_time TEXT,
  meal_category TEXT NOT NULL CHECK (meal_category IN ('Breakfast', 'Lunch', 'Dinner')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create an index for faster queries
CREATE INDEX IF NOT EXISTS idx_recipes_meal_category ON recipes(meal_category);
CREATE INDEX IF NOT EXISTS idx_recipes_created_at ON recipes(created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows all operations (for family shared access)
-- Since we don't have individual user auth, we allow public access
CREATE POLICY "Allow public access to recipes" ON recipes
  FOR ALL USING (true);

-- Create a trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = TIMEZONE('utc'::text, NOW());
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_recipes_updated_at BEFORE UPDATE ON recipes
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert some sample recipes (optional)
INSERT INTO recipes (name, ingredients, preparation_instructions, estimated_time, meal_category) VALUES
  ('Classic Pancakes', '2 cups flour, 2 eggs, 1.5 cups milk, 3 tbsp melted butter, 2 tbsp sugar, 2 tsp baking powder, pinch of salt', 'Mix dry ingredients. Add wet ingredients and stir until just combined. Cook on griddle until bubbles form, then flip.', '20 minutes', 'Breakfast'),
  ('Caesar Salad', 'Romaine lettuce, Caesar dressing, Parmesan cheese, Croutons, Grilled chicken', 'Chop lettuce, toss with dressing, top with chicken, parmesan, and croutons.', '15 minutes', 'Lunch'),
  ('Spaghetti Bolognese', 'Spaghetti pasta, Ground beef, Tomato sauce, Onion, Garlic, Olive oil, Salt, Pepper', 'Brown beef with onion and garlic. Add tomato sauce and simmer. Serve over cooked pasta.', '45 minutes', 'Dinner')
ON CONFLICT DO NOTHING;
