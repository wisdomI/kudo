import { Breadcrumbs } from "@/components/seo/breadcrumbs";

export function PageHeader({
  eyebrow,
  title,
  lede,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  crumbs: { name: string; path: string }[];
}) {
  return (
    <header className="pt-28 pb-12 sm:pt-36 sm:pb-16">
      <Breadcrumbs items={crumbs} />
      <p className="text-xs font-medium tracking-[0.18em] text-muted uppercase">
        {eyebrow}
      </p>
      <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.02] font-medium tracking-[-0.045em] text-balance sm:text-6xl">
        {title}
      </h1>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
        {lede}
      </p>
    </header>
  );
}
