"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface CaseStudyModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export function CaseStudyModal({ isOpen, onClose, children }: CaseStudyModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") {
        onClose();
        return;
      }
      // Keep Tab inside the open panel.
      if (e.key === "Tab" && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && (active === first || active === modalRef.current)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Move focus into the panel on open, and back to whatever opened it on close.
  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    modalRef.current?.focus();
    return () => opener?.focus();
  }, [isOpen]);

  return (
    <>
      {/* Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-in Panel */}
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-hidden={!isOpen}
        // Closed panels stay mounted for the slide animation, so take them
        // out of the tab order and the accessibility tree.
        inert={!isOpen}
        tabIndex={-1}
        className={cn(
          "fixed top-0 right-0 z-50 h-full w-full md:w-[calc(100%-4rem)] lg:w-[calc(100%-8rem)] max-w-4xl",
          "bg-background border-l border-border",
          // Closed panels sit just off-screen, so only an open one casts a shadow.
          isOpen && "shadow-2xl",
          "transform transition-transform duration-500 ease-out motion-reduce:transition-none",
          "overflow-y-auto focus:outline-none",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="sticky top-6 right-6 float-right mr-6 mt-6 p-2 rounded-full bg-secondary hover:bg-secondary/80 text-foreground transition-colors z-10"
          aria-label="Close case study"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Content */}
        <div className="px-6 sm:px-10 lg:px-16 py-12 max-w-[800px] mx-auto">
          {children}
        </div>
      </div>
    </>
  );
}

// One copy of every case study for the whole page. The Work list opens these
// through useOpenCaseStudy, so each case study renders once.
const caseStudies: { id: string; Content: () => React.JSX.Element }[] = [
  { id: "nike-onboarding", Content: NikeOnboardingCaseStudy },
  { id: "nike-search", Content: NikeSearchCaseStudy },
  { id: "viewpoint", Content: ViewpointCaseStudy },
  { id: "wayfair", Content: WayfairCaseStudy },
  { id: "jama", Content: JamaCaseStudy },
  { id: "workday", Content: WorkdayCaseStudy },
  { id: "roost-roster", Content: RoostRosterCaseStudy },
];

const OpenCaseStudyContext = createContext<(id: string | null) => void>(() => {});

export function useOpenCaseStudy() {
  return useContext(OpenCaseStudyContext);
}

export function CaseStudyProvider({ children }: { children: React.ReactNode }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <OpenCaseStudyContext.Provider value={setOpenId}>
      {children}
      {caseStudies.map(({ id, Content }) => (
        <CaseStudyModal
          key={id}
          isOpen={openId === id}
          onClose={() => setOpenId(null)}
        >
          <Content />
        </CaseStudyModal>
      ))}
    </OpenCaseStudyContext.Provider>
  );
}

// Shared pieces so each case study can follow its own story instead of one template.
function Study({
  title,
  subtitle,
  meta,
  children,
}: {
  title: string;
  subtitle: string;
  meta: string;
  children: React.ReactNode;
}) {
  return (
    <article className="max-w-prose mx-auto space-y-10 pb-8">
      <header className="space-y-4">
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground leading-tight text-balance">
          {title}
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed">{subtitle}</p>
        <p className="pt-1 text-sm text-muted-foreground">{meta}</p>
      </header>
      <hr className="border-border" />
      {children}
    </article>
  );
}

