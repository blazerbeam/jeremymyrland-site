# CLAUDE.md

Working context for Claude Code on this project. Read this first.

## Project identity

This repo is **jeremymyrland-site**, the personal site / portfolio for Jeremy Myrland,
a product leader (Principal PM, HR Global Technology at Nike). Live at
**jeremymyrland.com**. It is a static, marketing-style Next.js site: a career story, a
"what I'm building" section, and a writing/blog section. There is no backend and no
database.

The site's own thesis is that Jeremy ships real products without a CS background, so the
repo is intentionally **public** and acts as a proof point that his live site links to.
Keep it clean.

## Tech stack

- Next.js 16 (App Router, Turbopack) + TypeScript
- Tailwind CSS v4 + shadcn/ui components (Radix primitives)
- Deployed on Vercel. DNS via Porkbun.
- Package manager: **pnpm** (not npm). `sharp`'s build script is allow-listed in
  `pnpm-workspace.yaml`, which modern pnpm requires or the build gate fails locally.

## Working norms

### The workflow (direct edit -> PR -> Vercel preview)

This project no longer uses v0. Claude Code edits files directly. The loop:

1. **Branch.** Never commit to `main`. Create a feature branch.
2. **Edit** on the branch.
3. **Commit + push** with a descriptive message.
4. **Open a PR** against `main`. Vercel auto-deploys it as a preview and posts the URL as
   a bot comment within a minute or so.
5. **Share the preview URL** so Jeremy can review live before merge.
6. **Jeremy merges.** Never merge a PR yourself.

> Note: an older context doc said to hand back "ready-to-paste v0 prompts." That is
> retired. Take UI passes directly and let the Vercel preview be the visual review.

### Writing style (applies to site copy and blog posts)

- Conversational but direct. Clear, not corporate.
- Short to medium sentences. Bullets over long paragraphs.
- **No em dashes.** No fluff, jargon, or generic statements.
- Slightly opinionated when appropriate.
- Focus on systems, not features. Real-world execution, ownership, edge cases.
- Reframe the problem before solving it. Call out the real issue.
- Avoid: corporate speak, inspirational language, repetition.
- AI tells to watch for and strip from drafts: "said out loud," "different tool, same
  trap," "the signal was clear," overuse of "completely," reflexive parallel-structure
  kickers. Also the punchy contrast line: "A list of names and emails isn't a roster.
  It's a guest list." and "The first version was a list. The second was a plan." Jeremy
  hates these. Say the plain thing instead.
- Goal: an experienced operator explaining how things work and what to do next.

### Blog / writing section (technical)

- Posts live in `lib/posts.ts` as objects (title, slug, date ISO, readingTime, summary,
  content markdown). No filesystem reads.
- Rendered with react-markdown. H2s serif, italic for real quotes.
- First paragraph of each post is a short summary, set as a larger serif lead. No bold
  "TL;DR." label (removed Dec 2026), no box
  or side stripe). AI-assistance disclosure lives on the
  listing page only, not per post.
- Images go in `public/` and are real artifacts (old slides, screenshots, photos) over
  stock illustrations, captioned in italics.
- Length: target 600-1200 words for most posts; mix lengths deliberately.

## Design system

- Colors live in `app/globals.css`: background `#15171D`, cards `#1F222B`, text
  `#F0EDE6`, accent green `#5C9E6E`
- Serif display for headings, sans-serif for body
- Editorial / magazine feel. Real artifacts carry the visuals: screenshots of live sites
  under a plain address bar (`components/project-card.tsx`), real photos.
- Sections are cards or divided lists with a serif heading. No small uppercase labels
  above headings, no pill tags, no side-stripe borders, no stat-box rows, no scroll
  fade-ins.
- Post and case study pages: 38rem column, 18px body, 1.75 line-height

## Site structure

Home (`app/page.tsx`): wide photo hero with name and intro, Career card (company list
plus one recommendation, links to `/work`), Building (Roost, then campaign site and Lake
Oswego Review story, then fhpto.org and pairwise, then Writing with the 3 newest posts),
Community, Contact, Footer ("Go Blazers. Go Beavs.").

`/work` is the career page: role list (`components/work-section.tsx`), recommendations,
education, contact. Case studies at `/work/[slug]`. Separate pages: `/writing`,
`/writing/[slug]`, and `/resume`.

Case studies are pages at `/work/[slug]` (`app/work/[slug]/page.tsx`), with their content in
`components/case-studies.tsx`. Add a new one to the `caseStudies` list there and link it
from its role in `components/work-section.tsx`. Write each in prose with its own shape: no
bold-label bullet lists, no closing lesson lines. Use the optional `before` and `after`
opening only where the change itself is the story (Onboarding, Roost today); the rest open
on their best moment. Each role on /work can name the system it replaced (`replaced`). Use
real artifacts where possible (`Figure`, or `ScreenPair` for a before/after screenshot).

Nav: left "Jeremy Myrland" (home). Right: Career, Building, Writing, Community, Contact,
Résumé, LinkedIn, GitHub.

More detail in `docs/context.md`.

## What NOT to do (this is a PUBLIC repo)

- **Do not commit private or job-hunt-sensitive material.** No phone number, no
  target job title anywhere on the site, including "Staff PM" or "Director of Product" as
  a self-description (a current employer may read this; removed everywhere in Dec 2026), no personnel specifics
  (hiring/management details), no civic-ambition specifics. The school board campaign is
  public and shown as fact (site, press); what Jeremy would do in office, or any office
  beyond it, stays off the site.
- Private and strategic context (post pipeline, career targets, contacts held in reserve)
  is kept **outside this repo** (in Jeremy's Drive). If any of it needs to live locally,
  put it under `docs/local/`, which is gitignored, never in a tracked file.
- Don't reintroduce v0 workflows or v0 prompts.
- Don't add a backend, database, or auth. This is a static site by design.
- Don't merge your own PRs.
