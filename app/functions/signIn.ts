'use server';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { createSupabaseAppServerClient } from '../lib/supabase/server';

export const signIn = async (formData: FormData) => {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const supabase = await createSupabaseAppServerClient();
  const origin = (await headers()).get('origin');

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return error.message;
  }

  return redirect(`${origin}/accueil`);
};
