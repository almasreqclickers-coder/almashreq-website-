-- ============================================================
-- CLIENT UPDATES MIGRATION: Optional English Book Title
-- Run in Supabase SQL Editor (Dashboard -> SQL Editor)
-- ============================================================

-- Allow books.title_en to be NULL or omitted while keeping title_ar required
ALTER TABLE public.books
  ALTER COLUMN title_en DROP NOT NULL;

ALTER TABLE public.books
  ALTER COLUMN title_en SET DEFAULT NULL;

NOTIFY pgrst, 'reload schema';
