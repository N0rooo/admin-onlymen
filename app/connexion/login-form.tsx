'use client';
import Input from '@/app/components/form/Input';
import React, { useState } from 'react';
import { SubmitButton } from '../components/submit-button';
import { toast } from 'sonner';
import { redirect } from 'next/navigation';
import { signIn } from '../functions/signIn';

export default function LoginForm() {

  const handleSignIn = async (formData: FormData) => {
    const error = await signIn(formData);
    if (error) {
      
      if (error.includes('Invalid login credentials'))
        toast.error('Email ou mot de passe incorrect');
      else toast.error(error);
    } else {
      redirect('/admin');
    }
  };
  return (
    <form
      action={handleSignIn}
      className="flex w-full max-w-[550px] flex-col gap-y-[6px] self-center px-[50px] pt-[28px] font-[300]"
    >
      <div className="mb-[26px]">
        <Input
          label="Email"
          placeholder="benjamin.c@gmail.com"
          type="text"
          required
          name="email"
        />
      </div>
      <div className="mb-[20px]">
        <Input
          label="Mot de passe"
          placeholder="••••••••••••••"
          type="password"
          required
          className=""
          name="password"
        />
      </div>
      <div className="flex justify-end px-[10px]">
     
      </div>

      <SubmitButton
        formAction={handleSignIn}
        pendingText="Connexion..."
        className="flex self-center px-[38px] text-[18px]"
      >
        Connexion
      </SubmitButton>
    </form>
  );
}
