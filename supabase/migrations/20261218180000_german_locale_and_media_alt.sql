-- German (de) locale support + extensible locale codes for future languages.
-- Relaxes the hard-coded ('fi','es','en') checks to two-letter locale codes
-- so adding e.g. sv/fr/zh/ja later needs no schema change.

DO $$
DECLARE
  constraint_row RECORD;
BEGIN
  FOR constraint_row IN
    SELECT conname, conrelid::regclass AS table_name
    FROM pg_constraint
    WHERE contype = 'c'
      AND pg_get_constraintdef(oid) ILIKE '%locale%IN%fi%'
  LOOP
    EXECUTE format('ALTER TABLE %s DROP CONSTRAINT %I', constraint_row.table_name, constraint_row.conname);
  END LOOP;
END $$;

ALTER TABLE public.site_navigation
  ADD CONSTRAINT site_navigation_locale_format CHECK (locale ~ '^[a-z]{2}$');
ALTER TABLE public.site_banners
  ADD CONSTRAINT site_banners_locale_format CHECK (locale ~ '^[a-z]{2}$');

-- Blog translations table name may differ between environments; guard it.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'blog_post_translations') THEN
    ALTER TABLE public.blog_post_translations
      ADD CONSTRAINT blog_post_translations_locale_format CHECK (locale ~ '^[a-z]{2}$');
  END IF;
END $$;

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'ad_campaign_events') THEN
    ALTER TABLE public.ad_campaign_events
      ADD CONSTRAINT ad_campaign_events_locale_format CHECK (locale ~ '^[a-z]{2}$');
  END IF;
END $$;

ALTER TABLE public.media ADD COLUMN IF NOT EXISTS alt_de TEXT;
