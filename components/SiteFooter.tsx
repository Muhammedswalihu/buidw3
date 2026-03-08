import Link from "next/link";
import { Container } from "./Container";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 py-10">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-sm font-semibold">SeekSense AI</div>
            <div className="text-sm text-white/60">
              Training-free semantic autonomy + fleet ops for robots.
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-white/70">
            <Link href="/products/seek" className="no-underline hover:text-white">Seek</Link>
            <Link href="/products/fleetflow" className="no-underline hover:text-white">FleetFlow</Link>
            <Link href="/suite" className="no-underline hover:text-white">Suite</Link>
            <Link href="/docs" className="no-underline hover:text-white">Docs</Link>
            <Link href="/pilots" className="no-underline hover:text-white">Pilots</Link>
          </div>
        </div>

        <div className="mt-8 text-xs text-white/40">
          © {new Date().getFullYear()} SeekSense AI. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
