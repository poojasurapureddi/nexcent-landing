import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
  icon?: ReactNode;
  className?: string;
}

// Single-responsibility CTA button used across every section.
// Content (label/href) is always passed in from data, never hardcoded here.
export default function Button({
  href,
  children,
  variant = "primary",
  icon,
  className = "",
}: ButtonProps) {
  const base =
    variant === "primary" ? "btn-primary" : "btn-outline";
  return (
    <Link href={href} className={`${base} ${className}`}>
      {children}
      {icon}
    </Link>
  );
}
