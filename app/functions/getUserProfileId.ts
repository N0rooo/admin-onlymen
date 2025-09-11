'use server';
import { createSupabaseAppServerClient } from '../lib/supabase/server';

export const getUserProfileId = async ({ userId }: { userId: string }) => {
  const supabase = await createSupabaseAppServerClient();

  const { data, error } = await supabase
    .from('profile')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    return { error: error.message, data: null };
  }

  return { data: data, error: null };
};

export const getUsersBanned = async () => {
  const supabase = await createSupabaseAppServerClient();

  const { data, error } = await supabase
    .from('profile')
    .select('*')
    .eq('is_banned', true);

  if (error) {
    return { error: error.message, data: null };
  }

  return { data: data, error: null };
};

export const getUserIsAdmin = async () => {
  const supabase = await createSupabaseAppServerClient();
  const { user } = (await supabase.auth.getUser()).data;
  if (!user) {
    return { error: 'User not found', data: null };
  }

  const { data, error } = await supabase
    .from('admin')
    .select('*')
    .eq('user_id', user.id)
    .single();

  if (error) {
    return { error: error.message, data: null };
  }

  if (data.user_id === user.id) {
    return { data: data, error: null };
  }

  return { data: null, error: null };
};
