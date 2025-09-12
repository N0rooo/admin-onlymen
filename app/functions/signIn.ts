'use server';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { createSupabaseAppServerClient } from '../lib/supabase/server';
import { getUserIsAdmin } from './getUserIsAdmin';

export const signIn = async (formData: FormData) => {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const supabase = await createSupabaseAppServerClient();
  const origin = (await headers()).get('origin');

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  const { data } = await getUserIsAdmin();

  if (!data) {
    supabase.auth.signOut();
    return 'Vous n\'avez pas les permissions pour accéder à cette page';
  }

  if (error) {
    return error.message;
  }
  

  return redirect(`${origin}/admin`);
};
