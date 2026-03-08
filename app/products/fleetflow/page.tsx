import { Section } from "../../../components/Section";
import { Card } from "../../../components/Cards";
import { Button } from "../../../components/Button";
import { Badge } from "../../../components/Badge";
import { Container } from "../../../components/Container";

export default function FleetFlowPage() {
  return (
    <>
      <div className="border-b border-white/10">
        <Container>
          <div className="py-14">
            <div className="flex flex-wrap gap-2">
              <Badge>Standalone module</Badge>
              <Badge>Observe-only MVP</Badge>
              <Badge>Any fleet telemetry</Badge>
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
              FleetFlow — fleet operations intelligence
            </h1>

            <p className="mt-4 max-w-3xl text-lg text-white/70">
              FleetFlow turns fleet telemetry into actionable insights: congestion hotspots, idle/wait time waste,
              deadlock signals and dispatch optimisation.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/pilots">Run a FleetFlow pilot</Button>
              <Button href="/suite" variant="secondary">See the Suite</Button>
            </div>
          </div>
        </Container>
      </div>

      <Section eyebrow="Foundations" title="Research inspirations">
        <div className="grid gap-4 md:grid-cols-2">
          <Card title="DeepFleet" description="Fleet-scale coordination and prediction for large robot networks.">
            <a href="https://arxiv.org/abs/2508.08574" target="_blank" rel="noreferrer">Paper</a>
          </Card>
          <Card title="Amazon operations signal" description="Public statement about DeepFleet and travel-time improvement.">
            <a href="https://www.aboutamazon.com/news/operations/amazon-million-robots-ai-foundation-model" target="_blank" rel="noreferrer">Article</a>
          </Card>
          <Card title="Open-RMF" description="Reference architecture for heterogeneous fleets and traffic negotiation.">
            <a href="https://openrmf.readthedocs.io/" target="_blank" rel="noreferrer">Docs</a>
          </Card>
        </div>
      </Section>
    </>
  );
}
