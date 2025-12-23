# How to Create Database Tables in Your Supabase Project

It looks like the database tables haven't been created yet. Let's fix that right away!

## Method 1: Using Supabase SQL Editor (Recommended)

1. **Visit your Supabase dashboard**:
   https://supabase.com/dashboard/project/glrerhowlsigpdiksavq

2. **Open the SQL Editor**:
   - In the left sidebar, click "SQL Editor"
   - Click "New query"

3. **Copy and paste this SQL code**:

```sql
-- Create portfolio_data table for storing portfolio content
CREATE TABLE IF NOT EXISTS portfolio_data (
  key TEXT PRIMARY KEY,
  data JSONB NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE portfolio_data ENABLE ROW LEVEL SECURITY;

-- Create policy to allow read access for everyone
CREATE POLICY "Allow read access for portfolio data"
  ON portfolio_data FOR SELECT
  USING (true);

-- Create policy to allow insert/update access for authenticated users
CREATE POLICY "Allow insert/update access for authenticated users"
  ON portfolio_data FOR ALL
  USING (auth.role() = 'authenticated');

-- Grant permissions
GRANT SELECT ON TABLE portfolio_data TO anon;
GRANT ALL ON TABLE portfolio_data TO authenticated;

-- Insert default data if not exists
INSERT INTO portfolio_data (key, data)
VALUES 
  ('profile', '{}'),
  ('projects', '[]')
ON CONFLICT (key) DO NOTHING;
```

4. **Run the query**:
   - Click the "Run" button
   - You should see a success message

## Method 2: Using Supabase CLI (Advanced)

If you prefer using the command line:

1. Install Supabase CLI:
   ```bash
   npm install -g supabase
   ```

2. Link to your project:
   ```bash
   supabase link --project-ref glrerhowlsigpdiksavq
   ```

3. Run the SQL file:
   ```bash
   supabase db push
   ```

## Verification

After running the SQL code:

1. **Check if tables were created**:
   - In the Supabase dashboard, click "Table Editor" in the left sidebar
   - You should see the `portfolio_data` table

2. **Verify the data**:
   - Click on the `portfolio_data` table
   - You should see two rows with keys 'profile' and 'projects'

## Next Steps

After creating the tables:

1. **Enable Email Authentication**:
   - In the left sidebar, click "Authentication"
   - Click "Settings" tab
   - Enable "Email Confirmations"
   - Save the settings

2. **Get Your API Keys**:
   - In the left sidebar, click "Project Settings"
   - Click "API"
   - Copy your "anon" key (public key)

3. **Update Environment Variables**:
   When you deploy your site, set these environment variables:
   ```
   VITE_SUPABASE_URL=https://glrerhowlsigpdiksavq.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=[your anon key]
   ```

## Troubleshooting

If you encounter issues:

1. **Make sure you're using the correct project**:
   - Double-check the project URL: https://supabase.com/dashboard/project/glrerhowlsigpdiksavq

2. **Check for errors in the SQL editor**:
   - Look for any error messages after running the query

3. **Verify permissions**:
   - Make sure you're logged in as the project owner

Need help? Just let me know what error message you're seeing!