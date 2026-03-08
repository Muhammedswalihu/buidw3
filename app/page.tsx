import { Container } from "../components/Container";
import { Button } from "../components/Button";
import { Badge } from "../components/Badge";
import { Section } from "../components/Section";
import { Card } from "../components/Cards";

export default function HomePage() {
  return (
    <>
      <div className="border-b border-white/10">
        <Container>
          <div className="py-16 sm:py-20">
            <div className="flex flex-wrap gap-2">
              <Badge>Seek: Search + Memory + Reasoning</Badge>
              <Badge>FleetFlow: Fleet ops dashboard</Badge>
              <Badge>ROS2-ready</Badge>
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl">
              Semantic autonomy for robots — and fleet operations that scale.
            </h1>

            <p className="mt-5 max-w-2xl text-lg text-white/70">
              SeekSense is a platform with two modules:
              <span className="text-white"> Seek</span> turns natural language into safe task execution in changing environments,
              and <span className="text-white">FleetFlow</span> improves throughput by reducing congestion, idle time and deadlocks.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/products/seek">Explore Seek</Button>
              <Button href="/products/fleetflow" variant="secondary">Explore FleetFlow</Button>
              <Button href="/pilots" variant="secondary">Run a pilot</Button>
            </div>
          </div>
        </Container>
      </div>

      <Section eyebrow="Products" title="Two modules. One platform.">
        <div className="grid gap-4 md:grid-cols-2">
          <Card
            title="Seek (All‑in‑one autonomy pack)"
            description="Language → search → memory → reasoning → execution. Integrate once via an SDK/API and deploy across robot platforms."
            href="/products/seek"
          />
          <Card
            title="FleetFlow (Fleet operations)"
            description="Observe-only dashboard for congestion hotspots, idle time, deadlock signals and dispatch insights for any fleet telemetry."
            href="/products/fleetflow"
          />
        </div>
      </Section>

      <Section eyebrow="Suite" title="From human intent to fleet‑optimised execution">
        <div className="grid gap-4 md:grid-cols-3">
          <Card title="1) Seek" description="Understands the goal and produces a safe, auditable plan (targets + constraints)." />
          <Card title="2) FleetFlow" description="Assigns the best robot and optimises traffic/throughput across the fleet." />
          <Card title="3) Evidence" description="Logs outcomes so teams can justify rollouts with measurable proof." />
        </div>

        <div className="mt-8">
          <Button href="/suite" variant="secondary">See the Suite</Button>
        </div>
      </Section>
    </>
  );
}
