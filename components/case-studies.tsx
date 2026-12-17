// Shared pieces. Each case study keeps its own shape instead of one template.
function Study({
  title,
  subtitle,
  meta,
  before,
  after,
  children,
}: {
  title: string;
  subtitle: string;
  meta: string;
  /**
   * Optional. Only for studies where the change itself is the story: one plain
   * sentence each for the system as it was and as it ended up.
   */
  before?: string;
  after?: string;
  children: React.ReactNode;
}) {
  return (
    <article className="space-y-10">
      <header className="space-y-4">
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-foreground leading-tight text-balance">
          {title}
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed">{subtitle}</p>
        <p className="pt-1 text-sm text-muted-foreground">{meta}</p>
        {before && after && (
        <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-5 pt-6">
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Before</dt>
            <dd className="mt-1 font-serif text-lg text-foreground leading-snug text-pretty">{before}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">After</dt>
            <dd className="mt-1 font-serif text-lg text-foreground leading-snug text-pretty">{after}</dd>
          </div>
        </dl>
        )}
      </header>
      <hr className="border-border" />
      {children}
    </article>
  );
}

function Section({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="space-y-5">
      <h2 className="font-serif text-2xl font-semibold text-foreground text-balance">{heading}</h2>
      {children}
    </section>
  );
}

function Figure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure className="py-2">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="mx-auto w-full max-w-xs rounded-xl border border-border"
      />
      <figcaption className="mt-3 text-sm italic text-muted-foreground text-center">
        {caption}
      </figcaption>
    </figure>
  );
}

