-- 1. Bảng Profiles (Lưu trữ thông tin gói cước người dùng, đồng bộ với Supabase Auth)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  full_name text,
  subscription_status text default 'free' check (subscription_status in ('free', 'pro', 'canceled')),
  stripe_customer_id text
);

-- Bật RLS (Row Level Security) cho bảng profiles
alter table public.profiles enable row level security;

-- Tạo chính sách (Policies) truy cập
create policy "Người dùng có thể xem profile của chính mình" on public.profiles
  for select using (auth.uid() = id);

create policy "Người dùng có thể cập nhật profile của chính mình" on public.profiles
  for update using (auth.uid() = id);

-- 2. Bảng Portfolios (Mỗi người dùng có thể tạo nhiều trang portfolio)
create table public.portfolios (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  slug text unique not null,
  title text not null,
  bio text,
  avatar_url text,
  social_links jsonb default '{}'::jsonb,
  skills jsonb default '[]'::jsonb,
  experience jsonb default '[]'::jsonb,
  projects jsonb default '[]'::jsonb,
  theme text default 'glassmorphism',
  ai_config jsonb default '{"name": "Trợ lý ảo", "avatar": "🤖", "personality": "friendly", "systemPrompt": "", "customQnas": []}'::jsonb,
  is_published boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Bật RLS cho bảng portfolios
alter table public.portfolios enable row level security;

-- Tạo chính sách truy cập cho portfolios
create policy "Bất kỳ ai cũng có thể xem portfolio đã xuất bản" on public.portfolios
  for select using (is_published = true);

create policy "Người dùng sở hữu có thể xem mọi portfolio của họ" on public.portfolios
  for select using (auth.uid() = user_id);

create policy "Người dùng sở hữu có thể tạo portfolio" on public.portfolios
  for insert with check (auth.uid() = user_id);

create policy "Người dùng sở hữu có thể sửa portfolio của họ" on public.portfolios
  for update using (auth.uid() = user_id);

create policy "Người dùng sở hữu có thể xóa portfolio của họ" on public.portfolios
  for delete using (auth.uid() = user_id);

-- 3. Trigger tự động tạo Profile khi có User mới đăng ký tài khoản Auth
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, subscription_status)
  values (new.id, new.raw_user_meta_data->>'full_name', 'free');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
