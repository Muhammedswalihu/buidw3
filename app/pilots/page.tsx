import { Section } from "../../components/Section";
import { Card } from "../../components/Cards";
import { Button } from "../../components/Button";

export default function PilotsPage() {
  return (
    <Section eyebrow="Pilots" title="Run a pilot with Seek or FleetFlow">
      <div className="grid gap-4 md:grid-cols-2">
        <Card title="Seek pilot (supervised)" description="Prove task success rate + time-to-find improvements.">
          <ul className="mt-3 list-disc pl-5 text-sm text-white/70 space-y-2">
            <li>Inputs: ROS2 robot/sim, camera, navigation stack</li>
            <li>Metrics: success rate, time-to-find, interventions</li>
            <li>Deliverable: evidence pack + pilot report</li>
          </ul>
        </Card>
        <Card title="FleetFlow pilot (observe-only)" description="Identify congestion hotspots and operational waste from telemetry.">
          <ul className="mt-3 list-disc pl-5 text-sm text-white/70 space-y-2">
            <li>Inputs: fleet telemetry (API/ROS2/logs)</li>
            <li>Metrics: idle ratio, hotspot counts, queue signals</li>
            <li>Deliverable: dashboard + KPI summary</li>
          </ul>
        </Card>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/contact">Request a pilot</Button>
        <Button href="/products/seek" variant="secondary">Seek</Button>
        <Button href="/products/fleetflow" variant="secondary">FleetFlow</Button>
      </div>
    </Section>
  );
}
