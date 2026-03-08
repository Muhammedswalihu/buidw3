import Link from "next/link";
import { ReactNode } from "react";

export function Card({
  title,
  description,
  href,
  children,
}: {
  title: string;
  description: string;
  href?: string;
  children?: ReactNode;
}) {
  const inner = (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-sm hover:bg-white/10 transition">
      <div className="text-lg font-semibold">{title}</div>
      <div className="mt-2 text-sm text-white/70">{description}</div>
      {children ? <div className="mt-4">{children}</div> : null}
    </div>
  );

  return href ? (
    <Link href={href} className="no-underline">
      {inner}
    </Link>
  ) : (
    inner
  );
}
