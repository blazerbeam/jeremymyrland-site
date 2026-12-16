import Link from "next/link";

export const metadata = {
  title: "Page not found | Jeremy Myrland",
};

export default function NotFound() {
  return (
    <main className="min-h-screen pt-32 pb-24 px-6">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-serif text-5xl sm:text-6xl font-semibold tracking-tight text-foreground">
          Nothing here
        </h1>
        <p className="mt-6 max-w-lg text-lg text-muted-foreground leading-relaxed">
          That page doesn&apos;t exist, or it moved when the site was reorganized.
        </p>
        <ul className="mt-8 flex flex-wrap gap-x-6 text-sm font-medium">
          <li>
            <Link href="/" className="inline-block py-2 text-primary hover:text-primary/80 transition-colors">
              Home
            </Link>
          </li>
          <li>
            <Link href="/work" className="inline-block py-2 text-primary hover:text-primary/80 transition-colors">
              Career
            </Link>
          </li>
          <li>
            <Link href="/writing" className="inline-block py-2 text-primary hover:text-primary/80 transition-colors">
              Writing
            </Link>
          </li>
        </ul>
      </div>
    </main>
  );
}
