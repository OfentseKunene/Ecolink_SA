import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
// import 'react-native-url-polyfill/auto';

const SUPABASE_URL = 'https://oszoxgducwpfbuzaigee.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9zem94Z2R1Y3dwZmJ1emFpZ2VlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUxNjc5MTIsImV4cCI6MjA3MDc0MzkxMn0.Y715KR6msLIDQoYhs4iFy_qUDotITD5-1Ga5mixLOmA';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});


