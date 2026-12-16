# Project context: jeremymyrland-site

Operational context for the site, migrated out of Notion (Session 11 context doc, May 17,
2026) and sanitized for a public repo.

> **Public repo.** This file holds only context that is already public (on the live site
> or LinkedIn) or harmless. Private and strategic material (career targets, unpublished
> post pipeline, personnel details, contacts in reserve, civic ambitions, personal PII)
> is intentionally **not** in this repo. It lives in Jeremy's Drive, or locally under the
> gitignored `docs/local/`.

## Who Jeremy is

Product leader, 15+ years. Through-line: orchestration, making fragmented systems, teams,
and workflows function together. Currently Principal PM, HR Global Technology at Nike
(Jan 2025 to present). Based in Lake Oswego, OR (Portland metro).

## The site

- Live at jeremymyrland.com
- Repo: `blazerbeam/jeremymyrland-site` (public)
- Stack: Next.js + TypeScript + Tailwind, hosted on Vercel, DNS via Porkbun

### Home page sections (in order)

1. Hero: wide photo, name, one-paragraph intro, Career and Résumé links
2. Career card: two-line highlight, company list, one recommendation (links to `/work`)
3. Building: Roost (large), campaign site + Lake Oswego Review story, fhpto.org + pairwise,
   then Writing (the 3 newest posts from `lib/posts.ts`)
4. Community (list of roles plus the OMSI gala photo)
5. Contact (email address, résumé, LinkedIn, GitHub)
6. Footer ("Go Blazers. Go Beavs.")

Separate pages: `/work` (career, recommendations, education), `/work/[slug]` (case studies), `/writing`,
`/writing/[slug]`, `/resume`.

pairwise's hosted app is paused on purpose (its database is paused to stay on the free
plan). The card links to the GitHub repo and says so. Don't link to pairwise.one as live.

### Design system

- Background `#15171D`, cards `#1F222B`, text `#F0EDE6`, accent green `#5C9E6E` (see `app/globals.css`)
- Serif display headings, sans-serif body, editorial feel
- Post and case study pages: 38rem column, 18px body, 1.75 line-height

## Writing section

Content lives in `lib/posts.ts` as objects (title, slug, date, readingTime, summary,
content markdown), rendered with react-markdown. First paragraph is a short summary lead, with no "TL;DR." label.
AI-assistance disclosure on the listing page only.

### Published posts

| Date | Title | Slug | Read |
| --- | --- | --- | --- |
| 2026-04-20 | Know what you have | `know-what-you-have` | 8 min |
| 2026-05-04 | Shit funnel or shit umbrella | `funnel-or-umbrella` | 5 min |

(A third post, "The wall that killed Array," also exists in the routes.)

Writing conventions: H2s serif, italic for real quotes, no em dashes, target 600-1200
words, mix lengths deliberately, real artifact images over stock.

## Career summary (public, as reflected on the site)

- **Nike** — Principal PM, HR Global Technology (Jan 2025 to present). 75K+ employees.
  Case study: "One System From Offer to First Pay" (global onboarding, 15 to 3 days).
- **Workday** — Manager, Platform Product Management (Jun 2022 to Jan 2025). Case study:
  "Building the Team Before Building the Product."
- **Wayfair** — Associate Director, Search Platform (Apr 2021 to Jun 2022). Neural search,
  $100M+. Case study: "Neural Search at Scale."
- **Apple** — Senior PM, Search (Jun 2020 to Apr 2021). Federated search, 3-year roadmap.
- **Constructor** — Group PM (Jan 2020 to Jun 2020). Early employee at a search startup.
- **Nike** — Senior PM, Search (Jun 2016 to Jan 2020). $50M Search Preview. Case study:
  "Nike Search Preview."
- **Jama** — PM (Oct 2012 to Jun 2016). First PM, ISO 26262 automotive. Case study:
  "Finding the Right Customer."
- **Viewpoint** — International PM (Apr 2010 to Oct 2012). Australia + Canada. Case study:
  "Rebuilding Trust in the Field."

## Side projects (home page "Building" section)

- **bethere.community**: volunteer matching for school PTOs. First thing Jeremy shipped.
- **inkind.one**: nonprofit gala auction procurement app. Also uses Supabase.
- **fhpto.org**: Forest Hills Elementary PTO site. Beta, in active use. Built in ~8 hours
  as PTO President. Mobile-first, organized around what a busy parent needs in 30
  seconds.

Stack for all three: Next.js, TypeScript, Vercel, Claude AI.

## Community & civic (public)

American Leadership Forum (ALF) Oregon Chapter Fellow, Class of 2026-27. Lake Oswego
Schools Foundation board. Forest Hills PTO (President, 2026-27). Children's Cancer
Association, Special Olympics Oregon, Habitat for Humanity, Young Entrepreneurs Business
Week. Big Blazers and OSU fan (footer only).

## Education

Oregon State University, B.S. Business Administration (Accounting), Minor in Speech
Communications. Ford Family Scholar (full-ride).

## Recommendations shown on the site

- Stephen Jacobs (Sr Director of PM, The Knot Worldwide)
- Patti Cousins (PM, Nike)
- Eva Miller (UX Researcher, Brainola)
