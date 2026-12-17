-- Jalankan SQL ini di Supabase SQL Editor untuk membuat tabel todos
create table if not exists public.todos (
  id uuid primary key default gen_random_uuid(),
  text text not null,
  priority text not null default 'Santai',
  deadline text default '',
  completed boolean not null default false,
  created_at timestamptz not null default now()
);

-- Aktifkan Row Level Security (RLS)
alter table public.todos enable row level security;

-- Policy sementara agar aplikasi bisa membaca/menulis tanpa login
-- (Sesuaikan dengan auth.uid() jika nanti menambahkan fitur login)
create policy "Allow public access to todos"
  on public.todos
  for all
  using (true)
  with check (true);
