import { cn } from "@/app/utils/functions/utils";
import React from "react";

type Props = {
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLHeadingElement>;

export default function H2({ children, className }: Props) {
  return (
    <h2
      className={cn(
        "text-[30px] sm:text-[38px] leading-[40px] sm:leading-[50px] font-semibold",
        className,
      )}
    >
      {children}
    </h2>
  );
}
