import Link from "next/link";
import { Container } from "./Container";

const nav = [
  { href: "/products/seek", label: "Seek" },
  { href: "/products/fleetflow", label: "FleetFlow" },
  { href: "/suite", label: "Suite" },
  { href: "/docs", label: "Docs" },
  { href: "/foundations", label: "Foundations" },
  { href: "/pilots", label: "Pilots" },
  { href: "/company", label: "Company" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-graphite/80 backdrop-blur">
      <Container>
        <div className="flex h-14 items-center justify-between">
          <Link href="/" className="no-underline">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-xl border border-white/15 bg-white/5" />
              <span className="text-sm font-semibold tracking-tight">SeekSense AI</span>
            </div>
          </Link>

          <nav className="hidden gap-5 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-white/80 no-underline hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm no-underline hover:bg-white/10"
            >
              Contact
            </Link>
          </div>
        </div>
      </Container>
    </header>
  );
}
