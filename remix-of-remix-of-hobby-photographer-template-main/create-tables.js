#!/usr/bin/env node

// Script to create portfolio_data table in Supabase
const { createClient } = require('@supabase/supabase-js');

// Get these values from your Supabase dashboard
const SUPABASE_URL = 'https://glrerhowlsigpdiksavq.supabase.co';
const SUPABASE_SERVICE_ROLE_KEY = 'YOUR_SERVICE_ROLE_KEY'; // Get this from Supabase dashboard

async function createTables() {
  try {
    // Create Supabase client with service role key for full access
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    console.log('Creating portfolio_data table...');
    
    // Create the portfolio_data table
    const { error } = await supabase.rpc('execute_sql', {
      sql: `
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
      `
    });

    if (error) {
      console.error('Error creating tables:', error);
      return;
    }

    console.log('✅ Tables created successfully!');
    console.log('\nNext steps:');
    console.log('1. Enable email authentication in your Supabase dashboard');
    console.log('2. Get your anon key from Project Settings → API');
    console.log('3. Set environment variables in your hosting provider:');
    console.log('   VITE_SUPABASE_URL=https://glrerhowlsigpdiksavq.supabase.co');
    console.log('   VITE_SUPABASE_PUBLISHABLE_KEY=[your anon key]');
    
  } catch (error) {
    console.error('Error:', error.message);
  }
}

createTables();