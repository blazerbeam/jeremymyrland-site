import Link from "next/link";

type Role = {
  company: string;
  title: string;
  dates: string;
  summary: string;
  /** What the role replaced, as [from, to]. Shown under the dates. */
  replaced?: [string, string];
  outcomes?: string[];
  caseStudy?: { slug: string; label: string };
};

const roles: Role[] = [
  {
    company: "Nike",
    title: "Principal PM, HR Global Technology",
    replaced: ["ServiceNow and manual steps", "one Workday flow"],
    dates: "2025–now",
    summary:
      "Product strategy for the HR platform behind 75,000+ employees across retail, corporate, distribution and manufacturing, with Workday as the system of record.",
    outcomes: [
      "Leading a global onboarding rebuild that replaces ServiceNow, Workday and manual steps with one Workday experience from offer to first pay. Time to start went from a 15-day minimum to 3 days in most cases. Live in the US, Canada and Mexico, with China and India next.",
      "Moved employee document management from ServiceNow into Workday: $750K saved plus $200K a year. Employees self-serve most documents instead of filing tickets.",
      "Built a personal AI chief-of-staff agent that keeps PRDs current, writes my Jira tickets, maps cross-team dependencies, and drafts monthly and quarterly updates. Saves 5+ hours a week.",
    ],
    caseStudy: { slug: "nike-onboarding", label: "How we cut time to start from 15 days to 3" },
  },
  {
    company: "Roost",
    title: "Founder, nights and weekends",
    replaced: ["School-supplied rosters", "families adding themselves"],
    dates: "2026–now",
    summary:
      "A parent directory that replaces DirectorySpot. Built solo, from the data model to the iOS and Android apps.",
    outcomes: [
      "Live at 7 Lake Oswego schools, K-12, and the district education foundation. About 2,400 families.",
      "Magic-link sign-in, and privacy each family controls, enforced in the database.",
      "Rebuilt the permissions model with the product live. Directory reads went from about 5.5 seconds to 0.7.",
    ],
    caseStudy: { slug: "roost-roster", label: "Rebuilding onboarding when the roster went away" },
  },
  {
    company: "Workday",
    title: "Manager, Platform Product Management",
    replaced: ["No shared direction", "one platform vision"],
    dates: "2022–2025",
    summary:
      "Led 9 PMs across the US, Canada and Ireland on the platform layer that connects Workday's products and partners.",
    outcomes: [
      "Owned the platform layer behind payroll partner integrations, a universal header for acquired products, and a mobile web view platform.",
      "Grew the group from 3 PMs to 9 and gave it a shared vision and operating model.",
      "Consolidated CI into GitHub Actions and cut CI test time in half.",
    ],
    caseStudy: { slug: "workday", label: "Turning three PMs into a platform team" },
  },
  {
    company: "Wayfair",
    title: "Associate Director, Search Platform",
    replaced: ["A legacy search engine", "neural search"],
    dates: "2021–2022",
    summary: "Replaced a legacy search engine with neural search across 5 international markets.",
    outcomes: [
      "$100M+ in incremental global revenue, $65M+ of it in the US, with no major incidents.",
      "When early tests fell short on relevance, broadened nearest-neighbor retrieval, tuned ranking, and re-ranked on clickstream data.",
    ],
    caseStudy: { slug: "wayfair", label: "Neural search across 5 markets without breaking anything" },
  },
  {
    company: "Apple",
    title: "Senior PM, Search Experience",
    replaced: ["Separate search experiences", "one federated strategy"],
    dates: "2020–2021",
    summary:
      "Set one search strategy across Apple.com, the Apple Store app, Help and Siri for the first time.",
    outcomes: [
      "A 3-year federated search roadmap with buy-in across product, ML and marketing.",
      "Predictive, context-aware results with the ML team, using collaborative filtering and relevance models.",
    ],
  },
  {
    company: "Constructor",
    title: "Group Product Manager",
    replaced: ["Months of customer onboarding", "days"],
    dates: "2020",
    summary: "Early employee at a search startup, focused on growth and getting customers live fast.",
    outcomes: [
      "Built a pre-sales tool that let prospects compare their own search against Constructor's. Trial engagement doubled.",
      "Customer onboarding went from months to days. Helped land Sephora and Target Australia.",
    ],
  },
  {
    company: "Nike",
    title: "Senior PM, Search",
    replaced: ["Endeca rules", "ML ranking"],
    dates: "2016–2020",
    summary: "Moved Nike.com search from legacy Endeca to an ML-driven platform.",
    outcomes: [
      "Search Preview drove $50M+ in incremental revenue in its first few months, at 6%+ conversion against a 3% baseline.",
      "Manual merchandising fell from about 85% of top queries to about 5%, helped by tooling that showed merchants why the algorithm ranked what it did.",
    ],
    caseStudy: { slug: "nike-search", label: "How a platform team shipped a $50M feature it didn't own" },
  },
];

