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
  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-serif text-3xl font-semibold text-foreground">
          Recommendations
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-xl border border-border bg-card p-6"
            >
              <blockquote className="flex-1 text-foreground leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 pt-4 border-t border-border">
                <p className="text-sm font-medium text-foreground">{t.name}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {t.title}
                  {t.context && <> ({t.context})</>}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
        <a
          href="https://www.linkedin.com/in/jpmyrland/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          More recommendations on LinkedIn
          <span aria-hidden="true" className="text-primary">→</span>
        </a>
      </div>
    </section>
  );
}
