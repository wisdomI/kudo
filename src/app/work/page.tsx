import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/ui/page-header";
import { ProjectCard } from "@/components/ui/project-card";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Website design concepts",
  description:
    "Design concepts from KUDO for a bakery, a professional practice, and a school. These are studies, not client projects. Client work is published only with permission.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <Container className="pb-24">
      <PageHeader
        eyebrow="Our work"
        title="Concepts, labelled as concepts."
        lede="KUDO is new, and we will not pretend otherwise. These studies show the kind of site we make for a bakery, a practice, and a school. They are not launched websites and they are not client results."
        crumbs={[{ name: "Our work", path: "/work" }]}
      />
      <div className="grid gap-4 md:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </Container>
  );
}
