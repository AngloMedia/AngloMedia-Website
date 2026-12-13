import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui";

// Timeline page that accompanies K. Barrett Bilali's zellige article.
// Lives at anglomedia.ma/glossary/heritage-disputes
// Colours are taken from Moroccan zellige: cobalt, emerald, saffron, terracotta on ivory.

export const metadata: Metadata = {
  title: "A decade of heritage disputes",
  description:
    "From couscous to zellige: a timeline of the heritage quarrels between Morocco and Algeria, by K. Barrett Bilali.",
};

const z = {
  cobalt: "#1f4e9c",
  emerald: "#0f7b5f",
  saffron: "#d9a032",
  terracotta: "#b5432b",
  ivory: "#f8f2e4",
  ink: "#1c2233",
};

const tileColours = [z.cobalt, z.emerald, z.terracotta, z.saffron];

const quartzRai =
  "https://qz.com/africa/784322/theres-a-brewing-debate-over-who-owns-rai-music-the-blues-of-the-sahara";
const quartzMosque =
  "https://qz.com/africa/759993/algeria-is-still-building-africas-largest-mosque-but-a-budget-crisis-is-holding-it-up";

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold underline decoration-2 underline-offset-4"
      style={{ color: z.cobalt, textDecorationColor: z.saffron }}
    >
      {children}
    </a>
  );
}

type Entry = { date: string; text: ReactNode };

const entries: Entry[] = [
  {
    date: "2016",
    text: "Algeria asked UNESCO, on its own, to register couscous as Algerian heritage.",
  },
  {
    date: "2016",
    text: (
      <>
        Algeria filed rai, the music of the borderlands around Oujda and Oran, with UNESCO as Algerian folk music.
        Morocco, home of the International Rai Festival in Oujda, said it would file a bid of its own but never did.{" "}
        <Ext href={quartzRai}>Read K. Barrett Bilali on who owns rai, for Quartz Africa.</Ext>
      </>
    ),
  },
  {
    date: "2016",
    text: (
      <>
        Algeria was building the Great Mosque of Algiers, with a minaret meant to rise above the Hassan II Mosque in
        Casablanca, even as falling oil and gas revenue held up the work.{" "}
        <Ext href={quartzMosque}>Read K. Barrett Bilali on the Algiers minaret, for Quartz Africa.</Ext>
      </>
    ),
  },
  {
    date: "Late 2018",
    text: "Algerian Prime Minister Ahmed Ouyahia accused Morocco of trying to monopolize couscous. Mustapha El Khalfi, then the Moroccan government spokesman, answered that couscous is Moroccan.",
  },
  {
    date: "December 2020",
    text: "The quarrel ended in a rare joint file. UNESCO inscribed couscous under Algeria, Mauritania, Morocco and Tunisia.",
  },
  {
    date: "September 2022",
    text: "Adidas released jerseys for Algeria's national team with a mosaic pattern. Morocco's Culture Ministry called it cultural appropriation of zellige, and its lawyer, Mourad Elajouti, sent Adidas a legal warning. In October, Adidas said the design was inspired by the zellige pattern and called the dispute resolved.",
  },
  {
    date: "Dec. 1, 2022",
    text: "UNESCO inscribed rai as a popular folk song of Algeria.",
  },
  {
    date: "Feb. 25, 2024",
    text: "Algeria inaugurated the Great Mosque of Algiers. Its 265-meter minaret, the tallest in the world, overtook the 200-meter minaret of the Hassan II Mosque in Casablanca.",
  },
  {
    date: "April 2024",
    text: "Algeria announced a UNESCO file on zellige. Within weeks, Morocco said it would nominate the zellige of Fez and Tetouan.",
  },
  {
    date: "May 2024",
    text: "Morocco lodged a formal complaint at UNESCO accusing Algeria of cultural appropriation of its heritage.",
  },
  {
    date: "December 2024",
    text: "Algeria's file on the festive women's dress of eastern Algeria included an image of the Fassi caftan. After a Moroccan objection, the committee ordered the image removed.",
  },
  {
    date: "April 16, 2025",
    text: 'Morocco registered the collective mark "Moroccan Heritage, Zellige of Fez" with the World Intellectual Property Organization.',
  },
  {
    date: "September 2025",
    text: "Algeria formally submitted its zellige file.",
  },
  {
    date: "Dec. 10, 2025",
    text: "Meeting in New Delhi, the committee inscribed the Moroccan caftan after Algeria tried to block it with an amendment.",
  },
  {
    date: "March 20, 2026",
    text: "Morocco made public a complaint to UNESCO over what it called Algeria's attempt to appropriate zellige.",
  },
  {
    date: "Dec. 3, 2026",
    text: "The committee, meeting in Xiamen, inscribed the Algerian zellige file, adding that the listing does not establish origin or ownership.",
  },
];

