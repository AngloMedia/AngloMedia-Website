import type { Metadata } from "next";
import Link from "next/link";
import { PostList } from "@/components/PostList";
import { ButtonLink, PageHero } from "@/components/ui";
import { site } from "@/lib/site";
import { getSubstackPosts } from "@/lib/substack";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Articles by K. Barrett Bilali on culture, business, education and life in Morocco, from his Substack.",
};

export default async function BlogPage() {
  const posts = await getSubstackPosts();

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Writing from Morocco"
        intro="Articles by K. Barrett Bilali on culture, business, education and life in Morocco, published on Substack."
      />

      <section className="mx-auto max-w-6xl px-6 py-24">
        {posts.length > 0 ? (
          <PostList posts={posts} />
        ) : (
          <p className="text-lg text-ink/80">
            New articles are on their way. In the meantime, visit the blog on
            Substack.
          </p>
        )}
        <Link
          href="/words"
          className="group mt-16 grid gap-4 bg-navy p-8 text-white md:grid-cols-[1fr_auto] md:items-center md:p-10"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/70">For English learners</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-white">
              Learn the words before you read
            </h2>
            <p className="mt-3 max-w-2xl text-white/85">
              Each article has a word list with simple meanings, real examples and a practice mode.
            </p>
          </div>
          <span className="text-sm font-medium uppercase tracking-[0.2em] text-white group-hover:underline">
            See the word lists →
          </span>
        </Link>
        {site.substack && (
          <div className="mt-16 grid gap-10 border-t border-navy/15 pt-12 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="font-serif text-3xl font-semibold">Get new articles by email</h2>
              <p className="mt-3 text-ink/80">
                Subscribe for free and new posts arrive straight in your inbox.
              </p>
            </div>
            <iframe
              src={`${site.substack.replace(/\/$/, "")}/embed`}
              title="Subscribe to K. Barrett Bilali on Substack"
              loading="lazy"
              className="h-[320px] w-full border border-navy/15 bg-white"
            />
          </div>
        )}
        {site.substack && (
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href={`${site.substack.replace(/\/$/, "")}/subscribe`}>
              Subscribe for free
            </ButtonLink>
            <ButtonLink href={site.substack} variant="outline">
              Read on Substack
            </ButtonLink>
          </div>
        )}
      </section>
    </>
  );
}
