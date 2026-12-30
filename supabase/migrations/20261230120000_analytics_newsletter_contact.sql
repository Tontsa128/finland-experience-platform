-- Audit 2026-12-30: outbound-click measurement, newsletter double opt-in,
-- contact messages stored in DB (not only e-mail). RLS on, service-role only.
CREATE TABLE IF NOT EXISTS public.outbound_clicks (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now(),
  target_host text NOT NULL,
  target_path text,
  source_path text,
  locale text,
  campaign text
);
CREATE INDEX IF NOT EXISTS outbound_clicks_created_idx ON public.outbound_clicks(created_at DESC);
CREATE INDEX IF NOT EXISTS outbound_clicks_host_idx ON public.outbound_clicks(target_host, created_at DESC);
ALTER TABLE public.outbound_clicks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.outbound_clicks FORCE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  locale text NOT NULL DEFAULT 'fi',
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','confirmed','unsubscribed')),
  confirm_token_hash text,
  created_at timestamptz NOT NULL DEFAULT now(),
  confirmed_at timestamptz
);
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers FORCE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  locale text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS contact_messages_created_idx ON public.contact_messages(created_at DESC);
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages FORCE ROW LEVEL SECURITY;

COMMENT ON TABLE public.outbound_clicks IS 'Anonymous provider-link clicks (host/path only, no IP or user id). Written by /api/analytics/outbound via service role.';
COMMENT ON TABLE public.newsletter_subscribers IS 'Newsletter double opt-in subscribers. Written by /api/newsletter via service role.';
COMMENT ON TABLE public.contact_messages IS 'Contact form messages, stored even if e-mail delivery is unconfigured.';
