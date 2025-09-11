'use client';
import { cn } from '@/app/utils/functions/utils';
import { Eye, EyeOff } from 'lucide-react';
import { useTheme } from 'next-themes';
import React, { useState } from 'react';

type Props = {
  label?: string;
  error?: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

export default function Input({ label = 'My title', error, ...props }: Props) {
  const { className, required, type } = props;
  const [inputType, setInputType] = useState(type);
  const { theme } = useTheme();

  const handleShowPassword = () => {
    setInputType(inputType === 'password' ? 'text' : 'password');
  };

  return (
    <div className="flex w-full flex-col gap-y-[6px] font-[300]">
      <label className="text-[14px]">
        {label}{' '}
        <span className={cn('text-red-500', { hidden: !required })}>*</span>
        <br />
      </label>
      <div className="relative w-full">
        <input
          {...props}
          type={inputType}
          required={false}
          className={cn(
            'w-full rounded-[10px] border-[1px] border-transparent py-[12px] pl-[18px] pr-[18px] text-[12px] shadow-base focus:outline-none',
            className,
            { 'bg-third': !props.disabled && theme === 'dark' },
            { 'border-red-500': error },
            { 'pr-[50px]': type === 'password' }
          )}
        />
        {type === 'password' && inputType === 'password' && (
          <Eye
            className="absolute right-[18px] top-[50%] size-[20px] -translate-y-[50%] cursor-pointer text-gray-600"
            onClick={handleShowPassword}
          />
        )}
        {type === 'password' && inputType === 'text' && (
          <EyeOff
            className="absolute right-[18px] top-[50%] size-[20px] -translate-y-[50%] cursor-pointer text-gray-600"
            onClick={handleShowPassword}
          />
        )}
      </div>
      <p
        className={cn('max-h-[0px] px-4 text-[12px] opacity-0 transition-all', {
          'max-h-[100px] py-2 text-red-500 opacity-100': error,
        })}
      >
        {error}
      </p>
    </div>
  );
}
