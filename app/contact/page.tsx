import { Section } from "../../components/Section";

export default function ContactPage() {
  return (
    <Section eyebrow="Contact" title="Talk to us">
      <div className="max-w-2xl rounded-2xl border border-white/10 bg-white/5 p-6 text-white/80">
        <p className="text-sm text-white/70">
          Replace this with a Typeform/Calendly embed later. For now:
        </p>
        <div className="mt-4 text-sm">
          Email: <a href="mailto:hello@seeksense-ai.com">hello@seeksense-ai.com</a>
        </div>
      </div>
    </Section>
  );
}
