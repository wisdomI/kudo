import { Container } from "@/components/layout/container";
import { ProjectCard } from "@/components/ui/project-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/projects";
import Link from "next/link";

export function WorkSection() {
  return (
    <section id="work" className="scroll-mt-24 border-t border-border py-20 sm:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            index="04 — Selected work"
            title="Studies, until the client work is ready to show."
            lede="These are design concepts, not client projects. They show the kind of website we make. Live work will replace them when there is permission to share it."
          />
          <Link
            href="/work"
            className="shrink-0 text-sm font-medium text-accent-text hover:underline"
          >
            All concepts
          </Link>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
