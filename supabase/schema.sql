-- Table des inscriptions à l'infolettre.
-- Les photos ne sont PAS stockées dans Supabase : elles vivent dans public/images/.
create table if not exists public.email_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now(),
  welcome_email_sent_at timestamptz
);

alter table public.email_subscribers enable row level security;

-- Le site public peut seulement ajouter une inscription, jamais lire la liste.
create policy "public can subscribe"
  on public.email_subscribers
  for insert
  to anon
  with check (true);
