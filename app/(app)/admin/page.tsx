import { redirect } from 'next/navigation';
import React from 'react';
import Image from 'next/image';
import CreatorDemands from './_component/CreatorDemands';
import ReportedContent from './_component/ReportedContent';
import BannedUsers from './_component/BannedUsers';
import { getUserIsAdmin } from '@/app/functions/getUserIsAdmin';
import { createSupabaseAppServerClient } from '@/app/lib/supabase/server';

export default async function page() {
  const { data, error } = await getUserIsAdmin();

  const supabase = await createSupabaseAppServerClient();

  if (!data) {
    supabase.auth.signOut();
    redirect('/connexion');
  }
  

  return (
    <div className="container mx-auto p-4">
      <h2 className="mb-4 text-2xl font-bold">
        Demande de création de compte créateur
      </h2>
      <div className="grid gap-6">
        <CreatorDemands />
      </div>
      <div className="mt-10 grid gap-6">
        <h2 className="text-2xl font-bold">Signalements</h2>
        <ReportedContent />
      </div>

      <div className="mt-10 grid gap-6">
        <h2 className="text-2xl font-bold">Utilisateurs bannis</h2>
        <BannedUsers />
      </div>
    </div>
  );
}
