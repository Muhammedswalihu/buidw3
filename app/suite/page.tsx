import { Section } from "../../components/Section";
import { Card } from "../../components/Cards";
import { Button } from "../../components/Button";
import { Container } from "../../components/Container";
import { Badge } from "../../components/Badge";

export default function SuitePage() {
  return (
    <>
      <div className="border-b border-white/10">
        <Container>
          <div className="py-14">
            <div className="flex flex-wrap gap-2">
              <Badge>Seek + FleetFlow</Badge>
              <Badge>Intent → Execution → Optimisation</Badge>
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
              SeekSense Suite
            </h1>

            <p className="mt-4 max-w-3xl text-lg text-white/70">
              Combine robot-level semantic autonomy (Seek) with fleet-level operations (FleetFlow).
              Start with either module standalone, then upgrade to the full Suite.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/pilots">Run a pilot</Button>
              <Button href="/products/seek" variant="secondary">Seek</Button>
              <Button href="/products/fleetflow" variant="secondary">FleetFlow</Button>
            </div>
          </div>
        </Container>
      </div>

      <Section eyebrow="How it works" title="From human intent to fleet-optimised execution">
        <div className="grid gap-4 md:grid-cols-3">
          <Card title="1) Seek" description="Goal → plan, targets and constraints with auditable evidence." />
          <Card title="2) FleetFlow" description="Assigns the best robot and reduces congestion/idle time during execution." />
          <Card title="3) Evidence" description="Logs outcomes to prove ROI and support rollout decisions." />
        </div>
      </Section>
    </>
  );
}
