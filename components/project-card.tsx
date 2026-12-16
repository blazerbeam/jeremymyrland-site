import { cn } from "@/lib/utils";

export type Project = {
  name: string;
  role: string;
  href: string;
  domain: string;
  image: string;
  alt: string;
  stack: string[];
};

// A screenshot of a real, live site in a plain browser frame. The site is the
// visual; the caption underneath stays to one line of facts.
export function ProjectCard({
  project,
  large = false,
}: {
  project: Project;
  large?: boolean;
}) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-xl border border-border bg-card overflow-hidden transition-colors hover:border-foreground/30 focus-visible:outline-2 focus-visible:outline-primary"
    >
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-foreground/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-foreground/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-foreground/15" />
        </span>
        <span className="text-xs text-muted-foreground">{project.domain}</span>
      </div>
      <div className="overflow-hidden">
        <img
          src={project.image}
          alt={project.alt}
          loading="lazy"
          className={cn(
            "w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100",
            large ? "aspect-[16/9]" : "aspect-[16/10]"
          )}
        />
      </div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-5 py-4 border-t border-border">
        <p className="text-foreground">
          <span className="font-semibold">{project.name}</span>
          <span className="ml-2 text-sm text-muted-foreground">
            {project.role}
          </span>
        </p>
        <p className="text-sm text-muted-foreground">
          {project.stack.join(" · ")}
        </p>
      </div>
    </a>
  );
}
