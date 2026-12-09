import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink, Eyebrow, PageHero, Rule } from "@/components/ui";
import { WordStudy } from "@/components/WordStudy";
import { categories, getWordList, wordLists } from "@/lib/wordlists";

export async function generateStaticParams() {
  return wordLists.map((list) => ({ slug: list.slug }));
}

export async function generateMetadata(props: PageProps<"/glossary/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const list = getWordList(slug);
  if (!list) return {};
  return {
    title: `Glossary: ${list.title}`,
    description: list.summary,
  };
}

export default async function GlossaryEntryPage(props: PageProps<"/glossary/[slug]">) {
  const { slug } = await props.params;
  const list = getWordList(slug);
  if (!list) notFound();

  const used = categories.filter((c) => list.words.some((w) => w.category === c));

  return (
    <>
      <PageHero eyebrow="Glossary" title={list.title} intro={list.summary} />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <WordStudy words={list.words} categories={used} />
      </section>

      {list.names.length > 0 && (
        <section className="bg-mist">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <Eyebrow>Who and what</Eyebrow>
            <h2 className="mt-4 font-serif text-4xl font-semibold">Names in the article</h2>
            <Rule />
            <dl className="grid gap-x-12 gap-y-6 md:grid-cols-2">
              {list.names.map((n) => (
                <div key={n.name} className="border-b border-navy/15 pb-5">
                  <dt className="font-serif text-xl font-semibold text-navy">{n.name}</dt>
                  <dd className="mt-1 text-ink/80">{n.about}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      <section className="mx-auto flex max-w-6xl flex-wrap gap-4 px-6 py-16">
        {list.articleUrl ? (
          <ButtonLink href={list.articleUrl}>Read the article</ButtonLink>
        ) : (
          <ButtonLink href="/blog">Read the articles</ButtonLink>
        )}
        <ButtonLink href="/glossary" variant="outline">
          All glossaries
        </ButtonLink>
      </section>
    </>
  );
}
