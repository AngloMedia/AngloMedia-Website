import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink, Eyebrow, PageHero, Rule } from "@/components/ui";
import { wordLists } from "@/lib/wordlists";

export const metadata: Metadata = {
  title: "Glossary",
  description:
    "Learn English with K. Barrett Bilali's articles. Each glossary explains the key words in one article in plain English, with examples and a practice mode.",
};

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const steps = [
  "Read the glossary before the article.",
  "Use Practice mode to test yourself.",
  "Read the article and find each word in context.",
  "Come back and practice again a few days later.",
];

export default function GlossaryPage() {
  const lists = [...wordLists].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PageHero
        eyebrow="Learn English"
        title="Glossaries for English learners"
        intro="Every article comes with a glossary of its key words, explained in simple English with real examples from the text. Read, practice, then read the article."
      />

      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-12 md:grid-cols-[2fr_1fr]">
          <div>
            <Eyebrow>Glossaries</Eyebrow>
            <h2 className="mt-4 font-serif text-4xl font-semibold">Choose an article</h2>
            <Rule />
            <div className="grid gap-6">
              {lists.map((list) => (
                <Link
                  key={list.slug}
                  href={`/glossary/${list.slug}`}
                  className="group block border border-navy/15 bg-mist p-8 transition-colors hover:border-red"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-red">
                    {dateFormat.format(new Date(list.date))} · {list.words.length} words
                  </p>
                  <h3 className="mt-3 font-serif text-3xl font-semibold group-hover:underline">
                    {list.title}
                  </h3>
                  <p className="mt-3 text-ink/80">{list.summary}</p>
                </Link>
              ))}
            </div>
          </div>

          <aside className="bg-navy p-8 text-white md:self-start">
            <p className="text-xs uppercase tracking-[0.2em] text-white/70">How to use a glossary</p>
            <ol className="mt-5 grid gap-4">
              {steps.map((step, i) => (
                <li key={step} className="grid grid-cols-[auto_1fr] gap-3">
                  <span className="font-serif text-2xl text-red">{i + 1}</span>
                  <span className="text-white/90">{step}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>

        <div className="mt-16 flex flex-wrap gap-4 border-t border-navy/15 pt-12">
          <ButtonLink href="/blog">Read the articles</ButtonLink>
          <ButtonLink href="/training" variant="outline">
            English training
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
