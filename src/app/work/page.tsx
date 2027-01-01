import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/ui/page-header";
import { ProjectCard } from "@/components/ui/project-card";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Selected websites",
  description:
    "Live websites from KUDO: Eventhub, the Fetuga portfolio, Wisdom Iwunwa’s portfolio, the NorthWave shop, StarrUp, and BuildIt.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <Container className="pb-24">
      <PageHeader
        eyebrow="Our work"
        title="Selected websites."
        lede="Each picture is the homepage of a live site. Open a project for a short note, or go straight to the website."
        crumbs={[{ name: "Our work", path: "/work" }]}
      />
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </Container>
  );
}
