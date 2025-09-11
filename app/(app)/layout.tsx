'use server';

import ClientComponentUser from '@/app/components/ClientComponentUser';

import { createSupabaseAppServerClient } from '@/app/lib/supabase/server';
import { ThemeProvider } from 'next-themes';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import React from 'react';
import Sidebar from '../components/Sidebar';

export default async function layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createSupabaseAppServerClient();

  const head = await headers();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/connexion');
  }



  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange
    >
      <div className="flex h-screen w-full overflow-hidden bg-[##f6f6f6] dark:bg-light">
        <ClientComponentUser user={user}>
          <div className="lg:p-[18px] lg:pr-0">
            <Sidebar />
          </div>

          <section className="ml-[6px] mt-[15px] w-full overflow-auto px-4 lg:px-[28px]">
           

            {children}
          </section>
        </ClientComponentUser>
      </div>
    </ThemeProvider>
  );
}
