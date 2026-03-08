import { ReactNode } from "react";
import { Container } from "./Container";

export function Section({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow?: string;
  children: ReactNode;
}) {
  return (
    <section className="py-16">
      <Container>
        <div className="max-w-3xl">
          {eyebrow ? (
            <div className="text-xs font-medium tracking-widest text-white/60">
              {eyebrow.toUpperCase()}
            </div>
          ) : null}
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            {title}
          </h2>
        </div>
        <div className="mt-8">{children}</div>
      </Container>
    </section>
  );
}
