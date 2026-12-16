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

const sideProjects: Project[] = [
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
];

const latestPosts = getAllPosts().slice(0, 3);

export default function Home() {
  return (
    <main>
      {/* Intro */}
      <section className="pt-32 pb-16 px-6">
        <div className="mx-auto max-w-6xl grid lg:grid-cols-2 gap-10 lg:gap-16 items-end">
          <div>
            <h1 className="font-serif text-5xl sm:text-6xl font-semibold tracking-tight text-foreground">
              Jeremy Myrland
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl">
              Staff PM and Director of Product. 15 years in product: HR
              technology at Nike, platform at Workday, search at Apple, Wayfair,
              and Nike. On nights and weekends I build things for my community
              in Lake Oswego. Here is what&apos;s live.
            </p>
          </div>
          <img
            src="/images/home/jeremy.jpg"
            alt="Jeremy Myrland in downtown Lake Oswego"
            className="w-full aspect-[3/2] object-cover rounded-xl border border-border"
          />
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
            {sideProjects.map((p) => (
              <ProjectCard key={p.domain} project={p} />
            ))}

            {/* Writing */}
            <Link
              href="/writing"
              className="group flex flex-col rounded-xl border border-border bg-card p-6 sm:p-8 transition-colors hover:border-foreground/30"
            >
              <h2 className="font-serif text-3xl font-semibold text-foreground">
                Writing
              </h2>
              <ul className="mt-6 space-y-5 flex-1">
                {latestPosts.map((post) => (
                  <li key={post.slug}>
                    <p className="text-foreground leading-snug">{post.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "long",
                        year: "numeric",
                        timeZone: "UTC",
                      })}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm font-medium text-primary">
                All posts{" "}
                <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">
                  →
                </span>
              </p>
            </Link>
          </div>
        </div>
      </section>

      <CommunitySection />
      <ContactSection />
    </main>
  );
}
