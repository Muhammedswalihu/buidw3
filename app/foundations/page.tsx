import { Section } from "../../components/Section";
import { Card } from "../../components/Cards";

const items = [
  { title: "VLFM", desc: "Vision‑Language Frontier Maps for zero-shot semantic navigation.", href: "https://arxiv.org/abs/2312.03275" },
  { title: "OVO‑SLAM", desc: "Open-vocabulary online semantic mapping + memory.", href: "https://arxiv.org/abs/2411.15043" },
  { title: "CausalNav", desc: "Scene‑graph + retrieval for long-horizon planning.", href: "https://arxiv.org/abs/2601.01872" },
  { title: "EmbodiedRAG", desc: "Subgraph retrieval for efficient embodied reasoning.", href: "https://arxiv.org/abs/2410.23968" },
  { title: "NavFoM", desc: "Cross-robot navigation foundation model direction.", href: "https://arxiv.org/abs/2509.12129" },
  { title: "DeepFleet", desc: "Fleet-scale coordination & prediction.", href: "https://arxiv.org/abs/2508.08574" },
];

export default function FoundationsPage() {
  return (
    <Section eyebrow="Foundations" title="Research inspirations behind SeekSense">
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((i) => (
          <Card key={i.title} title={i.title} description={i.desc}>
            <a href={i.href} target="_blank" rel="noreferrer">Open</a>
          </Card>
        ))}
      </div>
    </Section>
  );
}
