-- 掌上星布谷地 · Supabase 初始化脚本
-- 在 Supabase Dashboard 的 SQL Editor 里执行一次即可。

-- 可编辑内容表
create table if not exists public.site_content (
  key text primary key,
  value text not null default '',
  updated_at timestamptz not null default now()
);

-- 管理员白名单
create table if not exists public.site_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.site_content enable row level security;
alter table public.site_admins enable row level security;

-- 判断当前登录用户是不是管理员
create or replace function public.is_site_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.site_admins where user_id = auth.uid()
  );
$$;

revoke all on function public.is_site_admin() from public;
grant execute on function public.is_site_admin() to authenticated;

-- 所有人都能读内容
drop policy if exists "public read site_content" on public.site_content;
create policy "public read site_content"
on public.site_content for select
to anon, authenticated
using (true);

-- 只有管理员能写内容
drop policy if exists "admin write site_content" on public.site_content;
create policy "admin write site_content"
on public.site_content for all
to authenticated
using (public.is_site_admin())
with check (public.is_site_admin());

-- 自动记录更新时间
create or replace function public.touch_site_content()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_touch_site_content on public.site_content;
create trigger trg_touch_site_content
before update on public.site_content
for each row execute function public.touch_site_content();

-- 把管理员账号加入白名单（先创建用户，再执行）
-- insert into public.site_admins (user_id)
-- select id from auth.users where email = '你的邮箱@example.com'
-- on conflict do nothing;
