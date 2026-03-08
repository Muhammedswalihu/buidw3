import { Section } from "../../components/Section";

export default function CompanyPage() {
  return (
    <Section eyebrow="Company" title="About SeekSense AI">
      <div className="max-w-3xl text-white/70 space-y-4">
        <p>
          SeekSense AI is building a robot-agnostic semantic autonomy layer (Seek) and a fleet operations module (FleetFlow).
          The goal is faster deployments, higher task success in changing environments, and measurable evidence for rollouts.
        </p>
      </div>
    </Section>
  );
}
