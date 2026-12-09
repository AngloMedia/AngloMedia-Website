import type { Metadata } from "next";
import Link from "next/link";
import { PostList } from "@/components/PostList";
import { ButtonLink, PageHero } from "@/components/ui";
import { site } from "@/lib/site";
import { getSubstackPosts } from "@/lib/substack";
import { wordLists } from "@/lib/wordlists";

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
        {wordLists.length > 0 && (
          <div className="mt-16 grid gap-8 bg-navy p-8 text-white md:grid-cols-[1fr_1fr] md:p-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/70">For English learners</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-white">
                Glossary: learn the words before you read
              </h2>
              <p className="mt-3 text-white/85">
                Each article has a glossary with simple meanings, real examples and a practice mode.
              </p>
            </div>
            <ul className="grid content-center gap-4">
              {[...wordLists]
                .sort((a, b) => b.date.localeCompare(a.date))
                .map((list) => (
                  <li key={list.slug}>
                    <Link
                      href={`/glossary/${list.slug}`}
                      className="block border-b border-white/25 pb-3 font-serif text-xl text-white hover:underline"
                    >
                      {list.title} →
                    </Link>
                  </li>
                ))}
              <li>
                <Link
                  href="/glossary"
                  className="text-sm font-medium uppercase tracking-[0.2em] text-white/80 hover:text-white hover:underline"
                >
                  All glossaries
                </Link>
              </li>
            </ul>
          </div>
        )}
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
