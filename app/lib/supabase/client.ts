import { Database } from '@/app/types/supabase';
import { createBrowserClient } from '@supabase/ssr';

export const createSupabaseFrontendClient = () =>
  createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

export const createSupabaseStorageClient = () =>
  createBrowserClient<Database>(
    'http://127.0.0.1:54321/storage/v1/s3',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