function Section({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="font-serif text-xl font-semibold text-foreground">{heading}</h2>
      {children}
    </section>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-foreground leading-[1.8]">{children}</p>;
}

function Points({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-4">
      {items.map((item, i) => (
        <li key={i} className="text-foreground leading-[1.8] pl-4 border-l border-border">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function NikeOnboardingCaseStudy() {
  return (
    <Study
      title="How we cut time to start from 15 days to 3"
      subtitle="Rebuilding Nike's global onboarding while every country kept hiring"
      meta="Nike · 2025–now · Enterprise HR"
    >
      <Section heading="The starting point">
        <P>
          A new hire&apos;s path from offer to first pay ran through ServiceNow, Workday and
          manual steps. It was different for retail and corporate, and different again in every
          country. The minimum wait to start was 15 days.
        </P>
        <P>
          HR couldn&apos;t stop hiring while we fixed it. Whatever we built had to replace the
          old path one country at a time, with people moving through it the whole way.
        </P>
      </Section>

      <Section heading="The decisions that shaped it">
        <Points
          items={[
            <>
              <strong className="font-semibold">One experience, offer to first pay.</strong>{" "}We
              moved onboarding into a single Workday flow instead of patching each system.
            </>,
            <>
              <strong className="font-semibold">Leadership picked a pace, not a date.</strong>{" "}
              Working with my global process owner partner and our engineering partners, I wrote
              an options memo with three
              paces, from aggressive to baseline, each with its cost and risk, so the decision was
              about tradeoffs.
            </>,
            <>
              <strong className="font-semibold">Countries go in waves.</strong>{" "}Waves are grouped
              by vendor and complexity. Some countries require pre-registration before a hire can
              start, so they can&apos;t move the way simpler ones do. Each wave gets its own
              parallel run and support period, so one cutover never puts another country at risk.
            </>,
            <>
              <strong className="font-semibold">New countries and the ServiceNow exit are separate plans.</strong>{" "}
              Combining them would have tied every country launch to the hardest migration.
            </>,
            <>
              <strong className="font-semibold">Exceptions are written down.</strong>{" "}What stays
              manual or non-standard in each country is explicit, so nobody finds out at go-live.
            </>,
          ]}
        />
      </Section>

      <Section heading="Working with the process owners">
        <P>
          The global process owners were used to product managers who routed tickets. I offered a
          different arrangement: no engineering work until a request clears triage, and in return
          they bring the impact and the options, not &ldquo;configure this field.&rdquo;
        </P>
        <P>
          Each request becomes one linked engineering epic with the same fields every time:
          summary, value, acceptance criteria and workstream. It&apos;s written into the
          team&apos;s shared practices, so any PM on the team can run it.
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
          after launch, and reminded him he&apos;d been in the status meetings all along.
        </P>
        <P>
          We launched on schedule with no issues. A few days later the team was on to the next
          thing.
        </P>
      </Section>

      <Section heading="How we got there">
        <P>
          When I joined, nike.com search ran on Endeca: thousands of hand-curated rules, no
          machine learning, and a person behind nearly every result. The company had just decided
          to rebuild it in-house with ML.
        </P>
        <P>
          The harder work was between teams. Brand wanted control over how products were
          presented, with full-price items up front whatever people searched for. Commerce wanted
          revenue. Those groups had never had to agree on search before, and nobody trusted an
          algorithm they couldn&apos;t see into.
        </P>
        <Points
          items={[
            <>
              <strong className="font-semibold">Shared goals before code.</strong>{" "}Brand and
              commerce leadership agreed on shared OKRs first, so every result could be judged
              against the same definition of better.
            </>,
            <>
              <strong className="font-semibold">Tools that showed the reasoning.</strong>{" "}Merchants
              kept overriding the algorithm because they couldn&apos;t see why it ranked what it
              did. We built tooling that showed the signals and weights behind each result. Once
              people could see the logic, they argued with it in specifics, and the rankings got
              better.
            </>,
            <>
              <strong className="font-semibold">Building the feature ourselves.</strong>{" "}Queries
              that landed straight on a product page converted nearly 150% better than a results
              page. I owned the platform, not the front end, and the front-end team was more than a
              year out. So I got VP support, borrowed engineers, and we built Search Preview on our
              own services before they were fully hardened.
            </>,
          ]}
        />
      </Section>

      <Section heading="Results">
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
          that company had every reason not to trust me.
        </P>
        <P>
          Viewpoint&apos;s construction ERP was 20 years old and ran payroll, project management
          and equipment tracking for hundreds of US contractors. It had been sold into Australia
          and Canada before it was ready for either market. Buyers signed based on what they were
          told it could do, and for many of them I was the first company representative they had
          met in person.
        </P>
      </Section>

      <Section heading="What I did">
        <P>
          I went in person, more than once, and sat with CEOs, CFOs and the people who would use
          the product every day. I asked what was keeping them up at night and listened without
          defending the product.
        </P>
        <P>
          Then I listed what had to work for each customer&apos;s first tax season, first major
          project close and first regulatory deadline. Everything else went into a backlog with
          honest timelines. Nobody had launched in these markets before, so nobody could tell me
          which gaps mattered most. I learned it from the customers.
        </P>
        <P>
          I made the same case internally, bringing product and engineering along on why some of
          what felt urgent in the US wasn&apos;t the priority here. When expanding to India came up
          next, I recommended waiting until the product was ready.
        </P>
      </Section>

      <Section heading="What happened">
        <P>
          Our first Australian customer went live, got through their first tax season, and became
          one of our strongest references. The quarter we went live in Australia was the largest
          selling quarter in company history, company-wide.
        </P>
        <P>
          What stayed with me: a realistic promise kept did more for those relationships than any
          roadmap could.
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
          launch. I worked through it with data science. We broadened nearest-neighbor retrieval in
          the vector search to pull in more candidate products, tuned the ranking model to put the
          most relevant ones first, and A/B tested placements for products that scored lower on
          relevance but were still related.
        </P>
        <P>
          Then we joined clickstream data with search results and re-ranked on what customers
          engaged with. A model can look right in an offline review and still miss, so customer
          behavior became the test that counted.
        </P>
      </Section>

      <Section heading="Measurement first">
        <P>
          None of that works without fast, trustworthy measurement, so I built the A/B testing
          framework before we needed it. It let us make revenue claims we could defend and iterate
          on ranking models in days instead of guessing.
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
          differences went into the model instead of a list of edge cases for later. We planned
          the US launch for things to go wrong. They didn&apos;t, so the international rollouts
          kept the timeline we&apos;d promised.
        </P>
      </Section>

      <Section heading="Results">
        <P>
          $100M+ in incremental global revenue, $65M+ of it in the US, across five international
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
          The small customers looked like growth. Sales cycles were shorter and we were closing
          them. When I dug into renewals and unit economics, they churned, cost almost as much to
          support as the large ones, and pulled the product away from the complex work where we
          were winning.
        </P>
        <P>
          The large customers in aerospace, defense, medical devices and automotive took longer to
          close. They stayed, and their problems were complex enough that a general tool like Jira
          couldn&apos;t solve them.
        </P>
      </Section>

      <Section heading="Minimum deal sizes, then automotive">
        <P>
          I made the case for minimum deal sizes with churn, support cost, renewal rate and
          lifetime value by segment. Turning away a customer type you&apos;ve been closing is
          uncomfortable at an early-stage company, so the argument had to rest on data.
        </P>
        <P>
          Then I pointed us at automotive. Tesla was becoming a major player, and the safety
          requirements for automotive electronics software were intense. ISO 26262 certification
          kept coming up at contract time: competitors had it and we didn&apos;t. I got a quote
          from TÜV SÜD, the leading certification body, built the business case, and convinced the
          executive team and board to invest.
        </P>
        <P>
          TÜV SÜD had never certified an agile SaaS company, so I worked with them to adapt their
          audit approach to how we built software, then coordinated the internal audit across the
          company.
        </P>
      </Section>

      <Section heading="What changed">
        <P>
          Jama became the first agile SaaS company certified to ISO 26262, and automotive pipeline
          grew 5x in a quarter. In the same stretch I launched a decision-tracking feature with our
          design and research team. It logged 10,000 decisions in its first month, and customers
          started asking for it in other parts of the product.
        </P>
      </Section>
    </Study>
  );
}

export function WorkdayCaseStudy() {
  return (
    <Study
      title="Building the team before building the product"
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
          Workday was pushing to become a platform, so getting interoperability right mattered
          more every quarter. Platform work is mostly invisible to customers. Without a clear story
          for why it matters, teams drift and engineering stops trusting product.
        </P>
      </Section>

      <Section heading="Three things at once">
        <Points
          items={[
            <>
              <strong className="font-semibold">Identity before strategy.</strong>{" "}I ran sessions
              on what the team stood for, how we would operate and what good looked like. Before
              that, every prioritization call turned political. After it, we had shared language
              for tradeoffs.
            </>,
            <>
              <strong className="font-semibold">A vision written by the team.</strong>{" "}The
              platform vision, making architectural boundaries invisible to users and easy for
              developers, came from the people doing the work. My part was helping them write it
              down, taking it to VP level, and giving leadership something to champion. When our
              VP started pointing to our documentation as the model, a former skeptic became one
              of our strongest advocates.
            </>,
            <>
              <strong className="font-semibold">Coaching on visibility.</strong>{" "}Platform PMs tend
              to stay heads-down. I pushed everyone on the team to share what they were learning
              with the wider organization and build allies. One PM let a customer champion present
              messaging she had written, because she knew it would land better coming from them.
              That was the judgment I wanted across the team.
            </>,
          ]}
        />
      </Section>

      <Section heading="Where it ended up">
        <P>
          The platform layer became a core part of Workday&apos;s ecosystem: payroll partner integrations, a universal header across acquired products, and a mobile web view
          platform other teams built on. WebView Extend launched to all customers after an early
          access program. On the Delivery side we consolidated CI into GitHub Actions, cut CI test
          time in half and reduced pipeline failures. I also set the organization&apos;s first
          GenAI chatbot strategy.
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
        <Points
          items={[
            <>
              <strong className="font-semibold">Matching by email.</strong>{" "}Parents give
              different schools different addresses, and some couples share an inbox. My first
              district import matched on email and created 46 duplicate parents. 27 of them got an
              email asking them to add kids their family already had. Roost now checks names
              before it creates anyone, and the duplicates were merged back.
            </>,
            <>
              <strong className="font-semibold">A number I misread.</strong>{" "}After the first
              invites, about 8% of parents signed in, and I read that as low interest. Part of it
              was sign-in links that expired after an hour. With longer links and a reminder, one
              school got ten sign-ins within a few hours.
            </>,
            <>
              <strong className="font-semibold">A form that opened on the wrong school.</strong>{" "}
              One parent wrote to her PTO that she could add her ninth grader but not her seventh
              grader. Roost showed 15 parents in the same spot had signed in that day, and only 2
              had added kids. I went through the whole welcome myself as a new parent, starting
              from the email, and found the first screen after sign-in sent people to the
              directory instead of to adding their kids.
            </>,
          ]}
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
          fall. Roost now reaches about 2,400 families.
        </P>
        <P>
          <a
            href="/writing/the-district-gave-us-names-and-emails"
            className="font-medium text-primary hover:text-primary/80 transition-colors"
          >
            Read the full post
          </a>
        </P>
      </Section>
    </Study>
  );
}