// Earlier roles stay to one line each.
const earlyRoles: Role[] = [
  {
    company: "Jama Software",
    title: "Product Manager",
    dates: "2012–2016",
    summary: "First PM. First agile SaaS company certified to ISO 26262 for automotive.",
    caseStudy: { slug: "jama", label: "Finding the right customer" },
  },
  {
    company: "Viewpoint",
    title: "International Product Manager",
    dates: "2010–2012",
    summary: "Launched a US construction ERP in Australia and Canada, and recommended against India until the product was ready.",
    caseStudy: { slug: "viewpoint", label: "Rebuilding trust in the field" },
  },
];

function CaseStudyLink({ caseStudy }: { caseStudy: NonNullable<Role["caseStudy"]> }) {
  return (
    <Link
      href={`/work/${caseStudy.slug}`}
      className="group mt-4 inline-block py-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
    >
      {caseStudy.label}
      <span aria-hidden="true" className="ml-2 inline-block transition-transform group-hover:translate-x-1 motion-reduce:transition-none">
        →
      </span>
    </Link>
  );
}

export function WorkSection() {
  return (
    <section id="work" className="px-6 pt-12 pb-16">
      <div className="mx-auto max-w-6xl">
        <ol className="border-t border-border">
          {roles.map((role) => (
            <li
              key={`${role.company}-${role.dates}`}
              className="grid lg:grid-cols-5 gap-3 lg:gap-12 py-10 border-b border-border"
            >
              <div className="lg:col-span-2">
                <h2 className="font-serif text-2xl font-semibold text-foreground">
                  {role.company}
                </h2>
                <p className="mt-1 text-muted-foreground">{role.title}</p>
                <p className="mt-1 text-sm text-muted-foreground tabular-nums">
                  {role.dates}
                </p>
                {role.replaced && (
                  <p className="mt-4 text-sm text-foreground/85 text-pretty">
                    {role.replaced[0]}{" "}
                    <span className="text-primary" aria-hidden="true">→</span>
                    <span className="sr-only">replaced by</span>{" "}
                    {role.replaced[1]}
                  </p>
                )}
              </div>
              <div className="lg:col-span-3 max-w-xl">
                <p className="text-foreground leading-relaxed">{role.summary}</p>
                {role.outcomes && (
                  <ul className="mt-4 space-y-3 text-muted-foreground leading-relaxed">
                    {role.outcomes.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                )}
                {role.caseStudy && <CaseStudyLink caseStudy={role.caseStudy} />}
              </div>
            </li>
          ))}
        </ol>

        <h2 className="mt-14 font-serif text-2xl font-semibold text-foreground">
          Earlier
        </h2>
        <ul className="mt-4 border-t border-border">
          {earlyRoles.map((role) => (
            <li
              key={role.company}
              className="grid lg:grid-cols-5 gap-2 lg:gap-12 py-6 border-b border-border"
            >
              <p className="lg:col-span-2">
                <span className="font-serif text-lg text-foreground">{role.company}</span>
                <span className="block text-sm text-muted-foreground">
                  {role.title}, {role.dates}
                </span>
              </p>
              <div className="lg:col-span-3 max-w-xl">
                <p className="text-muted-foreground leading-relaxed">{role.summary}</p>
                {role.caseStudy && <CaseStudyLink caseStudy={role.caseStudy} />}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