function ScreenPair({
  before,
  after,
  caption,
}: {
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  caption: string;
}) {
  return (
    <figure className="py-2 space-y-5">
      <div>
        <p className="mb-2 text-sm font-medium text-muted-foreground">Before</p>
        <img src={before.src} alt={before.alt} loading="lazy" className="w-[211px] max-w-full rounded-lg border border-border" />
      </div>
      <div>
        <p className="mb-2 text-sm font-medium text-muted-foreground">After</p>
        <img src={after.src} alt={after.alt} loading="lazy" className="w-full rounded-lg border border-border" />
      </div>
      <figcaption className="text-sm italic text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

// Redrawn from the onboarding plan's structure. Only facts already public on
// the site: the three paces and which countries are live.
function OnboardingPlanDiagram() {
  const paces = [
    { name: "Aggressive", note: "fastest, most risk", width: "w-full" },
    { name: "Optimized", note: "in between", width: "w-2/3" },
    { name: "Baseline", note: "slowest, least risk", width: "w-1/3" },
  ];
  return (
    <figure className="py-2">
      <div className="grid sm:grid-cols-2 gap-8 border-y border-border py-6">
        <div>
          <p className="font-serif text-lg text-foreground">Three paces in the options memo</p>
          <ul className="mt-4 space-y-4">
            {paces.map((pace) => (
              <li key={pace.name}>
                <p className="text-sm text-foreground">
                  {pace.name}
                  <span className="text-muted-foreground"> · {pace.note}</span>
                </p>
                <div className="mt-1.5 h-2 rounded-full bg-secondary" aria-hidden="true">
                  <div className={`h-2 rounded-full bg-primary/70 ${pace.width}`} />
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-serif text-lg text-foreground">Countries in waves</p>
          <div className="mt-4 flex items-stretch gap-3 text-sm">
            <div className="flex-1 rounded-lg border border-primary/50 p-3">
              <p className="text-muted-foreground">Wave 1 · live</p>
              <p className="mt-1 text-foreground">US, Canada, Mexico</p>
            </div>
            <span className="self-center text-muted-foreground" aria-hidden="true">→</span>
            <div className="flex-1 rounded-lg border border-border p-3">
              <p className="text-muted-foreground">Next</p>
              <p className="mt-1 text-foreground">China and India</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
            Each wave gets its own parallel run and support period.
          </p>
        </div>
      </div>
      <figcaption className="mt-3 text-sm italic text-muted-foreground">
        Redrawn for this page from the plan&apos;s structure, without dates or internal figures.
      </figcaption>
    </figure>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-[18px] text-foreground/90 leading-[1.75]">{children}</p>;
}

export function NikeOnboardingCaseStudy() {
  return (
    <Study
      title="How we cut time to start from 15 days to 3"
      subtitle="Rebuilding Nike's global onboarding while every country kept hiring"
      meta="Nike · 2025–now · Enterprise HR"
      before="Offer to first pay ran through ServiceNow, Workday and manual steps, with a 15-day minimum to start."
      after="One Workday flow from offer to first pay, and 3 days to start in most cases."
    >
      <Section heading="Fifteen days to start">
        <P>
          A new hire&apos;s path from offer to first pay ran through ServiceNow, Workday and
          manual steps. It was different for retail and corporate, and different again in every
          country. The minimum wait to start was 15 days.
        </P>
        <P>
          HR couldn&apos;t stop hiring while we fixed it. Whatever we built had to replace the old
          path one country at a time, with people moving through it the whole way.
        </P>
      </Section>

      <Section heading="How we sequenced it">
        <P>
          We moved onboarding into a single Workday flow from offer to first pay instead of
          patching each system. Working with my global process owner partner and our engineering
          partners, I wrote an options memo with three paces, from aggressive to baseline, each
          with its cost and risk. Leadership chose a pace with the tradeoffs in front of them,
          instead of a date.
        </P>
        <P>
          Countries go in waves, grouped by vendor and complexity. Some require pre-registration
          before a hire can start, so they can&apos;t move the way simpler ones do. Each wave gets
          its own parallel run and support period, so one cutover never puts another country at
          risk. Rolling out new countries is a separate plan from retiring what&apos;s left on
          ServiceNow, so country launches don&apos;t wait on the hardest migration. And each
          country&apos;s exceptions are written down, so what stays manual is known before
          go-live.
        </P>
        <OnboardingPlanDiagram />
      </Section>

      <Section heading="The process owners">
        <P>
          The global process owners were used to product managers who routed tickets. I proposed a
          different arrangement: no engineering work until a request clears triage, and in return
          they bring the impact and the options instead of a field to configure.
        </P>
        <P>
          Each request now becomes one linked engineering epic with the same fields every time:
          summary, value, acceptance criteria and workstream. It&apos;s part of the team&apos;s
          shared practices, so any PM on the team can run it.
        </P>
      </Section>

      <Section heading="Where it stands">
        <P>
          Time to start is 3 days in most cases, live in the US, Canada and Mexico, with China and
          India next. Moving employee documents out of ServiceNow and into Workday along the way
          saved $750K, plus $200K a year.
        </P>
      </Section>
    </Study>
  );
}

export function NikeSearchCaseStudy() {
  return (
    <Study
      title="How a platform team shipped a $50M feature it didn't own"
      subtitle="Moving nike.com search from hand-tuned rules to machine learning"
      meta="Nike · 2016–2020 · Search"
    >
      <Section heading="The week before launch">
        <P>
          Right before Search Preview went live, a VP got cold feet. He thought it was too
          different from what customers were used to. I walked him back through every brand
          conversation we&apos;d already had, showed him how quickly we could change anything
          after launch, and reminded him he&apos;d been in the status meetings all along. We
          launched on schedule with no issues.
        </P>
      </Section>

      <Section heading="Endeca and two camps">
        <P>
          When I joined, nike.com search ran on Endeca: thousands of hand-curated rules, no
          machine learning, and a person behind nearly every result. The company had just decided
          to rebuild it in-house with ML.
        </P>
        <P>
          Brand wanted control over how products were presented, with full-price items up front
          whatever people searched for. Commerce wanted revenue. Those groups had never had to
          agree on search, and merchants didn&apos;t trust rankings they couldn&apos;t see into.
        </P>
      </Section>

      <Section heading="What moved it">
        <P>
          Brand and commerce leadership agreed on shared OKRs before we wrote code, so results
          could be judged against one definition of better. Merchants kept overriding the
          algorithm, so we built tooling that showed the signals and weights behind each result.
          Once they could see why something ranked, their feedback got specific enough to act on.
        </P>
        <P>
          Queries that landed straight on a product page converted nearly 150% better than a
          results page, which pointed to Search Preview. I owned the platform, not the front end,
          and the front-end team was more than a year out. So I got VP support, borrowed
          engineers, and we built it on our own services before they were fully hardened.
        </P>
        <ScreenPair
          before={{
            src: "/images/home/nike-search-preview-before.jpg",
            alt: "Nike.com search box with the query kob and four text suggestions",
          }}
          after={{
            src: "/images/home/nike-search-preview-after.jpg",
            alt: "Nike.com search box with the query oregon stat and a panel of six Oregon State products with photos",
          }}
          caption="Nike.com search before and after Search Preview launched in September 2017: text suggestions, then products as you type."
        />
      </Section>

      <Section heading="$50M in a few months">
        <P>
          Search Preview drove $50M+ in incremental revenue in its first few months, converting at
          6%+ against a 3% baseline. Manual merchandising fell from about 85% of top queries to
          about 5%.
        </P>
      </Section>
    </Study>
  );
}

export function ViewpointCaseStudy() {
  return (
    <Study
      title="Rebuilding trust in the field"
      subtitle="Launching a US construction ERP in Australia and Canada after it was sold too early"
      meta="Viewpoint · 2010–2012 · International expansion"
    >
      <Section heading="The first customer">
        <P>
          I still keep in touch with the CFO of our first Australian customer. When we first met,
          that company had good reason to be wary of me.
        </P>
        <P>
          Viewpoint&apos;s construction ERP was 20 years old and ran payroll, project management
          and equipment tracking for hundreds of US contractors. It had been sold into Australia
          and Canada before it was ready for either market. Buyers signed based on what they were
          told it could do, and for many of them I was the first company representative they had
          met in person.
        </P>
      </Section>

      <Section heading="Going in person">
        <P>
          I visited customers in person, more than once, and sat with CEOs, CFOs and the people
          who would use the product every day. I asked what worried them most and didn&apos;t
          argue for the product.
        </P>
        <P>
          From those visits I listed what had to work for each customer&apos;s first tax season,
          first major project close and first regulatory deadline. Everything else went into a
          backlog with honest timelines. Nobody at the company had launched in these markets, so
          the customers were the ones who could tell me which gaps mattered. I made the same case
          to our product and engineering teams, and when expanding to India came up next, I
          recommended waiting until the product was ready.
        </P>
        <P>
          Our first Australian customer went live, got through their first tax season, and became
          one of our strongest references. The quarter we went live in Australia was the largest
          selling quarter in the company&apos;s history.
        </P>
      </Section>
    </Study>
  );
}

export function WayfairCaseStudy() {
  return (
    <Study
      title="Neural search across 5 markets without breaking anything"
      subtitle="Replacing Wayfair's search engine while the store kept selling"
      meta="Wayfair · 2021–2022 · Search platform"
    >
      <Section heading="When the first tests fell short">
        <P>
          Early tests of the new neural search engine showed relevance wasn&apos;t good enough to
          launch. Working with data science, we broadened nearest-neighbor retrieval in the vector
          search to pull in more candidate products, tuned the ranking model to put the most
          relevant ones first, and A/B tested placements for products that scored lower on
          relevance but were still related.
        </P>
        <P>
          Then we joined clickstream data with search results and re-ranked on what customers
          engaged with. From then on, customer behavior decided which ranking changes shipped.
        </P>
      </Section>

      <Section heading="Measuring it">
        <P>
          I built the A/B testing framework early, before the ranking work needed it. It let us
          make revenue claims we could defend and iterate on ranking models in days.
        </P>
      </Section>

      <Section heading="Sixty people and five markets">
        <P>
          More than 60 people across merchandising, SEO, category management, data science and the
          regional teams had opinions about search results, and real worry about handing control
          to an algorithm.
        </P>
        <P>
          I worked with each international market&apos;s merchandising team before rollout.
          &ldquo;Relevant&rdquo; meant different things in Germany, the UK and the US, and those
          differences went into the model up front. We planned the US launch for things to go
          wrong. They didn&apos;t, so the international rollouts kept the timeline we&apos;d
          promised: $100M+ in incremental global revenue, $65M+ of it in the US, across five
          markets with no major incidents.
        </P>
      </Section>
    </Study>
  );
}

export function JamaCaseStudy() {
  return (
    <Study
      title="Finding the right customer"
      subtitle="How segmentation kept a startup from growing in the wrong direction"
      meta="Jama Software · 2012–2016 · B2B SaaS"
    >
      <Section heading="Saying yes to everyone">
        <P>
          I joined Jama as its first PM when the company had fewer than 40 people. We sold
          requirements management software to anyone who would pay: about 10 large, complex
          customers and 25 to 30 smaller ones. The CEO was still helping close deals, and the
          product was being shaped by whoever was loudest.
        </P>
      </Section>

      <Section heading="What the renewals showed">
        <P>
          The small customers had shorter sales cycles and we were closing them. When I dug into
          renewals and unit economics, they churned, cost almost as much to support as the large
          ones, and pulled the product away from the complex work where we were winning.
        </P>
        <P>
          The large customers in aerospace, defense, medical devices and automotive took longer to
          close. They stayed, and their problems were complex enough that a general tool like Jira
          couldn&apos;t solve them.
        </P>
      </Section>

      <Section heading="Minimum deal sizes">
        <P>
          I made the case for minimum deal sizes with churn, support cost, renewal rate and
          lifetime value by segment. Turning away a customer type you&apos;ve been closing is
          uncomfortable at an early-stage company, so the argument rested on that data.
        </P>
      </Section>

      <Section heading="Automotive and ISO 26262">
        <P>
          Tesla was becoming a major player, and the safety requirements for automotive
          electronics software were intense. ISO 26262 certification kept coming up at contract
          time: competitors had it and we didn&apos;t. I got a quote from TÜV SÜD, the certification
          body, built the business case, and convinced the executive team and board
          to invest.
        </P>
        <P>
          TÜV SÜD had never certified an agile SaaS company, so I worked with them to adapt their
          audit approach to how we built software, then coordinated the internal audit across the
          company. Jama became the first agile SaaS company certified to ISO 26262, and automotive
          pipeline grew 5x in a quarter.
        </P>
        <P>
          In the same stretch I launched a decision-tracking feature with our design and research
          team. It logged 10,000 decisions in its first month, and customers started asking for it
          in other parts of the product.
        </P>
      </Section>
    </Study>
  );
}

export function WorkdayCaseStudy() {
  return (
    <Study
      title="Turning three PMs into a platform team"
      subtitle="Leading platform PMs through Workday's shift from a suite to a platform"
      meta="Workday · 2022–2025 · Platform"
    >
      <Section heading="What I inherited">
        <P>
          I joined Workday to lead the Interoperability team in UI Platform: three PMs, no shared
          direction and no clear identity. Within a year I also took on Delivery, and the group
          grew to nine PMs across the US, Canada and Ireland.
        </P>
        <P>
          Workday was pushing to become a platform, so interoperability mattered more every
          quarter. Most of the team&apos;s work was invisible to customers, and the team
          didn&apos;t have a shared account of why it mattered.
        </P>
      </Section>

      <Section heading="Working sessions and a vision">
        <P>
          I ran working sessions on what the team stood for, how we would operate and what good
          looked like. That gave us shared language for tradeoffs in prioritization.
        </P>
        <P>
          The platform vision, making architectural boundaries invisible to users and easy for
          developers, came from the people doing the work. My part was helping them write it
          down, taking it to VP level, and giving leadership something to champion. Our VP started
          pointing to the team&apos;s documentation as the model for other teams.
        </P>
        <P>
          I also pushed everyone to share what they were learning with the wider organization. One
          PM let a customer champion present messaging she had written, because she knew it would
          land better coming from them.
        </P>
      </Section>

      <Section heading="What the layer carried">
        <P>
          The layer we owned carried payroll partner integrations, a universal header across
          acquired products, and a mobile web view platform other teams built on. WebView Extend
          launched to all customers after an early access program. On the Delivery side we
          consolidated CI into GitHub Actions and cut CI test time in half.
        </P>
      </Section>
    </Study>
  );
}

export function RoostRosterCaseStudy() {
  return (
    <Study
      title="Rebuilding onboarding when the roster went away"
      subtitle="What changed in Roost when our district could only share parent names and emails"
      meta="Roost · October 2026 · Founder"
      before="Onboarding assumed the school would hand over a full roster of families."
      after="Families add themselves from a name and an email, and 27 Palisades parents signed in within 25 minutes."
    >
      <Section heading="The change">
        <P>
          Roost was built on the usual model for school directories. The school gives the PTO a
          roster with parents, kids, grades and teachers, and families show up already put
          together. A parent signs in, checks it, and they&apos;re done.
        </P>
        <P>
          On October 8 the district told PTOs what they could share this year: each parent&apos;s
          first name, last name and email, for parents who hadn&apos;t opted out. No kids, no
          grades, no teachers, and nothing about which adults belong to the same family. It landed
          the week schools wanted to launch. Families would have to add themselves instead of
          confirming what the school sent, so I rebuilt onboarding around that.
        </P>
      </Section>

      <Section heading="What broke, and what I changed">
        <P>
          Parents give different schools different addresses, and some couples share an inbox. My
          first district import matched on email and created 46 duplicate parents. 27 of them got
          an email asking them to add kids their family already had. Roost now checks names before
          it creates anyone, and the duplicates were merged back.
        </P>
        <P>
          After the first invites, about 8% of parents signed in, and I read that as low interest.
          Part of it was sign-in links that expired after an hour. With longer links and a
          reminder, one school got ten sign-ins within a few hours.
        </P>
        <P>
          Then one parent wrote to her PTO that she could add her ninth grader but not her seventh
          grader. Roost showed 15 parents in the same spot had signed in that day, and only 2 had
          added kids. I went through the whole welcome myself as a new parent, starting from the
          email. The first screen after sign-in sent people to the directory instead of to adding
          their kids.
        </P>
        <Figure
          src="/images/home/roost-check-in-kids.jpg"
          alt="Roost check-in on a phone, showing three kids at three schools, each with a grade and one with a teacher picked"
          caption="The kids step of check-in, from Roost's demo school. One family, three schools, grades and teachers in one place."
        />
      </Section>

      <Section heading="An order for PTO volunteers">
        <P>
          My first PTO check-in sorted every family into accurate groups, and volunteers had no
          idea where to start. What schools use now is a short sequence of steps with a status on
          each, ordered to prevent the problems I&apos;d already caused. Find people already in
          Roost before adding anyone. Ask families who might have moved away before sending
          invites. Ask for teachers before the welcome email, so nobody gets two requests.
        </P>
        <P>
          Palisades was the first school to run it start to finish. 513 invites went out, and 27
          parents signed in within 25 minutes, adding their kids and picking teachers as they went.
        </P>
      </Section>

      <Section heading="What it set up">
        <P>
          I&apos;d been planning a free tier where any parent can start a directory for their
          school, no PTO needed. The hard part was always that there&apos;s no roster, so families
          add themselves. The district&apos;s change meant I built that for seven schools this
          fall. Roost now reaches about 2,400 families.{" "}
          <a
            href="/writing/the-district-gave-us-names-and-emails"
            className="font-medium text-primary hover:text-primary/80 transition-colors"
          >
            Read the full post
          </a>
          .
        </P>
      </Section>
    </Study>
  );
}

// Each case study has its own page at /work/[slug] (app/work/[slug]/page.tsx).
export const caseStudies: {
  slug: string;
  title: string;
  description: string;
  Content: () => React.JSX.Element;
}[] = [
  {
    slug: "nike-onboarding",
    title: "How we cut time to start from 15 days to 3",
    description: "Rebuilding Nike's global onboarding while every country kept hiring.",
    Content: NikeOnboardingCaseStudy,
  },
  {
    slug: "roost-roster",
    title: "Rebuilding onboarding when the roster went away",
    description: "What changed in Roost when our district could only share parent names and emails.",
    Content: RoostRosterCaseStudy,
  },
  {
    slug: "workday",
    title: "Turning three PMs into a platform team",
    description: "Leading platform PMs through Workday's shift from a suite to a platform.",
    Content: WorkdayCaseStudy,
  },
  {
    slug: "wayfair",
    title: "Neural search across 5 markets without breaking anything",
    description: "Replacing Wayfair's search engine while the store kept selling.",
    Content: WayfairCaseStudy,
  },
  {
    slug: "nike-search",
    title: "How a platform team shipped a $50M feature it didn't own",
    description: "Moving nike.com search from hand-tuned rules to machine learning.",
    Content: NikeSearchCaseStudy,
  },
  {
    slug: "jama",
    title: "Finding the right customer",
    description: "How segmentation kept a startup from growing in the wrong direction.",
    Content: JamaCaseStudy,
  },
  {
    slug: "viewpoint",
    title: "Rebuilding trust in the field",
    description: "Launching a US construction ERP in Australia and Canada after it was sold too early.",
    Content: ViewpointCaseStudy,
  },
];
