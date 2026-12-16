const roles = [
  {
    name: "Forest Hills PTO",
    role: "Vice President, now President",
    years: "2025–now",
    href: "https://fhpto.org/",
  },
  {
    name: "Lake Oswego Planning Commission",
    role: "Commissioner, and the Commission for Citizen Involvement",
    years: "2026–29",
  },
  {
    name: "American Leadership Forum of Oregon",
    role: "Class 48 Fellow",
    years: "2026–27",
    href: "https://www.alforegon.org/class48",
  },
  {
    name: "Lake Oswego Schools Foundation",
    role: "Secretary, then Procurement Lead, now Vice President",
    years: "2024–now",
  },
  {
    name: "Children's Cancer Association",
    role: "Chemo Pal Mentor",
    years: "",
  },
  {
    name: "Special Olympics Oregon",
    role: "Super Plunger, $10,000+ raised. Unified softball teammate.",
    years: "",
  },
  {
    name: "Habitat for Humanity",
    role: "House builds",
    years: "",
  },
  {
    name: "Young Entrepreneurs Business Week",
    role: "Company Advisor",
    years: "",
  },
];

export function CommunitySection() {
  return (
    <section id="community" className="px-6 py-8">
      <div className="mx-auto max-w-6xl rounded-xl border border-border bg-card p-6 sm:p-10">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <h2 className="font-serif text-3xl font-semibold text-foreground">
              Community
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Most of what I build started as a problem in one of these rooms.
              The PTO directory became Roost. The foundation gala became{" "}
              <a
                href="https://inkind.one/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 transition-colors"
              >
                inkind.one
              </a>
              .
            </p>
            <figure className="mt-8">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/gala-kHYr0mpcYNjCHvMsVjNDLnRBDUULUW.jpeg"
                alt="Jeremy Myrland with Congressman Earl Blumenauer at the annual OMSI Gala"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover object-top rounded-lg"
              />
              <figcaption className="mt-3 text-sm text-muted-foreground italic">
                With Congressman Earl Blumenauer at the OMSI Gala.
              </figcaption>
            </figure>
          </div>
          <ul className="lg:col-span-3 divide-y divide-border">
            {roles.map((r) => (
              <li
                key={r.name}
                className="flex items-baseline justify-between gap-4 py-4"
              >
                <span>
                  <span className="block font-serif text-lg text-foreground">
                    {r.href ? (
                      <a
                        href={r.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-primary transition-colors"
                      >
                        {r.name}
                      </a>
                    ) : (
                      r.name
                    )}
                  </span>
                  <span className="block mt-0.5 text-sm text-muted-foreground">
                    {r.role}
                  </span>
                </span>
                {r.years && (
                  <span className="shrink-0 text-sm text-muted-foreground tabular-nums">
                    {r.years}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