// An eight-pointed star (khatam), the basic unit of zellige.
function Star({ colour, size = 28 }: { colour: string; size?: number }) {
  return (
    <svg viewBox="-12 -12 24 24" width={size} height={size} aria-hidden="true">
      <rect x="-7" y="-7" width="14" height="14" fill={colour} />
      <rect x="-7" y="-7" width="14" height="14" fill={colour} transform="rotate(45)" />
      <circle r="3.2" fill={z.ivory} />
    </svg>
  );
}

// A tiled band of stars and crosses, drawn as an SVG pattern.
function ZelligeField({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id={id} width="60" height="60" patternUnits="userSpaceOnUse">
          <rect width="60" height="60" fill={z.ivory} />
          <g transform="translate(30 30)">
            <rect x="-13" y="-13" width="26" height="26" fill={z.cobalt} />
            <rect x="-13" y="-13" width="26" height="26" fill={z.cobalt} transform="rotate(45)" />
            <rect x="-7" y="-7" width="14" height="14" fill={z.saffron} transform="rotate(45)" />
            <circle r="3" fill={z.ivory} />
          </g>
          {[
            [0, 0],
            [60, 0],
            [0, 60],
            [60, 60],
          ].map(([x, y]) => (
            <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
              <rect x="-6" y="-6" width="12" height="12" fill={z.emerald} transform="rotate(45)" />
              <circle r="2.2" fill={z.ivory} />
            </g>
          ))}
          <g fill={z.terracotta}>
            <polygon points="30,0 34,4 30,8 26,4" />
            <polygon points="30,52 34,56 30,60 26,56" />
            <polygon points="0,30 4,26 8,30 4,34" />
            <polygon points="52,30 56,26 60,30 56,34" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

// A row of interlaced arches, like the top of a riad doorway.
function ArchBorder() {
  return (
    <svg viewBox="0 0 240 24" className="block h-6 w-full" preserveAspectRatio="none" aria-hidden="true">
      <rect width="240" height="24" fill={z.ink} />
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          d={`M${i * 20} 24 Q${i * 20} 6 ${i * 20 + 10} 4 Q${i * 20 + 20} 6 ${i * 20 + 20} 24`}
          fill="none"
          stroke={tileColours[i % 4]}
          strokeWidth="2"
        />
      ))}
    </svg>
  );
}

export default function HeritageDisputesPage() {
  return (
    <div style={{ background: z.ivory, color: z.ink }}>
      <section className="relative overflow-hidden">
        <ZelligeField id="hero-tiles" className="absolute inset-0 h-full w-full" />
        <div className="relative mx-auto max-w-4xl px-6 py-16 md:py-24">
          <div
            className="mx-auto max-w-3xl rounded-t-[999px] border-4 px-8 pb-12 pt-16 text-center shadow-xl md:px-14"
            style={{ background: z.ivory, borderColor: z.saffron }}
          >
            <p className="text-xs uppercase tracking-[0.3em]" style={{ color: z.terracotta }}>
              Morocco and Algeria · A timeline
            </p>
            <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight md:text-6xl" style={{ color: z.cobalt }}>
              A decade of heritage disputes
            </h1>
            <div className="mx-auto my-6 flex justify-center gap-2">
              {tileColours.map((c) => (
                <Star key={c} colour={c} size={18} />
              ))}
            </div>
            <p className="mx-auto max-w-xl text-lg">
              Zellige is the latest round in a contest that began a decade ago over a dish. Here is how it unfolded.
            </p>
            <p className="mt-6 text-sm uppercase tracking-[0.2em]" style={{ color: z.emerald }}>
              By K. Barrett Bilali
            </p>
          </div>
        </div>
      </section>

      <ArchBorder />

      <section className="mx-auto max-w-3xl px-6 py-20">
        <ol className="relative">
          <span
            className="absolute bottom-0 left-[13px] top-0 w-[3px]"
            style={{
              background: `repeating-linear-gradient(to bottom, ${z.cobalt} 0 14px, ${z.saffron} 14px 20px, ${z.emerald} 20px 34px, ${z.saffron} 34px 40px)`,
            }}
            aria-hidden="true"
          />
          {entries.map((e, i) => {
            const colour = tileColours[i % tileColours.length];
            return (
              <li key={i} className="relative grid grid-cols-[28px_1fr] gap-6 pb-10 last:pb-0">
                <span className="relative z-10 mt-1">
                  <Star colour={colour} />
                </span>
                <div className="border-l-4 bg-white/70 p-6 shadow-sm" style={{ borderColor: colour }}>
                  <p className="font-serif text-2xl font-semibold" style={{ color: colour }}>
                    {e.date}
                  </p>
                  <p className="mt-2 text-lg leading-relaxed">{e.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="relative overflow-hidden">
        <ZelligeField id="foot-tiles" className="absolute inset-0 h-full w-full opacity-90" />
        <div className="relative mx-auto max-w-3xl px-6 py-14">
          <div className="flex flex-wrap justify-center gap-4 p-8 shadow-lg" style={{ background: z.ivory }}>
            <ButtonLink href="https://kbarrettbilali.substack.com/p/two-neighbors-one-heritage-no-peace">Read the article</ButtonLink>
            <ButtonLink href="/glossary" variant="outline">
              All glossaries
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}
