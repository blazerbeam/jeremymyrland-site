export function EducationSection() {
  return (
    <section id="education" className="px-6 pb-16">
      <div className="mx-auto max-w-6xl rounded-xl border border-border bg-card p-6 sm:p-10">
        <div className="grid lg:grid-cols-5 gap-6 lg:gap-12">
          <h2 className="lg:col-span-2 font-serif text-3xl font-semibold text-foreground">
            Education
          </h2>
          <div className="lg:col-span-3 max-w-xl">
            <p className="font-serif text-xl text-foreground">
              Oregon State University
            </p>
            <p className="mt-1 text-muted-foreground">
              B.S. Business Administration (Accounting), Minor in Speech
              Communications
            </p>
            <p className="mt-6 pt-6 border-t border-border text-muted-foreground leading-relaxed">
              <span className="text-foreground">Ford Family Scholar.</span> A
              full-ride scholarship from the Ford Family Foundation for Oregon
              students who show resilience, hard work, and potential. Up to 120
              are awarded statewide each year.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
