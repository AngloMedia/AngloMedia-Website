"use client";

import { useMemo, useState } from "react";
import type { Category, Word } from "@/lib/wordlists";

// Searchable word list with a practice mode that hides the meanings
// until the learner taps a word.
export function WordStudy({ words, categories }: { words: Word[]; categories: Category[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "All">("All");
  const [practice, setPractice] = useState(false);
  const [shown, setShown] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return words.filter(
      (w) =>
        (category === "All" || w.category === category) &&
        (!q || w.term.toLowerCase().includes(q) || w.meaning.toLowerCase().includes(q)),
    );
  }, [words, query, category]);

  const toggle = (term: string) =>
    setShown((prev) => {
      const next = new Set(prev);
      if (next.has(term)) next.delete(term);
      else next.add(term);
      return next;
    });

  const setMode = (on: boolean) => {
    setPractice(on);
    setShown(new Set());
  };

  const tabs: (Category | "All")[] = ["All", ...categories];

  return (
    <div>
      <div className="grid gap-4 border-b border-navy/15 pb-6 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <label htmlFor="word-search" className="text-xs uppercase tracking-[0.2em] text-red">
            Search the words
          </label>
          <input
            id="word-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try chip, revenue or crown jewel"
            className="mt-2 w-full border border-navy/25 bg-white px-4 py-3 text-base text-ink focus:border-red focus:outline-none"
          />
        </div>
        <div className="flex gap-2" role="group" aria-label="Study mode">
          <button
            type="button"
            onClick={() => setMode(false)}
            aria-pressed={!practice}
            className={`px-5 py-3 text-sm uppercase tracking-[0.15em] ${
              !practice ? "bg-navy text-white" : "border border-navy/25 text-navy"
            }`}
          >
            Read
          </button>
          <button
            type="button"
            onClick={() => setMode(true)}
            aria-pressed={practice}
            className={`px-5 py-3 text-sm uppercase tracking-[0.15em] ${
              practice ? "bg-red text-white" : "border border-red text-red"
            }`}
          >
            Practice
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
        {tabs.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setCategory(t)}
            aria-pressed={category === t}
            className={`px-4 py-2 text-sm ${
              category === t ? "bg-navy text-white" : "bg-mist text-ink/80 hover:text-red"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {practice && (
        <p className="mt-5 text-ink/75">
          Practice mode: read each word, say what you think it means, then tap the word to check.
        </p>
      )}

      {filtered.length === 0 ? (
        <p className="mt-10 text-lg text-ink/75">No word matches that search.</p>
      ) : (
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {filtered.map((w) => {
            const open = !practice || shown.has(w.term);
            return (
              <li key={w.term} className="border border-navy/15 bg-white p-6">
                <button
                  type="button"
                  onClick={() => practice && toggle(w.term)}
                  aria-expanded={open}
                  className={`w-full text-left ${practice ? "cursor-pointer" : "cursor-default"}`}
                >
                  <span className="text-xs uppercase tracking-[0.2em] text-red">{w.type}</span>
                  <span className="mt-1 block font-serif text-2xl font-semibold text-navy">
                    {w.term}
                  </span>
                </button>
                {open ? (
                  <>
                    <p className="mt-3 text-ink">{w.meaning}</p>
                    <p className="mt-3 border-l-2 border-red pl-4 italic text-ink/75">{w.example}</p>
                  </>
                ) : (
                  <p className="mt-3 text-sm text-ink/60">Tap the word to see its meaning.</p>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
