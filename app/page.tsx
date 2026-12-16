import Link from "next/link";
import { ProjectCard, type Project } from "@/components/project-card";
import { CommunitySection } from "@/components/community-section";
import { ContactSection } from "@/components/contact-section";
import { getAllPosts } from "@/lib/posts";

const roost: Project = {
  name: "Roost",
  role: "Founder, 2026",
  href: "https://roost.directory/",
  domain: "roost.directory",
  image: "/images/home/roost.jpg",
  alt: "The Roost home page, with a phone showing the Trusted Help directory",
  stack: ["Live at 7 Lake Oswego schools", "iOS · Android · Web"],
};

const campaign: Project[] = [
  {
    name: "Jeremy for LO School Board",
    role: "Candidate, Position 1, 2027",
    href: "https://jeremyforloschools.com/",
    domain: "jeremyforloschools.com",
    image: "/images/home/campaign.jpg",
    alt: "The campaign site home page",
    stack: ["Static HTML · Vercel"],
  },
  {
    name: "Lake Oswego Review",
    role: "December 2026",
    href: "https://lakeoswegoreview.com/2026/12/09/foundation-vice-president-announces-lake-oswego-school-board-candidacy/",
    domain: "lakeoswegoreview.com",
    image: "/images/home/lake-oswego-review.jpg",
    alt: "Lake Oswego Review headline: Foundation vice president announces Lake Oswego School Board candidacy",
    stack: ["Press"],
  },
];

const sideProjects: Project[] = [
  {
    name: "Forest Hills PTO",
    role: "President, 2026–27",
    href: "https://fhpto.org/",
    domain: "fhpto.org",
    image: "/images/home/fhpto.jpg",
    alt: "The Forest Hills PTO home page",
    stack: ["v0 · Claude Code · Vercel"],
  },
  {
    name: "Pairwise",
    role: "Experiment, paused",
    href: "https://pairwise.one/",
    domain: "pairwise.one",
    image: "/images/home/pairwise.jpg",
    alt: "The Pairwise home page",
    stack: ["Code on GitHub"],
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
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
        </div>
        <div className="relative px-6 pb-12 md:pb-16 -mt-24 md:mt-0">
          <div className="mx-auto max-w-6xl">
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-foreground">
              Jeremy Myrland
            </h1>
            <p className="mt-6 text-lg text-foreground/80 leading-relaxed max-w-lg">
              Staff PM and Director of Product. 15 years in product: HR
              technology at Nike, platform at Workday, search at Apple, Wayfair,
              and Nike. On nights and weekends I build things for my community
              in Lake Oswego. Here is what&apos;s live.
            </p>
          </div>
        </div>
      </section>

      {/* Career */}
      <section id="career" className="px-6 pb-8">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/work"
            className="group block rounded-xl border border-border bg-card p-6 sm:p-10 transition-colors hover:border-foreground/30"
          >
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
                <p className="mt-6 text-sm font-medium text-primary">
                  Full career story and case studies{" "}
                  <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </p>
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
                    <span className="text-sm text-muted-foreground tabular-nums">
                      {c.years}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Link>
        </div>
      </section>

      {/* What I build */}
      <section id="building" className="px-6 py-8">
        <div className="mx-auto max-w-6xl space-y-8">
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
          <Link
            href="/writing"
            className="group block rounded-xl border border-border bg-card p-6 sm:p-10 transition-colors hover:border-foreground/30"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-serif text-3xl font-semibold text-foreground">
                Writing
              </h2>
              <p className="text-sm font-medium text-primary">
                All posts{" "}
                <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">
                  →
                </span>
              </p>
            </div>
            <ul className="mt-6 grid md:grid-cols-3 gap-6 md:gap-10">
              {latestPosts.map((post) => (
                <li key={post.slug} className="border-t border-border pt-4">
                  <p className="font-serif text-lg text-foreground leading-snug">
                    {post.title}
                  </p>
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
          </Link>
        </div>
      </section>

      <CommunitySection />
      <ContactSection />
    </main>
  );
}
