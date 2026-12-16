import Link from "next/link";
import { ProjectCard, type Project } from "@/components/project-card";
import { CommunitySection } from "@/components/community-section";
import { ContactSection } from "@/components/contact-section";
import { testimonials } from "@/components/testimonials-section";
import { getAllPosts } from "@/lib/posts";

const roost: Project = {
  name: "Roost",
  role: "A parent directory for K-12 schools. I founded it in 2026.",
  href: "https://roost.directory/",
  domain: "roost.directory",
  image: "/images/home/roost.jpg",
  alt: "The Roost home page, with a phone showing the Trusted Help directory",
  stack: ["7 schools", "about 2,400 families"],
};

const campaign: Project[] = [
  {
    name: "Jeremy for LO School Board",
    role: "My campaign site",
    href: "https://jeremyforloschools.com/",
    domain: "jeremyforloschools.com",
    image: "/images/home/campaign.jpg",
    alt: "The campaign site home page",
    stack: ["Position 1, election May 2027"],
  },
  {
    name: "Lake Oswego Review",
    role: "Covering my candidacy, December 2026",
    href: "https://lakeoswegoreview.com/2026/12/09/foundation-vice-president-announces-lake-oswego-school-board-candidacy/",
    domain: "lakeoswegoreview.com",
    image: "/images/home/lake-oswego-review.jpg",
    alt: "Lake Oswego Review headline: Foundation vice president announces Lake Oswego School Board candidacy",
    stack: [],
  },
];

const sideProjects: Project[] = [
  {
    name: "Forest Hills PTO",
    role: "Our school's PTO site",
    href: "https://fhpto.org/",
    domain: "fhpto.org",
    image: "/images/home/fhpto.jpg",
    alt: "The Forest Hills PTO home page",
    stack: ["I'm president, 2026–27"],
  },
  {
    name: "Pairwise",
    role: "Group prioritization, two options at a time",
    // The hosted app is paused on purpose, so the card links to the code.
    href: "https://github.com/blazerbeam/pairwise",
    domain: "github.com/blazerbeam/pairwise",
    image: "/images/home/pairwise.jpg",
    alt: "The Pairwise landing page",
    stack: ["Paused", "code on GitHub"],
  },
];

const companies = [
  { name: "Nike", detail: "HR Global Technology", years: "2025–now" },
  { name: "Workday", detail: "Platform", years: "2022–2025" },
  { name: "Wayfair", detail: "Search Platform", years: "2021–2022" },
  { name: "Apple", detail: "Search Experience", years: "2020–2021" },
  { name: "Constructor", detail: "Search startup", years: "2020" },
  { name: "Nike", detail: "Search", years: "2016–2020" },
  { name: "Jama Software", detail: "Product", years: "2012–2016" },
  { name: "Viewpoint", detail: "International Product", years: "2010–2012" },
];

const latestPosts = getAllPosts().slice(0, 3);

