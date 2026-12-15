"use client";

import React from "react";
import Link from "next/link";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "whatsapp";
  className?: string;
  children: React.ReactNode;
}

export default function Button({
  href,
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    "btn-union font-bold text-xs sm:text-[13px] uppercase tracking-[0.22em] rounded-none";

  const variants = {
    primary:
      "bg-gradient-to-r from-[#F2552C] to-[#FF8A5C] text-[#132038] px-8 py-4 sm:px-9 sm:py-4 shadow-[0_8px_25px_rgba(242,85,44,0.3)] hover:brightness-105",
    secondary:
      "bg-[#132038] text-[#FF8A5C] border border-[#2E4A7A] px-7 py-3.5 sm:px-8 sm:py-4 hover:border-[#FF8A5C] hover:text-[#FFB08F]",
    outline:
      "bg-transparent text-[#FF8A5C] border border-[#F2552C]/60 px-7 py-3.5 sm:px-8 sm:py-4 hover:border-[#FF8A5C] hover:bg-[#132038]/40",
    whatsapp:
      "bg-gradient-to-r from-[#1E5E3A] via-[#25D366] to-[#1E5E3A] text-white px-7 py-3.5 sm:px-8 sm:py-4 shadow-[0_8px_25px_rgba(37,211,102,0.25)] hover:shadow-[0_12px_32px_rgba(37,211,102,0.4)]",
  };

  const combinedClasses = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
}
