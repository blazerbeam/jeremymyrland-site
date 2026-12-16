import type { Metadata } from "next";
import { CaseStudyProvider } from "@/components/case-study-modal";
import { WorkSection } from "@/components/work-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { EducationSection } from "@/components/education-section";
import { ContactSection } from "@/components/contact-section";

export const metadata: Metadata = {
  title: "Career | Jeremy Myrland",
  description:
    "15 years of product leadership: HR technology at Nike, platform at Workday, search at Apple, Wayfair, and Nike.",
};

export default function WorkPage() {
  return (
    <CaseStudyProvider>
      <main>
        <section className="pt-32 px-6">
          <div className="mx-auto max-w-6xl">
            <h1 className="font-serif text-5xl sm:text-6xl font-semibold tracking-tight text-foreground">
              Career
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl">
              15 years in product. Enterprise HR at Nike. Platform at Workday.
              Consumer search at Apple, Wayfair, and Nike. Early-stage product
              at Jama, Constructor, and Viewpoint. Across all of it, the work is
              finding why a system isn&apos;t working and fixing it there.
            </p>
            <p className="mt-4 text-sm">
              <a href="/resume" className="font-medium text-primary hover:underline">
                Résumé
              </a>
              <span className="mx-3 text-muted-foreground" aria-hidden="true">·</span>
              <a
                href="https://www.linkedin.com/in/jpmyrland/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary hover:underline"
              >
                LinkedIn
              </a>
            </p>
          </div>
        </section>
        <WorkSection />
        <TestimonialsSection />
        <EducationSection />
        <ContactSection />
      </main>
    </CaseStudyProvider>
  );
}