export default function Home() {
  return (
    <main>
      {/* Intro */}
      <section className="relative pt-16 md:pt-0 md:min-h-[min(46vw,720px)] flex flex-col md:justify-end overflow-hidden">
        {/* The photo runs full width; a fade into the page background on the
            left keeps the text readable over the dark tree trunk. */}
        <div className="relative md:absolute md:inset-0">
          <img
            src="/images/home/jeremy-wide.jpg"
            alt="Jeremy Myrland outside in Lake Oswego"
            className="w-full h-full aspect-[4/3] md:aspect-auto object-cover object-[70%_20%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-background via-background/40 to-transparent md:from-15% md:via-40% md:to-60%" />
          {/* Keeps the transparent nav legible over the bright leaves. */}
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background/95 via-background/60 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
        </div>
        <div className="relative px-6 pb-12 md:pb-16 -mt-24 md:mt-0">
          <div className="mx-auto max-w-6xl">
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-foreground">
              Jeremy Myrland
            </h1>
            <p className="mt-6 text-lg text-foreground/80 leading-relaxed max-w-md">
              Product leader. 15 years in product: HR technology at Nike,
              platform at Workday, search at Apple, Wayfair, and Nike. On nights
              and weekends I build things for my community in Lake Oswego.
            </p>
            <p className="mt-4 flex gap-6 text-sm font-medium">
              <Link href="/work" className="inline-block py-2 text-primary hover:text-primary/80 transition-colors">
                Career
              </Link>
              <a href="/resume" className="inline-block py-2 text-primary hover:text-primary/80 transition-colors">
                Résumé
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Career */}
      <section id="career" className="px-6 pt-4 pb-8">
        <div className="mx-auto max-w-6xl">
          <div className="border-t border-border pt-10">
            <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
              <div className="lg:col-span-2">
                <h2 className="font-serif text-3xl font-semibold text-foreground">
                  Career
                </h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Most recently, a global onboarding rebuild at Nike that cut
                  time to start from 15 days to 3. Before that, ML search that
                  drove $50M+ at Nike and $100M+ at Wayfair.
                </p>
                <ul className="mt-5 space-y-1 text-sm font-medium">
                  <li>
                    <Link
                      href="/work/nike-onboarding"
                      className="inline-block py-1.5 text-primary hover:text-primary/80 transition-colors"
                    >
                      How we cut time to start from 15 days to 3
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/work"
                      className="inline-block py-1.5 text-primary hover:text-primary/80 transition-colors"
                    >
                      Full career story and all case studies
                    </Link>
                  </li>
                </ul>
                <figure className="mt-10 pt-6 border-t border-border">
                  <blockquote className="font-serif text-lg text-foreground leading-snug">
                    &ldquo;{testimonials[0].quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-3 text-sm text-muted-foreground">
                    {testimonials[0].name}, {testimonials[0].title}
                  </figcaption>
                </figure>
              </div>
              <ul className="lg:col-span-3 divide-y divide-border">
                {companies.map((c) => (
                  <li
                    key={`${c.name}-${c.years}`}
                    className="flex items-baseline justify-between gap-4 py-3"
                  >
                    <span>
                      <span className="font-serif text-xl text-foreground">
                        {c.name}
                      </span>
                      <span className="ml-3 text-sm text-muted-foreground">
                        {c.detail}
                      </span>
                    </span>
                    <span className="shrink-0 whitespace-nowrap text-sm text-muted-foreground tabular-nums">
                      {c.years}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What I build */}
      <section id="building" className="px-6 py-8">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="pt-8">
            <h2 className="font-serif text-3xl font-semibold text-foreground">
              Building
            </h2>
            <p className="mt-3 max-w-2xl text-muted-foreground leading-relaxed">
              What I've built outside my day job, plus my school board campaign.
            </p>
          </div>
          <ProjectCard project={roost} large />
          <div className="grid md:grid-cols-2 gap-8">
            {campaign.map((p) => (
              <ProjectCard key={p.domain} project={p} />
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {sideProjects.map((p) => (
              <ProjectCard key={p.domain} project={p} />
            ))}
          </div>

          {/* Writing */}
          <div className="rounded-xl border border-border bg-card p-6 sm:p-10">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-serif text-3xl font-semibold text-foreground">
                Writing
              </h2>
              <Link
                href="/writing"
                className="group inline-flex items-baseline gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
              >
                All posts
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none">
                  →
                </span>
              </Link>
            </div>
            <ul className="mt-6 grid md:grid-cols-3 gap-6 md:gap-10">
              {latestPosts.map((post) => (
                <li key={post.slug} className="border-t border-border pt-4">
                  <Link
                    href={`/writing/${post.slug}`}
                    className="font-serif text-lg text-foreground leading-snug hover:text-primary transition-colors"
                  >
                    {post.title}
                  </Link>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "long",
                      year: "numeric",
                      timeZone: "UTC",
                    })}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CommunitySection />
      <ContactSection />
    </main>
  );
}
