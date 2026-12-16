import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies } from "@/components/case-studies";

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) return {};
  return {
    title: `${study.title} | Jeremy Myrland`,
    description: study.description,
    openGraph: { title: study.title, description: study.description, type: "article" },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = caseStudies.findIndex((c) => c.slug === slug);
  if (index === -1) notFound();
  const { Content } = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <main className="min-h-screen pt-28 pb-24 px-6">
      <div className="mx-auto max-w-[38rem]">
        <Link
          href="/work"
          className="inline-block py-2 mb-6 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
        >
          &larr; Career
        </Link>
        <Content />
        <nav aria-label="Next case study" className="mt-16 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">Next case study</p>
          <Link
            href={`/work/${next.slug}`}
            className="mt-2 inline-block font-serif text-2xl font-semibold text-foreground hover:text-primary transition-colors text-balance"
          >
            {next.title}
          </Link>
        </nav>
      </div>
    </main>
  );
}
