import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { getAllPosts, getPostBySlug, posts as allPosts } from "@/lib/posts";
import { YouTubeFacade } from "@/components/youtube-facade";

export async function generateStaticParams() {
  // Unlisted posts still get a page; they're only left out of lists.
  return allPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };

  const url = `/writing/${post.slug}`;
  const images = post.image ? [{ url: post.image, width: 1280, height: 720 }] : undefined;

  return {
    title: `${post.title} | Jeremy Myrland`,
    description: post.summary,
    ...(post.unlisted ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      url,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.summary,
      images: post.image ? [post.image] : undefined,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // The next listed post, wrapping around; an unlisted post points to the newest.
  const listed = getAllPosts();
  const at = listed.findIndex((p) => p.slug === post.slug);
  const nextPost = listed[(at + 1) % listed.length];

  return (
    <main className="min-h-screen bg-background pt-24 pb-16">
      <article className="mx-auto max-w-[38rem] px-6">
        {/* Back Link */}
        <Link
          href="/writing"
          className="inline-block py-2 mb-6 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
        >
          &larr; All writing
        </Link>

        {/* Post Header */}
        <header className="mb-10">
          <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
                // Post dates are calendar dates; reading them as UTC keeps
                // them from slipping back a day in US time zones.
                timeZone: "UTC",
              })}
            </time>
            <span className="text-border">·</span>
            <span>{post.readingTime}</span>
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-semibold text-foreground leading-tight text-balance">
            {post.title}
          </h1>
        </header>

        {/* Post Content */}
        <div className="prose-custom">
          <ReactMarkdown
            components={{
              h2: ({ children }) => (
                <h2 className="font-serif text-2xl font-semibold text-foreground mt-12 mb-4 text-balance">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="font-serif text-xl font-semibold text-foreground mt-10 mb-3">
                  {children}
                </h3>
              ),
              p: ({ children, node }) => {
                // A paragraph that is exactly [EMBED:videoId] is a video embed
                // marker (react-markdown renders the unlinked brackets as text).
                // Swap it for the click-to-play facade — nothing from YouTube
                // loads until the reader clicks.
                const text = Array.isArray(children)
                  ? children.filter((c) => typeof c === "string").join("")
                  : typeof children === "string"
                    ? children
                    : "";
                const embedMatch = text
                  .trim()
                  .match(/^\[EMBED:([A-Za-z0-9_-]+)\]$/);
                if (embedMatch && post.image) {
                  return (
                    <YouTubeFacade
                      videoId={embedMatch[1]}
                      title={post.embedTitle ?? post.title}
                      poster={post.image}
                    />
                  );
                }

                // An image renders as a <figure>, which can't sit inside a <p>
                // (the invalid nesting broke hydration). Drop the wrapper.
                const hasImage = node?.children?.some(
                  (child) => child.type === "element" && child.tagName === "img"
                );
                if (hasImage) return <>{children}</>;

                // The first paragraph is the post's summary lead, set
                // larger instead of boxed.
                const parent = node?.position?.start;
                const isFirstParagraph = parent?.line === 1;

                if (isFirstParagraph) {
                  return (
                    <p className="font-serif text-xl leading-relaxed text-foreground mb-8">
                      {children}
                    </p>
                  );
                }

                return (
                  <p className="text-[18px] leading-[1.75] text-foreground/85 mb-6">
                    {children}
                  </p>
                );
              },
              strong: ({ children }) => (
                <strong className="font-semibold text-foreground">
                  {children}
                </strong>
              ),
              em: ({ children }) => (
                <em className="italic text-foreground/85">{children}</em>
              ),
              blockquote: ({ children }) => (
                <blockquote className="my-8 pl-6 font-serif text-xl italic leading-relaxed text-foreground/90">
                  {children}
                </blockquote>
              ),
              ul: ({ children }) => (
                <ul className="list-disc list-outside pl-6 mb-6 text-[18px] leading-[1.75] text-foreground/85 space-y-2 md:space-y-4">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal list-outside pl-6 mb-6 text-[18px] leading-[1.75] text-foreground/85 space-y-2 md:space-y-4">
                  {children}
                </ol>
              ),
              li: ({ children }) => <li>{children}</li>,
              a: ({ href, children }) => {
                // Affiliate/referral links get rel="sponsored" for disclosure.
                // "sponsored" preserves the referrer (no noreferrer) so the
                // partner's attribution still works.
                const isSponsored =
                  typeof href === "string" &&
                  href.includes("descript.cello.so");
                return (
                  <a
                    href={href}
                    className="text-primary underline hover:no-underline"
                    target="_blank"
                    rel={isSponsored ? "sponsored noopener" : "noopener noreferrer"}
                  >
                    {children}
                  </a>
                );
              },
              hr: () => <hr className="border-border my-10" />,
              code: ({ children }) => (
                <code className="bg-card px-1.5 py-0.5 rounded text-sm font-mono text-foreground">
                  {children}
                </code>
              ),
              img: ({ src, alt }) => (
                <figure className="my-8 flex flex-col items-center">
                  <div className="w-full border border-border rounded overflow-hidden">
                    <Image
                      src={src || ""}
                      alt={alt || ""}
                      width={800}
                      height={600}
                      className="w-full h-auto"
                    />
                  </div>
                  {alt && (
                    <figcaption className="mt-3 text-sm italic text-muted-foreground text-center">
                      {alt}
                    </figcaption>
                  )}
                </figure>
              ),
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>

        {nextPost && nextPost.slug !== post.slug && (
          <nav aria-label="Next post" className="mt-16 pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">Next post</p>
            <Link
              href={`/writing/${nextPost.slug}`}
              className="mt-2 inline-block font-serif text-2xl font-semibold text-foreground hover:text-primary transition-colors text-balance"
            >
              {nextPost.title}
            </Link>
          </nav>
        )}
      </article>
    </main>
  );
}
