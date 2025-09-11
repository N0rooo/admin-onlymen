import { cn } from '@/app/utils/functions/utils';
import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';
import Link from 'next/link';
import type { ComponentProps } from 'react';
import React from 'react';
type Props = {
  children: React.ReactNode;
  asLink?: boolean;
  href?: string;
} & ComponentProps<'button'> &
  VariantProps<typeof buttonVariants>;

export const buttonVariants = cva(
  'w-fit rounded-[100px] border-2 transition-all  hover:scale-105 disabled:scale-105 disabled:border-gray-400 disabled:bg-gray-400 disabled:transition-transform',
  {
    variants: {
      variant: {
        default: ' border-primary bg-primary text-white hover:brightness-110',
        link: ' border-transparent bg-transparent text-primary hover:opacity-80',
        outline: ' shadow-outline  border-primary bg-transparent text-primary ',
        ghost:
          ' hover:bg-primary-100 border-transparent bg-transparent text-primary',
        primary600:
          ' border-primary-600 bg-primary-600 text-white hover:brightness-110',
        primary800:
          ' border-primary-800 bg-primary-800 text-white hover:brightness-110',
        white: ' border-white text-primary dark:bg-background',
        whiteOutline:
          ' shadow-outline  border-white bg-transparent text-white hover:opacity-80 ',
        disabled: ' border-gray-300 bg-gray-300 text-gray-500',
        destructive:
          ' border-red-500 bg-red-500 text-white hover:brightness-110',
      },
      size: {
        default: ' px-[15px] pb-[6px] pt-[7px] text-lg',
        sm: ' px-[14px] pb-[6px] pt-[7px] text-sm',
        icon: ' p-2',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export default function Button({
  className,
  children,
  variant,
  size,
  asLink,
  href,
  ...props
}: Props) {
  const disabled = props.disabled;

  if (asLink) {
    return (
      <Link
        href={href ?? ''}
        className={cn(buttonVariants({ variant, size }), '', className)}
      >
        {children}
      </Link>
    );
  }
  return (
    <button
      className={cn(buttonVariants({ variant, size }), '', className)}
      disabled={disabled || variant == 'disabled'}
      {...props}
    >
      {children}
    </button>
  );
}
