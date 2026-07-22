-- Sängkollen schema. Run this in the Supabase SQL editor (or via the CLI)
-- against a fresh project.

create table if not exists beds (
  id uuid primary key default gen_random_uuid(),
  brand text not null,
  model text not null,
  category text,
  sizes text[],
  price_min_sek int,
  price_max_sek int,
  image_url text,
  created_at timestamptz not null default now()
);

create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  bed_id uuid not null references beds (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  rating smallint not null check (rating between 1 and 5),
  body text,
  retailer text,
  price_paid_sek int,
  created_at timestamptz not null default now()
);

create index if not exists reviews_bed_id_idx on reviews (bed_id);

alter table beds enable row level security;
alter table reviews enable row level security;

-- beds: public read only. Writes happen via the Supabase dashboard or the
-- seed script using the service role key, never from the client.
create policy "beds are publicly readable" on beds
  for select using (true);

-- reviews: public read, owner-only write.
create policy "reviews are publicly readable" on reviews
  for select using (true);

create policy "users can insert their own reviews" on reviews
  for insert with check (auth.uid () = user_id);

create policy "users can update their own reviews" on reviews
  for update using (auth.uid () = user_id);

create policy "users can delete their own reviews" on reviews
  for delete using (auth.uid () = user_id);
