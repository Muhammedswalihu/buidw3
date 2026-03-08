import { Section } from "../../../components/Section";
import { Card } from "../../../components/Cards";
import { Button } from "../../../components/Button";
import { Badge } from "../../../components/Badge";
import { Container } from "../../../components/Container";

export default function SeekPage() {
  return (
    <>
      <div className="border-b border-white/10">
        <Container>
          <div className="py-14">
            <div className="flex flex-wrap gap-2">
              <Badge>All-in-one pack</Badge>
              <Badge>No per-site ML retraining</Badge>
              <Badge>ROS2 / Nav2 integration</Badge>
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
              Seek — the semantic autonomy pack for mobile robots
            </h1>

            <p className="mt-4 max-w-3xl text-lg text-white/70">
              Seek bundles semantic search, semantic memory, and reasoning/planning behind one SDK/API.
              It’s built for navigation-based jobs in real buildings where layouts shift and assets move.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/docs">Read the docs</Button>
              <Button href="/pilots" variant="secondary">Run a Seek pilot</Button>
            </div>
          </div>
        </Container>
      </div>

      <Section eyebrow="Capabilities" title="What Seek includes">
        <div className="grid gap-4 md:grid-cols-2">
          <Card title="Semantic Search" description="Goal text → safe target waypoints for the navigation stack." />
          <Card title="Semantic Memory" description="Remembers what was seen and where, improving repeat missions." />
          <Card title="Reasoned Planning" description="Multi-step strategies when first attempt fails." />
          <Card title="Cross‑robot execution" description="One API; swap adapters across robots/sensors." />
        </div>
      </Section>

      <Section eyebrow="Foundations" title="Research inspirations">
        <div className="grid gap-4 md:grid-cols-2">
          <Card title="VLFM" description="Semantic frontier exploration for training-free navigation.">
            <a href="https://arxiv.org/abs/2312.03275" target="_blank" rel="noreferrer">Paper</a>
          </Card>
          <Card title="OVO‑SLAM" description="Open-vocabulary online semantic memory mapping.">
            <a href="https://arxiv.org/abs/2411.15043" target="_blank" rel="noreferrer">Paper</a>
          </Card>
          <Card title="CausalNav" description="Scene‑graph + retrieval for long-horizon planning.">
            <a href="https://arxiv.org/abs/2601.01872" target="_blank" rel="noreferrer">Paper</a>
          </Card>
          <Card title="EmbodiedRAG" description="Subgraph retrieval for efficient embodied reasoning.">
            <a href="https://arxiv.org/abs/2410.23968" target="_blank" rel="noreferrer">Paper</a>
          </Card>
          <Card title="NavFoM" description="Cross-robot navigation foundation model direction (north star).">
            <a href="https://arxiv.org/abs/2509.12129" target="_blank" rel="noreferrer">Paper</a>
          </Card>
        </div>
      </Section>
    </>
  );
}
