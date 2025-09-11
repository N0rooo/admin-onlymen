import { getUserIsAdmin } from '@/app/functions/getUserIsAdmin';
import { createServerClient } from '@supabase/ssr';
import { type NextRequest, NextResponse } from 'next/server';

export const updateSession = async (request: NextRequest) => {
  try {
    let supabaseResponse = NextResponse.next({
      request: {
        headers: request.headers,
      },
    });

    supabaseResponse.headers.set('x-url', request.url);

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) =>
              request.cookies.set(name, value)
            );
            supabaseResponse = NextResponse.next({
              request,
            });
            cookiesToSet.forEach(({ name, value, options }) =>
              supabaseResponse.cookies.set(name, value, options)
            );
          },
        },
      }
    );

    const { user } = (await supabase.auth.getUser()).data;

    const { data } = await getUserIsAdmin();

    if (!data) {
      supabase.auth.signOut();
      alert('Vous n\'avez pas les permissions pour accéder à cette page');
      return NextResponse.redirect(new URL('/connexion', request.url));
    }

    if (!user) {
      const url = request.nextUrl.clone();

      if (
        request.nextUrl.pathname != '/' &&
        request.nextUrl.pathname != '/connexion' &&
        request.nextUrl.pathname != '/inscription' &&
        request.nextUrl.pathname != '/mot-de-passe-oublie' &&
        request.nextUrl.pathname != '/auth/callback' &&
        request.nextUrl.pathname != '/update-password'
      ) {
        url.pathname = '/connexion';
        return NextResponse.rewrite(url);
      }
    }

    return supabaseResponse;
  } catch (e) {
    return NextResponse.next({
      request: {
        headers: request.headers,
      },
    });
  }
};
