-- Tawaslo · waitlist detail columns
--
-- RUN THIS IN THE SUPABASE SQL EDITOR.
--
-- The new sign-up page and the homepage dialog ask for a name, the kind of
-- business and a rough number of accounts. The waitlist table only has email
-- and source today, so those answers are dropped until these columns exist.
--
-- This is additive and safe to run on the live database:
--   * every column is nullable, so existing rows stay valid
--   * IF NOT EXISTS means running it twice does nothing the second time
--   * no existing column, row, policy or index is touched
--
-- The site works either way. Without this, a signup still saves the email and
-- the source and simply ignores the rest.

alter table public.waitlist add column if not exists name     text;
alter table public.waitlist add column if not exists kind     text;
alter table public.waitlist add column if not exists accounts text;

-- Where the signup came from: 'signup' (sign-up page), 'home-dialog',
-- 'home-footer'. Older rows have 'signup'.
alter table public.waitlist add column if not exists source   text;

-- Confirm it worked - you should see the four columns listed.
select column_name, data_type, is_nullable
from information_schema.columns
where table_schema = 'public' and table_name = 'waitlist'
order by ordinal_position;
