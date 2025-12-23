-- Create categories table
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  emoji TEXT NOT NULL,
  color TEXT NOT NULL,
  is_default BOOLEAN NOT NULL DEFAULT FALSE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

-- Create policies (default categories visible to all, custom categories only to owner)
CREATE POLICY "Users can view default categories"
  ON public.categories FOR SELECT
  USING (is_default = TRUE);

CREATE POLICY "Users can view own custom categories"
  ON public.categories FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own custom categories"
  ON public.categories FOR INSERT
  WITH CHECK (auth.uid() = user_id AND is_default = FALSE);

CREATE POLICY "Users can update own custom categories"
  ON public.categories FOR UPDATE
  USING (auth.uid() = user_id AND is_default = FALSE)
  WITH CHECK (auth.uid() = user_id AND is_default = FALSE);

CREATE POLICY "Users can delete own custom categories"
  ON public.categories FOR DELETE
  USING (auth.uid() = user_id AND is_default = FALSE);

-- Insert default emoji categories
INSERT INTO public.categories (name, emoji, color, is_default) VALUES
  ('Coffee & Breakfast', '☕', '#8B4513', TRUE),
  ('Groceries', '🛒', '#22c55e', TRUE),
  ('Dining Out', '🍔', '#ef4444', TRUE),
  ('Shopping', '🛍️', '#ec4899', TRUE),
  ('Transportation', '🚗', '#3b82f6', TRUE),
  ('Entertainment', '🎬', '#a855f7', TRUE),
  ('Health & Fitness', '💪', '#10b981', TRUE),
  ('Bills & Utilities', '📄', '#f59e0b', TRUE),
  ('Rent & Housing', '🏠', '#0ea5e9', TRUE),
  ('Travel', '✈️', '#06b6d4', TRUE),
  ('Gifts', '🎁', '#f43f5e', TRUE),
  ('Other', '📦', '#6b7280', TRUE)
ON CONFLICT DO NOTHING;

-- Create index
CREATE INDEX idx_categories_user_id ON public.categories(user_id);
CREATE INDEX idx_categories_is_default ON public.categories(is_default);
