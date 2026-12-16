export const testimonials = [
  {
    quote:
      "Jeremy led the organization's largest investment in upgrading our global search platform. This upgrade generated over $100M in incremental revenue.",
    name: "Stephen Jacobs",
    title: "Senior Director of Product Management, The Knot Worldwide",
  },
  {
    quote:
      "Jeremy is laser-focused on providing significant value with the right level of development — no more and no less. He is relentless in his pursuit of the right mix of product features and technology.",
    name: "Patti Cousins",
    title: "Product Manager",
    context: "Nike colleague, 3 years partnering on search and digital merchandising",
  },
  {
    quote:
      "Jeremy knows no fear and is willing to make the tough calls that so many product managers evade. This is why development teams love him.",
    name: "Eva Miller",
    title: "UX Researcher, Brainola",
  },
];

export function TestimonialsSection() {
  // Patti leads here; Stephen's quote already appears on the home page.
  const [featured, ...rest] = [testimonials[1], testimonials[0], testimonials[2]];
  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-6xl border-t border-border pt-10">
        <h2 className="font-serif text-3xl font-semibold text-foreground">
          Recommendations
        </h2>
        <figure className="mt-8 max-w-3xl">
          <blockquote className="font-serif text-2xl sm:text-3xl text-foreground leading-snug text-balance">
            &ldquo;{featured.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-4 text-muted-foreground">
            {featured.name}, {featured.title}
            {featured.context && <> ({featured.context})</>}
          </figcaption>
        </figure>
        <div className="mt-12 grid gap-10 md:grid-cols-2 max-w-4xl">
          {rest.map((t) => (
            <figure key={t.name}>
              <blockquote className="text-foreground leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-sm text-muted-foreground">
                {t.name}, {t.title}
              </figcaption>
            </figure>
          ))}
        </div>
        <a
          href="https://www.linkedin.com/in/jpmyrland/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block py-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
        >
          More recommendations on LinkedIn
        </a>
      </div>
    </section>
  );
}
