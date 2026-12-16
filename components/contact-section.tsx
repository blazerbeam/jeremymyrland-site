const links = [
  { href: "/resume", label: "Résumé" },
  { href: "https://www.linkedin.com/in/jpmyrland/", label: "LinkedIn", external: true },
  { href: "https://github.com/blazerbeam", label: "GitHub", external: true },
];

export function ContactSection() {
  return (
    <section id="contact" className="px-6 pt-8 pb-24">
      <div className="mx-auto max-w-6xl rounded-xl border border-border bg-card p-6 sm:p-10">
        <div className="grid lg:grid-cols-5 gap-6 lg:gap-12">
          <h2 className="lg:col-span-2 font-serif text-3xl font-semibold text-foreground">
            Get in touch
          </h2>
          <div className="lg:col-span-3">
            <p className="text-muted-foreground leading-relaxed">
              Email is the fastest way to reach me. Based in Lake Oswego,
              Oregon.
            </p>
            <a
              href="mailto:jeremymyrland@gmail.com"
              className="mt-4 inline-block py-1 font-serif text-xl sm:text-2xl text-foreground underline decoration-primary/60 underline-offset-4 hover:decoration-primary transition-colors break-words"
            >
              jeremymyrland@gmail.com
            </a>
            <ul className="mt-4 flex flex-wrap gap-x-6 text-sm font-medium">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-block py-2 text-primary hover:text-primary/80 transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
