import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { getProject, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import { projectGraph } from "@/lib/schema";
import { enquiryHref } from "@/lib/site";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project" };
  }

  return pageMetadata({
    title: project.name,
    description: `${project.summary} Live site: ${project.preview.url}.`,
    path: `/work/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  return (
    <Container className="pt-28 pb-24 sm:pt-36">
      <Breadcrumbs
        items={[
          { name: "Our work", path: "/work" },
          { name: project.name, path: `/work/${project.slug}` },
        ]}
      />
      <JsonLd data={projectGraph(project)} />
      <Link href="/work" className="text-sm text-muted hover:text-foreground">
        All work
      </Link>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="rounded-md border border-border px-2 py-1 text-[11px] tracking-[0.14em] text-muted uppercase">
          Live site
        </span>
        <span className="text-sm text-muted">{project.industry}</span>
      </div>
      <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.02] font-medium tracking-[-0.045em] sm:text-6xl">
        {project.name}
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
        {project.summary}
      </p>

      <figure className="mt-12">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] bg-band">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 1100px, 100vw"
            className="object-cover object-top"
          />
        </div>
        <figcaption className="mt-3 text-sm text-muted">
          The homepage of {project.preview.url}. {project.preview.headline}{" "}
          {project.preview.sub}
        </figcaption>
      </figure>

      <div className="mt-14 grid gap-12 border-t border-border pt-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="font-display text-2xl tracking-[-0.04em]">The brief</h2>
          <p className="mt-4 text-base leading-relaxed text-muted">{project.description}</p>
          <p className="mt-4 text-base leading-relaxed text-muted">{project.approach}</p>
        </div>
        <div className="lg:col-span-5">
          <h2 className="font-display text-2xl tracking-[-0.04em]">Pages</h2>
          <ul className="mt-4 space-y-2">
            {project.pages.map((page) => (
              <li key={page} className="text-sm text-muted">
                — {page}
              </li>
            ))}
          </ul>
          <h2 className="mt-8 font-display text-2xl tracking-[-0.04em]">
            What was built
          </h2>
          <ul className="mt-4 space-y-2">
            {project.services.map((service) => (
              <li key={service} className="text-sm text-muted">
                — {service}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <aside className="mt-12 rounded-lg border border-border bg-surface p-6">
        <p className="text-sm leading-relaxed text-muted">
          The picture above is the live homepage. Open the site to see the rest
          of it.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          {project.url ? (
            <Button href={project.url} external>
              Visit the website
            </Button>
          ) : null}
          <Button href={enquiryHref({ type: "Business website" })} variant="secondary">
            Start a project like this
          </Button>
        </div>
      </aside>
    </Container>
  );
}
