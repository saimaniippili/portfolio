#!/usr/bin/env node

// Test script to verify Supabase connection
const { createClient } = require('@supabase/supabase-js');

// Use your actual Supabase configuration
const SUPABASE_URL = 'https://glrerhowlsigpdiksavq.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_u5HjSE-cnekjORHwEdP00g_X30Iy-n-';

async function testConnection() {
  try {
    console.log('Testing Supabase connection...');
    
    // Create Supabase client
    const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    
    // Test connection by trying to read from portfolio_data table
    console.log('Attempting to connect to portfolio_data table...');
    
    const { data, error } = await supabase
      .from('portfolio_data')
      .select('*')
      .limit(1);
    
    if (error) {
      console.log('❌ Connection test failed:');
      console.log('Error:', error.message);
      
      if (error.message.includes('relation "portfolio_data" does not exist')) {
        console.log('\n💡 It looks like the portfolio_data table hasn\'t been created yet.');
        console.log('   Please run the SQL script from CREATE-TABLES-INSTRUCTIONS.md');
      }
      return;
    }
    
    console.log('✅ Connection successful!');
    console.log('Found portfolio_data table with data:');
    console.log(JSON.stringify(data, null, 2));
    
    console.log('\n🎉 Your Supabase configuration is working correctly!');
    console.log('Your portfolio will now be able to store and retrieve data in real-time.');
    
  } catch (error) {
    console.error('❌ Unexpected error:', error.message);
  }
}

// Run the test
testConnection();