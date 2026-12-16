import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata = {
  title: "Writing | Jeremy Myrland",
  description:
    "Notes on product, platforms, workforce planning, and the systems that connect them.",
};

export default function WritingPage() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen bg-background pt-32 pb-24">
      <div className="mx-auto max-w-3xl px-6">
        <h1 className="font-serif text-5xl sm:text-6xl font-semibold tracking-tight text-foreground">
          Writing
        </h1>
        <p className="mt-6 max-w-lg text-lg text-muted-foreground leading-relaxed">
          Notes on product, platforms, workforce planning, and the systems that
          connect them. Some of this is tied to work I&apos;m doing now. Some is
          lessons from the last 15 years. I use AI to help with structure and
          editing. The thinking is mine.
        </p>

        <ol className="mt-14 border-t border-border">
          {posts.map((post) => (
            <li key={post.slug} className="border-b border-border py-8">
              <p className="text-sm text-muted-foreground">
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    timeZone: "UTC",
                  })}
                </time>
                <span aria-hidden="true"> · </span>
                {post.readingTime}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-foreground text-balance">
                <Link
                  href={`/writing/${post.slug}`}
                  className="hover:text-primary transition-colors"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-3 max-w-lg text-muted-foreground leading-relaxed">
                {post.summary}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
