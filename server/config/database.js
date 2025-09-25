import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL || 'your-supabase-url';
const supabaseKey = process.env.SUPABASE_ANON_KEY || 'your-supabase-anon-key';

export const supabase = createClient(supabaseUrl, supabaseKey);

// Initialize database tables if needed
export const initDatabase = async () => {
  try {
    // Check if users table exists, if not it will be created via Supabase migrations
    const { data, error } = await supabase.from('users').select('count').limit(1);
    if (error && error.code === 'PGRST116') {
      console.log('Users table needs to be created via Supabase dashboard');
    } else {
      console.log('Database connection established');
    }
  } catch (error) {
    console.error('Database initialization error:', error);
  }
};