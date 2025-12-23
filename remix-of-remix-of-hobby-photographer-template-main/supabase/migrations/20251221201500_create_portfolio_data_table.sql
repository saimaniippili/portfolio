-- Create portfolio_data table for storing portfolio content
create table if not exists portfolio_data (
  key text primary key,
  data jsonb not null,
  updated_at timestamp with time zone default now()
);

-- Enable RLS (Row Level Security)
alter table portfolio_data enable row level security;

-- Create policy to allow read access for everyone
create policy "Allow read access for portfolio data"
  on portfolio_data for select
  using (true);

-- Create policy to allow insert/update access for authenticated users
create policy "Allow insert/update access for authenticated users"
  on portfolio_data for all
  using (auth.role() = 'authenticated');

-- Grant permissions
grant select on table portfolio_data to anon;
grant all on table portfolio_data to authenticated;

-- Insert default data if not exists
insert into portfolio_data (key, data)
values 
  ('profile', '{}'),
  ('projects', '[]')
on conflict (key) do nothing;