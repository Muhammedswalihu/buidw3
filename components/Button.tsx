import Link from "next/link";
import { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export function Button({ href, children, variant = "primary" }: Props) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition";
  const styles =
    variant === "primary"
      ? "bg-white text-graphite hover:bg-white/90"
      : "border border-white/20 text-white hover:bg-white/5 no-underline";
  return (
    <Link href={href} className={`${base} ${styles} no-underline`}>
      {children}
    </Link>
  );
}
