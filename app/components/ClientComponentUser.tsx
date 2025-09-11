'use client';
import { useUser } from '@/app/hooks/useUser';
import Button from '@/app/components/ui/Button';
import { signOut } from '@/app/functions/signOut';
import type { User } from '@supabase/supabase-js';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';

export default function ClientComponentUser({
  user,
  children,
}: {
  user: User;
  children: React.ReactNode;
}) {
  const { getUser, checkIfAdmin, user: profile } = useUser();

  const router = useRouter();

  useEffect(() => {
    getUser({ user });
    checkIfAdmin();
  }, [user, getUser]);

  if (profile?.is_banned) {
    return (
      <div className="fixed left-0 top-0 z-50 flex size-full items-center justify-center bg-black bg-opacity-50">
        <div className="rounded-lg bg-white p-4">
          <h2 className="text-center text-2xl font-bold">
            Votre compte a été banni
          </h2>
          <p className="text-center">
            Vous ne pouvez plus accéder à votre compte
          </p>
          <div className="mt-4 flex gap-x-4">
            <Button variant={'ghost'} onClick={signOut}>
              Se déconnecter
            </Button>
            <Link
              href={'mailto:onlymen_admin@gmail.com'}
              target="_blank"
              className="w-fit items-center rounded-[10px] bg-primary px-8 py-2 text-center text-[14px] text-white lg:flex"
            >
              Contacter le support
            </Link>
          </div>
        </div>
      </div>
    );
  }
  return <>{children}</>;
}
