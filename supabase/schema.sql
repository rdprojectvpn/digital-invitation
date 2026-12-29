-- Jalankan sekali di Supabase > SQL Editor
create table profiles (id uuid primary key references auth.users on delete cascade, coins int not null default 10 check (coins >= 0));
create table invitations (id uuid primary key default gen_random_uuid(), owner uuid not null references auth.users on delete cascade,
  template_id int not null check (template_id between 1 and 2000), data jsonb not null check (pg_column_size(data) < 3000000), created_at timestamptz default now());
create table rsvps (id bigint generated always as identity primary key, invitation_id uuid not null references invitations on delete cascade,
  name text not null check (char_length(name) between 1 and 80), attendance text not null check (attendance in ('Hadir','Belum bisa hadir')),
  message text check (char_length(message) <= 500), created_at timestamptz default now());

alter table profiles enable row level security;
alter table invitations enable row level security;
alter table rsvps enable row level security;
create policy own_profile on profiles for select using (id = auth.uid());
create policy own_inv on invitations for select using (owner = auth.uid());
create policy send_rsvp on rsvps for insert with check (true);
create policy owner_rsvp on rsvps for select using (exists (select 1 from invitations i where i.id = invitation_id and i.owner = auth.uid()));

create function new_profile() returns trigger language plpgsql security definer set search_path = public as
$$ begin insert into profiles(id) values (new.id); return new; end $$;
create trigger on_signup after insert on auth.users for each row execute function new_profile();

-- Terbit pertama memotong 10 koin; perubahan berikutnya gratis.
create function publish(p_id uuid, p_template int, p_data jsonb) returns uuid language plpgsql security definer set search_path = public as
$$ declare v uuid;
begin
  if auth.uid() is null then raise exception 'Silakan login ulang'; end if;
  if p_id is not null then
    update invitations set data = p_data where id = p_id and owner = auth.uid() and template_id = p_template returning id into v;
    if v is null then raise exception 'Undangan tidak ditemukan di akun ini'; end if;
    return v;
  end if;
  update profiles set coins = coins - 10 where id = auth.uid() and coins >= 10;
  if not found then raise exception 'Koin tidak cukup (butuh 10)'; end if;
  insert into invitations(owner, template_id, data) values (auth.uid(), p_template, p_data) returning id into v;
  return v;
end $$;
create function get_invitation(p_id uuid) returns table(template_id int, data jsonb) language sql security definer set search_path = public as
$$ select template_id, data from invitations where id = p_id $$;
create function get_wishes(p_id uuid) returns table(name text, attendance text, message text) language sql security definer set search_path = public as
$$ select name, attendance, message from rsvps where invitation_id = p_id order by id desc limit 50 $$;

-- Isi koin manual setelah pembayaran diterima:
-- update profiles set coins = coins + 50 where id = (select id from auth.users where email = 'pelanggan@email.com');
