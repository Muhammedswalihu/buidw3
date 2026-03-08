import { Section } from "../../components/Section";
import { Card } from "../../components/Cards";

export default function DocsPage() {
  return (
    <Section eyebrow="Docs" title="Developer docs (starter)">
      <div className="grid gap-4 md:grid-cols-2">
        <Card title="Quickstart" description="Run the SDKs locally and deploy on Vercel." />
        <Card title="API reference" description="Seek and FleetFlow endpoints." />
        <Card title="ROS2 integration" description="Seek → Nav2 adapter boundary." />
        <Card title="Telemetry adapters" description="FleetFlow ingest from fleet managers/ROS2/logs." />
      </div>

      <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-white/70">
        Next step: swap this page for real docs (MDX/Docusaurus/GitBook) and link it here.
      </div>
    </Section>
  );
}
