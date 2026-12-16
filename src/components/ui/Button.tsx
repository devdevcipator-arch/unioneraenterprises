"use client";

import React from "react";
import Link from "next/link";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "whatsapp";
  className?: string;
  children: React.ReactNode;
}

/**
 * Kilnhouse-style pill button: mono label, solid iron-oxide primary,
 * ghost outline secondary, and a trailing arrow that nudges on hover.
 */
export default function Button({
  href,
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    "btn-union gap-2.5 font-label text-[11px] sm:text-xs uppercase rounded-full px-6 py-3.5 sm:px-7 sm:py-4";

  const variants = {
    primary:
      "bg-[#9A3F22] text-[#FCF9F3] border border-[#9A3F22] hover:bg-[#7A2F17] hover:border-[#7A2F17]",
    secondary:
      "bg-[#EADFCC] text-[#1F1A16] border border-[#C9B79C] hover:bg-[#FCF9F3] hover:border-[#1F1A16]",
    outline:
      "bg-transparent text-[#1F1A16] border border-[#1F1A16] hover:bg-[#1F1A16] hover:text-[#F6F0E6]",
    whatsapp:
      "bg-[#25D366] text-[#0B2E1A] border border-[#25D366] hover:bg-[#20bd5a] hover:border-[#20bd5a]",
  };

  const combinedClasses = `${baseStyles} ${variants[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {variant !== "whatsapp" && (
        <span aria-hidden="true" className="btn-arrow">
          →
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={combinedClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {content}
    </button>
  );
}
