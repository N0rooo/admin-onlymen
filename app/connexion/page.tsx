import { createSupabaseAppServerClient } from '../lib/supabase/server';
import { redirect } from 'next/navigation';
import LoginForm from './login-form';
import Link from 'next/link';
import Image from 'next/image';
import Logo from '@/public/static/logo/logo_blue.png';
import H2 from '../components/titles/H2';

export default async function page() {

  const supabase = await createSupabaseAppServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    return redirect('/admin');
  }

  return (
    
      <section className="flex min-h-screen w-screen flex-col sm:h-screen bg-white">
        <div className="flex items-center justify-between bg-white px-[20px] py-[30px] shadow-base sm:px-[47px] sm:py-[35px] sm:shadow-none">
        <Image
          src={Logo}
          alt="logo"
          className="max-w-[100px] sm:max-w-[193px]"
        />
      
      
    </div>
        <div className="flex size-full flex-col justify-center py-[80px] pb-[100px]">
          <H2 className="text-center font-[700] text-primary">Connexion</H2>
          <LoginForm />
        </div>
      </section>
  );
}
