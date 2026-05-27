import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder-project.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-anon-key-placeholder-anon-key-placeholder-anon-key';

if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
  console.warn(
    "⚠️ Supabase URL hoặc Anon Key chưa được cấu hình. Vui lòng cấu hình các biến VITE_SUPABASE_URL và VITE_SUPABASE_ANON_KEY trong file .env ở thư mục gốc."
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
