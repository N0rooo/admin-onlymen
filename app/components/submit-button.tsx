"use client";

import { useFormStatus } from "react-dom";
import { type ComponentProps } from "react";
import Button from "@/app/components/ui/Button";

type Props = ComponentProps<"button"> & {
  pendingText?: string;
  isLoading?: boolean;
};

export function SubmitButton({
  children,
  pendingText = "Chargement...",
  isLoading = true,
  ...props
}: Props) {
  const { pending, action } = useFormStatus();

  const isPending = pending && action === props.formAction && isLoading;

  return (
    <Button
      {...props}
      type="submit"
      aria-disabled={pending}
      disabled={pending && isLoading}
    >
      {isPending ? pendingText : children}
    </Button>
  );
}
